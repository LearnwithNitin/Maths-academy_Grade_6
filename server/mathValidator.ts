import { Type, ThinkingLevel } from '@google/genai';
import { getConfiguredVerifierModel, getGeminiClient, recordUsageTokens } from './aiConfig.ts';

export interface CandidateAiQuestion {
  sectionId: string;
  difficulty: 'Foundational' | 'Application' | 'Challenge';
  prompt: string;
  options: string[];
  correctOptionIndex: number;
  hint: string;
  solutionSteps: string[];
  conceptSummary: string;
  verificationFormula?: string;
}

export interface ValidatedAiQuestion extends CandidateAiQuestion {
  id: string;
  origin: 'ai-verified';
  verifiedAt: string;
}

/**
 * Safely evaluates simple deterministic arithmetic formulas like "6 * 7 / 2" or "1 + 3 + 5 + 7"
 * to double-check claimed numeric options without eval().
 */
export function evaluateSafeArithmetic(expr: string): number | null {
  const cleaned = expr.replace(/\s+/g, '');
  if (!cleaned || !/^[0-9+\-*/().^]+$/.test(cleaned)) {
    return null;
  }
  try {
    // Recursive-descent parser supporting +, -, *, /, ^, and parentheses
    let pos = 0;
    const parseExpression = (): number => {
      let value = parseTerm();
      while (pos < cleaned.length && (cleaned[pos] === '+' || cleaned[pos] === '-')) {
        const op = cleaned[pos++];
        const right = parseTerm();
        value = op === '+' ? value + right : value - right;
      }
      return value;
    };
    const parseTerm = (): number => {
      let value = parsePower();
      while (pos < cleaned.length && (cleaned[pos] === '*' || cleaned[pos] === '/')) {
        const op = cleaned[pos++];
        const right = parsePower();
        if (op === '/' && right === 0) throw new Error('Division by zero');
        value = op === '*' ? value * right : value / right;
      }
      return value;
    };
    const parsePower = (): number => {
      let value = parseUnary();
      if (pos < cleaned.length && cleaned[pos] === '^') {
        pos++;
        const exp = parsePower();
        value = Math.pow(value, exp);
      }
      return value;
    };
    const parseUnary = (): number => {
      if (cleaned[pos] === '-') {
        pos++;
        return -parseUnary();
      }
      if (cleaned[pos] === '+') {
        pos++;
        return parseUnary();
      }
      return parsePrimary();
    };
    const parsePrimary = (): number => {
      if (cleaned[pos] === '(') {
        pos++;
        const val = parseExpression();
        if (cleaned[pos] !== ')') throw new Error('Unmatched parenthesis');
        pos++;
        return val;
      }
      const start = pos;
      while (pos < cleaned.length && /[0-9.]/.test(cleaned[pos])) {
        pos++;
      }
      if (start === pos) throw new Error('Expected number');
      const num = Number(cleaned.slice(start, pos));
      if (!Number.isFinite(num)) throw new Error('Invalid number');
      return num;
    };

    const result = parseExpression();
    if (pos !== cleaned.length || !Number.isFinite(result)) {
      return null;
    }
    return result;
  } catch {
    return null;
  }
}

function normalizeAnswerText(val: string): string {
  return val.trim().toLowerCase().replace(/,/g, '').replace(/\s+/g, ' ');
}

function extractSingleNumber(val: string): number | null {
  const cleaned = val.trim().replace(/,/g, '');
  if (/^-?\d+(\.\d+)?$/.test(cleaned)) {
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/**
 * Stage A: Structural, uniqueness, and deterministic formula consistency check.
 */
export function passesStageAStructuralCheck(q: CandidateAiQuestion): {
  ok: boolean;
  reason?: string;
} {
  if (!q || typeof q.prompt !== 'string' || q.prompt.trim().length < 12) {
    return { ok: false, reason: 'Prompt too short or missing' };
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    return { ok: false, reason: 'Must have exactly 4 options' };
  }
  const normalizedOptions = q.options.map((opt) => normalizeAnswerText(String(opt ?? '')));
  if (normalizedOptions.some((o) => o.length === 0)) {
    return { ok: false, reason: 'Empty option detected' };
  }
  const uniqueCount = new Set(normalizedOptions).size;
  if (uniqueCount !== 4) {
    return { ok: false, reason: 'Duplicate options detected' };
  }
  if (
    !Number.isInteger(q.correctOptionIndex) ||
    q.correctOptionIndex < 0 ||
    q.correctOptionIndex > 3
  ) {
    return { ok: false, reason: 'Invalid correctOptionIndex' };
  }
  if (!Array.isArray(q.solutionSteps) || q.solutionSteps.length < 2) {
    return { ok: false, reason: 'Missing step-by-step solution' };
  }
  if (!q.hint || q.hint.trim().length < 6) {
    return { ok: false, reason: 'Missing hint' };
  }

  // Deterministic formula check if verificationFormula is supplied
  if (q.verificationFormula && q.verificationFormula.trim().length > 0) {
    const evaluated = evaluateSafeArithmetic(q.verificationFormula);
    const chosenOption = q.options[q.correctOptionIndex];
    const chosenNum = extractSingleNumber(chosenOption);
    if (evaluated !== null && chosenNum !== null) {
      if (Math.abs(evaluated - chosenNum) > 1e-6) {
        return {
          ok: false,
          reason: `Formula ${q.verificationFormula} evaluated to ${evaluated}, but claimed answer was ${chosenNum}`,
        };
      }
    }
  }

  return { ok: true };
}

/**
 * Stage B: Independent Blind Re-Solver verification.
 * Solves the generated question WITHOUT seeing the generator's claimed answer or solution steps.
 * Rejects any question where the independent solver disagrees or flags ambiguity.
 */
export async function verifyQuestionIndependently(
  q: CandidateAiQuestion
): Promise<{ verified: boolean; reason?: string }> {
  const stageA = passesStageAStructuralCheck(q);
  if (!stageA.ok) {
    return { verified: false, reason: `Stage A failed: ${stageA.reason}` };
  }

  const ai = getGeminiClient();
  // A different (ideally stronger) model can be set via GEMINI_VERIFIER_MODEL so the
  // blind re-solve is a genuine second opinion, not the generator checking itself.
  const model = getConfiguredVerifierModel();

  const blindPrompt = [
    'Independently solve this Grade 6 NCERT Mathematics multiple-choice question.',
    'Do NOT guess. Work out the exact mathematics carefully first.',
    'If the question is ambiguous, has no correct option, or has multiple correct options, set isUnambiguous to false.',
    '',
    `Question: ${q.prompt}`,
    `Option 0: ${q.options[0]}`,
    `Option 1: ${q.options[1]}`,
    `Option 2: ${q.options[2]}`,
    `Option 3: ${q.options[3]}`,
  ].join('\n');

  try {
    const response = await ai.models.generateContent({
      model,
      contents: blindPrompt,
      config: {
        systemInstruction:
          'You are an independent mathematical verification auditor for Grade 6 NCERT maths. Solve the problem from scratch with 100% precision and return the single matching option index (0-3).',
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isUnambiguous: {
              type: Type.BOOLEAN,
              description: 'True only if exactly one option is mathematically correct and the question is crystal clear.',
            },
            solvedOptionIndex: {
              type: Type.INTEGER,
              description: 'The 0-based index (0, 1, 2, or 3) of the single mathematically correct option.',
            },
            independentCalculation: {
              type: Type.STRING,
              description: 'Concise mathematical proof verifying the solved answer.',
            },
          },
          required: ['isUnambiguous', 'solvedOptionIndex', 'independentCalculation'],
        },
      },
    });

    recordUsageTokens(
      response.usageMetadata?.promptTokenCount ?? 0,
      response.usageMetadata?.candidatesTokenCount ?? 0
    );

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      isUnambiguous?: boolean;
      solvedOptionIndex?: number;
      independentCalculation?: string;
    };

    if (!parsed.isUnambiguous) {
      return { verified: false, reason: 'Independent solver flagged question as ambiguous' };
    }
    if (parsed.solvedOptionIndex !== q.correctOptionIndex) {
      return {
        verified: false,
        reason: `Answer mismatch: generator claimed index ${q.correctOptionIndex} (${q.options[q.correctOptionIndex]}), independent solver chose index ${parsed.solvedOptionIndex}`,
      };
    }

    return { verified: true };
  } catch (err) {
    return {
      verified: false,
      reason: `Independent verification pass error: ${err instanceof Error ? err.message : 'Unknown error'}`,
    };
  }
}

export async function validateCandidateQuestions(
  candidates: CandidateAiQuestion[],
  chapterId = 'ch-01'
): Promise<{ verified: ValidatedAiQuestion[]; rejectedCount: number; rejectionReasons: string[] }> {
  const verified: ValidatedAiQuestion[] = [];
  const rejectionReasons: string[] = [];

  // Validate candidates in parallel with strict rejection on any mismatch
  const checks = await Promise.all(
    candidates.map(async (candidate, idx) => {
      const outcome = await verifyQuestionIndependently(candidate);
      return { candidate, idx, outcome };
    })
  );

  for (const { candidate, idx, outcome } of checks) {
    if (outcome.verified) {
      verified.push({
        ...candidate,
        id: `ai-${chapterId}-${Date.now()}-${idx}`,
        origin: 'ai-verified',
        verifiedAt: new Date().toISOString(),
      });
    } else {
      rejectionReasons.push(outcome.reason ?? 'Failed mathematical verification');
      console.warn(`[Math Validation Gate] Rejected AI question: ${outcome.reason}`);
    }
  }

  return {
    verified,
    rejectedCount: rejectionReasons.length,
    rejectionReasons,
  };
}
