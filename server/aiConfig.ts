import fs from 'fs';
import os from 'os';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export function getConfiguredGeminiModel(): string {
  const configured = process.env.GEMINI_MODEL?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_GEMINI_MODEL;
}

/**
 * Model used for the independent blind re-solve of AI practice questions.
 * Set GEMINI_VERIFIER_MODEL to a different (ideally stronger) model than GEMINI_MODEL
 * so the check does not share the generator's blind spots. Falls back to GEMINI_MODEL.
 */
export function getConfiguredVerifierModel(): string {
  const configured = process.env.GEMINI_VERIFIER_MODEL?.trim();
  return configured && configured.length > 0 ? configured : getConfiguredGeminiModel();
}

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey: string | undefined;

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'Gemini API key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.'
    );
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedKey = apiKey;
  }
  return cachedClient;
}

// Per-IP sliding-window rate limiter, per-IP daily cap & global daily budget for cost control
interface RateWindow {
  timestamps: number[];
}

interface DailyUsageStats {
  dateKey: string;
  requests: number;
  promptTokens: number;
  candidateTokens: number;
  rejectedAiQuestions: number;
  verifiedAiQuestions: number;
  perIp: Record<string, number>;
}

const ipWindows = new Map<string, RateWindow>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_MINUTE = 20;

// Daily counters are saved to a small file so a server restart does not reset the budget.
// On Cloud Run, also set "maximum instances" to 1 (each instance keeps its own count) and set a
// quota on the Gemini API key in Google Cloud as the hard backstop.
const USAGE_FILE =
  process.env.AI_USAGE_FILE?.trim() || path.join(os.tmpdir(), 'lwn-maths-ai-usage.json');

function getUtcDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function freshStats(): DailyUsageStats {
  return {
    dateKey: getUtcDateKey(),
    requests: 0,
    promptTokens: 0,
    candidateTokens: 0,
    rejectedAiQuestions: 0,
    verifiedAiQuestions: 0,
    perIp: {},
  };
}

function loadStats(): DailyUsageStats {
  try {
    const parsed = JSON.parse(fs.readFileSync(USAGE_FILE, 'utf8')) as Partial<DailyUsageStats>;
    if (parsed && parsed.dateKey === getUtcDateKey() && typeof parsed.requests === 'number') {
      return { ...freshStats(), ...parsed, perIp: parsed.perIp ?? {} };
    }
  } catch {
    // No saved usage yet
  }
  return freshStats();
}

let dailyStats: DailyUsageStats = loadStats();
let saveTimer: NodeJS.Timeout | null = null;

function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    fs.writeFile(USAGE_FILE, JSON.stringify(dailyStats), () => {});
  }, 500);
}

function ensureCurrentDay() {
  const today = getUtcDateKey();
  if (dailyStats.dateKey !== today) {
    dailyStats = freshStats();
    ipWindows.clear();
    scheduleSave();
  }
}

export function getDailyBudgetCap(): number {
  const parsed = Number(process.env.AI_DAILY_REQUEST_BUDGET);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 500;
}

export function getPerIpDailyCap(): number {
  const parsed = Number(process.env.AI_DAILY_REQUESTS_PER_IP);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 60;
}

/**
 * @param cost number of Gemini calls this request will make (AI practice = 1 generation + 1 check per question)
 */
export function checkRateLimitAndBudget(
  clientIp: string,
  cost = 1
): {
  allowed: boolean;
  reason?: string;
  retryAfterSeconds?: number;
} {
  ensureCurrentDay();
  const budgetCap = getDailyBudgetCap();
  if (dailyStats.requests + cost > budgetCap) {
    return {
      allowed: false,
      reason: 'Daily AI practice budget reached for today. Curated lessons, labs, and verified quizzes remain fully available.',
    };
  }

  const usedByIp = dailyStats.perIp[clientIp] ?? 0;
  if (usedByIp + cost > getPerIpDailyCap()) {
    return {
      allowed: false,
      reason: 'You have used today\'s AI tutor allowance on this device. Lessons, labs, and verified quizzes are still fully available.',
    };
  }

  const now = Date.now();
  const existing = ipWindows.get(clientIp) ?? { timestamps: [] };
  existing.timestamps = existing.timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (existing.timestamps.length >= MAX_REQUESTS_PER_MINUTE) {
    const oldest = existing.timestamps[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    ipWindows.set(clientIp, existing);
    return {
      allowed: false,
      reason: `Please pause for ${retryAfterSeconds} seconds before sending another AI request.`,
      retryAfterSeconds,
    };
  }

  existing.timestamps.push(now);
  ipWindows.set(clientIp, existing);
  // Keep the in-memory window map from growing without limit
  if (ipWindows.size > 5000) {
    for (const [ip, win] of ipWindows) {
      if (win.timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) ipWindows.delete(ip);
    }
  }
  dailyStats.requests += cost;
  dailyStats.perIp[clientIp] = usedByIp + cost;
  scheduleSave();
  return { allowed: true };
}

export function recordUsageTokens(promptTokens = 0, candidateTokens = 0) {
  ensureCurrentDay();
  dailyStats.promptTokens += promptTokens;
  dailyStats.candidateTokens += candidateTokens;
  scheduleSave();
  if (promptTokens > 0 || candidateTokens > 0) {
    console.info(
      `[LearnwithNitin AI Usage] date=${dailyStats.dateKey} model=${getConfiguredGeminiModel()} reqs=${dailyStats.requests}/${getDailyBudgetCap()} promptTokens=${dailyStats.promptTokens} outputTokens=${dailyStats.candidateTokens}`
    );
  }
}

export function recordValidationOutcome(verifiedCount: number, rejectedCount: number) {
  ensureCurrentDay();
  dailyStats.verifiedAiQuestions += verifiedCount;
  dailyStats.rejectedAiQuestions += rejectedCount;
  scheduleSave();
}

export function getUsageSummary() {
  ensureCurrentDay();
  return {
    date: dailyStats.dateKey,
    model: getConfiguredGeminiModel(),
    requestsUsed: dailyStats.requests,
    dailyBudgetCap: getDailyBudgetCap(),
    remainingRequests: Math.max(0, getDailyBudgetCap() - dailyStats.requests),
    verifiedAiQuestions: dailyStats.verifiedAiQuestions,
    rejectedAiQuestions: dailyStats.rejectedAiQuestions,
  };
}
