import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { Type, ThinkingLevel } from '@google/genai';
import {
  checkRateLimitAndBudget,
  getConfiguredGeminiModel,
  getGeminiClient,
  isGeminiConfigured,
  recordUsageTokens,
  recordValidationOutcome,
} from './server/aiConfig.ts';
import {
  validateCandidateQuestions,
  type CandidateAiQuestion,
} from './server/mathValidator.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const app = express();
// Trust only the hosting proxy in front of the app (Cloud Run = 1 hop), so a visitor
// cannot fake their IP with an X-Forwarded-For header to get around the AI limits.
const trustProxyHops = Number(process.env.TRUST_PROXY_HOPS ?? '1');
app.set('trust proxy', Number.isFinite(trustProxyHops) && trustProxyHops >= 0 ? trustProxyHops : 1);
app.use(express.json({ limit: '64kb' }));

function getClientIp(req: express.Request): string {
  // With 'trust proxy' set to a fixed hop count, req.ip is the address the trusted proxy saw.
  return req.ip || req.socket.remoteAddress || 'local';
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'Please check that a valid GEMINI_API_KEY is configured in Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'The AI tutor is currently busy due to API rate limits. Please wait a moment and try again.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 502,
      message: `Configured Gemini model (${getConfiguredGeminiModel()}) was not found. Update GEMINI_MODEL in your environment configuration.`,
    };
  }
  if (lower.includes('not configured')) {
    return { status: 503, message: raw };
  }
  return {
    status: 500,
    message: 'Unable to reach the AI tutor right now. Your lessons, labs, and verified quizzes continue to work normally.',
  };
}

// 1. Health & configurable model check
app.get('/api/ai/health', (_req, res) => {
  res.json({
    configured: isGeminiConfigured(),
    model: getConfiguredGeminiModel(),
  });
  // Usage numbers are logged on the server (see recordUsageTokens), not published to visitors.
});

// 2. Streaming Socratic AI Tutor (SSE)
app.post('/api/ai/tutor', async (req, res) => {
  const gate = checkRateLimitAndBudget(getClientIp(req));
  if (!gate.allowed) {
    res.status(429).json({ error: gate.reason, retryAfterSeconds: gate.retryAfterSeconds });
    return;
  }

  const { message, history, chapterTitle, sectionTitle, activeProblem } = req.body as {
    message?: string;
    history?: Array<{ role: 'user' | 'model'; text: string }>;
    chapterTitle?: string;
    sectionTitle?: string;
    activeProblem?: string;
  };

  if (typeof message !== 'string' || message.trim().length === 0 || message.trim().length > 600) {
    res.status(400).json({ error: 'Please enter a maths question between 1 and 600 characters.' });
    return;
  }

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-8)
        .filter(
          (turn) =>
            turn &&
            (turn.role === 'user' || turn.role === 'model') &&
            typeof turn.text === 'string' &&
            turn.text.trim().length > 0
        )
        .map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text.slice(0, 800) }],
        }))
    : [];

  const contextLines = [
    'You are Nitin AI Tutor for Maths Academy by LearnwithNitin, guiding a Grade 6 student (age 10-14) studying the NCERT Ganita Prakash curriculum.',
    'PEDAGOGICAL RULES:',
    '1. Be warm, respectful, clear, and encouraging — never childish or condescending.',
    '2. Teach Socratically: guide the student one clear step at a time and ask a short checking question before giving away a final answer, unless they explicitly ask to verify a finished step.',
    '3. Double-check every single arithmetic calculation before writing it. Never guess a pattern or sum.',
    '4. Stay strictly on Grade 6 mathematics and patterns. Politely steer off-topic prompts back to mathematics.',
    '5. Keep responses concise (under 150 words), using clean numbered steps and simple formatting.',
  ];

  if (chapterTitle) contextLines.push(`Active Chapter: ${String(chapterTitle).slice(0, 120)}`);
  if (sectionTitle) contextLines.push(`Active Section: ${String(sectionTitle).slice(0, 120)}`);
  if (activeProblem) {
    contextLines.push(`Problem the student is looking at: ${String(activeProblem).slice(0, 400)}`);
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const ai = getGeminiClient();
    const model = getConfiguredGeminiModel();

    const contents = [
      ...safeHistory,
      { role: 'user' as const, parts: [{ text: message.trim() }] },
    ];

    const stream = await ai.models.generateContentStream({
      model,
      contents,
      config: {
        systemInstruction: contextLines.join('\n'),
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    let lastUsage: { promptTokenCount?: number; candidatesTokenCount?: number } | undefined;
    for await (const chunk of stream) {
      if (chunk.text) {
        res.write(`data: ${JSON.stringify({ delta: chunk.text })}\n\n`);
      }
      if (chunk.usageMetadata) {
        lastUsage = chunk.usageMetadata;
      }
    }

    recordUsageTokens(lastUsage?.promptTokenCount ?? 0, lastUsage?.candidatesTokenCount ?? 0);
    res.write(`data: ${JSON.stringify({ done: true, model })}\n\n`);
    res.end();
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.write(`data: ${JSON.stringify({ error: formatted.message })}\n\n`);
    res.end();
  }
});

// 3. Progressive Non-Spoiler Quiz Hint
app.post('/api/ai/hint', async (req, res) => {
  const gate = checkRateLimitAndBudget(getClientIp(req));
  if (!gate.allowed) {
    res.status(429).json({ error: gate.reason });
    return;
  }

  const { questionPrompt, sectionTitle, hintLevel, studentAttempt, verifiedAnswer } = req.body as {
    questionPrompt?: string;
    sectionTitle?: string;
    hintLevel?: number;
    studentAttempt?: string;
    verifiedAnswer?: string;
  };

  if (typeof questionPrompt !== 'string' || questionPrompt.trim().length < 5) {
    res.status(400).json({ error: 'Invalid question prompt for hint.' });
    return;
  }

  const level = hintLevel === 2 ? 2 : 1;

  try {
    const ai = getGeminiClient();
    const model = getConfiguredGeminiModel();

    const prompt = [
      sectionTitle ? `Section: ${String(sectionTitle).slice(0, 120)}` : 'Section: Grade 6 Mathematics',
      `Question: ${questionPrompt.slice(0, 450)}`,
      studentAttempt ? `Student tried: ${String(studentAttempt).slice(0, 120)}` : '',
      verifiedAnswer
        ? `Verified correct answer (for your reference ONLY, so your hint leads towards it; NEVER state it or give it away): ${String(verifiedAnswer).slice(0, 160)}`
        : '',
      level === 1
        ? 'Give a Level 1 gentle conceptual nudge (1-2 short sentences) that points out what pattern or rule to inspect. NEVER reveal the final answer.'
        : 'Give a Level 2 first-step setup (2 short sentences) showing how to start calculating without stating the final numeric result.',
    ]
      .filter(Boolean)
      .join('\n');

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction:
          'You are a careful Grade 6 NCERT maths coach. Give a mathematically accurate, encouraging, non-spoiler hint.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hintText: { type: Type.STRING, description: 'Clear non-spoiler hint text.' },
            focusConcept: { type: Type.STRING, description: 'Short concept phrase to notice.' },
          },
          required: ['hintText', 'focusConcept'],
        },
      },
    });

    recordUsageTokens(
      response.usageMetadata?.promptTokenCount ?? 0,
      response.usageMetadata?.candidatesTokenCount ?? 0
    );

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      hintText?: string;
      focusConcept?: string;
    };

    res.json({
      hintText: parsed.hintText || 'Look closely at how each term changes from the previous term.',
      focusConcept: parsed.focusConcept || 'Pattern Rule',
      model,
      label: 'AI Tutor Guidance',
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// 4. AI Extra Practice Generator with Two-Stage Independent Mathematical Validation Gate
app.post('/api/ai/practice', async (req, res) => {
  const requestedCountForCost = Math.min(3, Math.max(1, Number((req.body as { count?: number })?.count) || 2));
  // One generation call plus one independent check per question
  const gate = checkRateLimitAndBudget(getClientIp(req), 1 + requestedCountForCost);
  if (!gate.allowed) {
    res.status(429).json({ error: gate.reason });
    return;
  }

  const { chapterId, chapterTitle, sectionId, sectionTitle, difficulty, count } = req.body as {
    chapterId?: string;
    chapterTitle?: string;
    sectionId?: string;
    sectionTitle?: string;
    difficulty?: 'Foundational' | 'Application' | 'Challenge';
    count?: number;
  };

  const requestedCount = Math.min(3, Math.max(1, Number(count) || 2));
  const safeChapterId =
    typeof chapterId === 'string' && /^ch-(0[1-9]|10)$/.test(chapterId) ? chapterId : 'ch-01';
  const safeChapterTitle =
    typeof chapterTitle === 'string' && chapterTitle.trim().length > 0
      ? chapterTitle.slice(0, 100)
      : 'Patterns in Mathematics';
  const safeSectionId =
    typeof sectionId === 'string' && /^(10|[1-9])\.[1-9]$/.test(sectionId) ? sectionId : '1.2';
  const safeSectionTitle =
    typeof sectionTitle === 'string' && sectionTitle.trim().length > 0
      ? sectionTitle.slice(0, 100)
      : 'Core Concepts';
  const safeDifficulty =
    difficulty === 'Foundational' || difficulty === 'Application' || difficulty === 'Challenge'
      ? difficulty
      : 'Application';

  try {
    const ai = getGeminiClient();
    const model = getConfiguredGeminiModel();

    const generationPrompt = [
      `Create ${requestedCount} original NCERT Grade 6 (Ganita Prakash) multiple-choice questions for ${safeChapterTitle} (${safeChapterId}).`,
      `Target section: ${safeSectionId} — ${safeSectionTitle}.`,
      `Target difficulty: ${safeDifficulty}.`,
      'Requirements:',
      '- Original scenarios and numbers (do not copy textbook wording).',
      '- Strictly unambiguous mathematics with EXACTLY 1 mathematically correct option among 4 distinct options.',
      '- Provide clear step-by-step solutionSteps (2 to 4 concise steps).',
      '- If the final answer is a number computed by an expression, put that exact arithmetic expression (using only digits, +, -, *, /, ^, parentheses) in verificationFormula.',
      '- Keep numbers age-appropriate for Grade 6 (ages 10-14).',
    ].join('\n');

    const response = await ai.models.generateContent({
      model,
      contents: generationPrompt,
      config: {
        systemInstruction:
          'You are a senior NCERT Grade 6 mathematics assessment author. Accuracy is paramount: verify every single calculation before outputting JSON.',
        thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              sectionId: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              prompt: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctOptionIndex: { type: Type.INTEGER },
              hint: { type: Type.STRING },
              solutionSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              conceptSummary: { type: Type.STRING },
              verificationFormula: { type: Type.STRING },
            },
            required: [
              'sectionId',
              'difficulty',
              'prompt',
              'options',
              'correctOptionIndex',
              'hint',
              'solutionSteps',
              'conceptSummary',
            ],
          },
        },
      },
    });

    recordUsageTokens(
      response.usageMetadata?.promptTokenCount ?? 0,
      response.usageMetadata?.candidatesTokenCount ?? 0
    );

    const rawCandidates = JSON.parse((response.text ?? '[]').trim()) as CandidateAiQuestion[];
    const normalizedCandidates: CandidateAiQuestion[] = Array.isArray(rawCandidates)
      ? rawCandidates.slice(0, requestedCount).map((item) => ({
          ...item,
          sectionId: safeSectionId,
          difficulty: safeDifficulty,
        }))
      : [];

    // Run mandatory two-stage independent mathematical validation gate
    const validation = await validateCandidateQuestions(normalizedCandidates, safeChapterId);
    recordValidationOutcome(validation.verified.length, validation.rejectedCount);

    res.json({
      questions: validation.verified,
      verifiedCount: validation.verified.length,
      rejectedCount: validation.rejectedCount,
      model,
    });
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

// Mount Vite in dev, or serve static dist in production
async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.info(
      `[Maths Academy by LearnwithNitin] Server running on http://0.0.0.0:${PORT} | model=${getConfiguredGeminiModel()} | keyConfigured=${isGeminiConfigured()}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
