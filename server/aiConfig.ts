import { GoogleGenAI } from '@google/genai';

export const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export function getConfiguredGeminiModel(): string {
  const configured = process.env.GEMINI_MODEL?.trim();
  return configured && configured.length > 0 ? configured : DEFAULT_GEMINI_MODEL;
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

// Per-IP sliding-window rate limiter & daily usage budget for cost control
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
}

const ipWindows = new Map<string, RateWindow>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_MINUTE = 20;

function getUtcDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

let dailyStats: DailyUsageStats = {
  dateKey: getUtcDateKey(),
  requests: 0,
  promptTokens: 0,
  candidateTokens: 0,
  rejectedAiQuestions: 0,
  verifiedAiQuestions: 0,
};

function ensureCurrentDay() {
  const today = getUtcDateKey();
  if (dailyStats.dateKey !== today) {
    dailyStats = {
      dateKey: today,
      requests: 0,
      promptTokens: 0,
      candidateTokens: 0,
      rejectedAiQuestions: 0,
      verifiedAiQuestions: 0,
    };
  }
}

export function getDailyBudgetCap(): number {
  const parsed = Number(process.env.AI_DAILY_REQUEST_BUDGET);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 500;
}

export function checkRateLimitAndBudget(clientIp: string): {
  allowed: boolean;
  reason?: string;
  retryAfterSeconds?: number;
} {
  ensureCurrentDay();
  const budgetCap = getDailyBudgetCap();
  if (dailyStats.requests >= budgetCap) {
    return {
      allowed: false,
      reason: 'Daily AI practice budget reached for today. Curated lessons, labs, and verified quizzes remain fully available.',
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
  dailyStats.requests += 1;
  return { allowed: true };
}

export function recordUsageTokens(promptTokens = 0, candidateTokens = 0) {
  ensureCurrentDay();
  dailyStats.promptTokens += promptTokens;
  dailyStats.candidateTokens += candidateTokens;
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
