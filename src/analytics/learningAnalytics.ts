import type { FullChapterContent, MathStrand } from '../curriculum/types';
import {
  computeChapterMastery,
  type AcademyProgressState,
  type QuizAttemptRecord,
} from '../storage/progressStorage';

export interface StrandAnalytics {
  strand: MathStrand;
  chapterCount: number;
  averageMastery: number;
  completedSections: number;
  totalSections: number;
  labsExplored: number;
  totalLabs: number;
  band: 'Not Started' | 'Building' | 'Proficient' | 'Mastered';
}

export interface WeakTopicDiagnostic {
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  sectionId: string;
  sectionTitle: string;
  missCount: number;
  latestMissedAt: string;
}

export interface AdaptiveRecommendation {
  id: string;
  priority: 'revision' | 'lab' | 'quiz' | 'continue';
  categoryLabel: string;
  title: string;
  reason: string;
  chapterId: string;
  targetTab: 'learn' | 'lab' | 'quiz';
  targetSectionId?: string;
  ctaLabel: string;
}

export interface ScoreTrendPoint {
  attemptNumber: number;
  chapterLabel: string;
  scorePercent: number;
  mode: 'core-quiz' | 'ai-practice';
  completedAt: string;
}

export interface ChapterAnalyticsRow {
  chapterId: string;
  chapterNumber: number;
  title: string;
  strand: MathStrand;
  masteryPercent: number;
  band: 'Not Started' | 'Building' | 'Proficient' | 'Mastered';
  completedSections: number;
  totalSections: number;
  labsExplored: number;
  bestQuizScore: number | null;
  attemptsCount: number;
  lastStudiedAt: string | null;
}

export interface AcademyAnalyticsSummary {
  overallMastery: number;
  masteredChaptersCount: number;
  proficientChaptersCount: number;
  startedChaptersCount: number;
  totalChapters: number;
  completedSections: number;
  totalSections: number;
  labsExplored: number;
  totalLabs: number;
  totalQuizAttempts: number;
  totalQuestionsAnswered: number;
  totalCorrectAnswers: number;
  overallQuizAccuracy: number | null;
  averageHintsPerQuiz: number;
  activeStudyDays: number;
  strandBreakdown: StrandAnalytics[];
  chapterRows: ChapterAnalyticsRow[];
  weakTopics: WeakTopicDiagnostic[];
  scoreTrend: ScoreTrendPoint[];
  recommendations: AdaptiveRecommendation[];
  strongestStrand: StrandAnalytics | null;
  focusStrand: StrandAnalytics | null;
}

const ALL_STRANDS: MathStrand[] = [
  'Numbers & Patterns',
  'Geometry',
  'Data & Measurement',
];

function bandFromPercent(percent: number): 'Not Started' | 'Building' | 'Proficient' | 'Mastered' {
  if (percent === 0) return 'Not Started';
  if (percent < 60) return 'Building';
  if (percent < 85) return 'Proficient';
  return 'Mastered';
}

/**
 * Deterministic Phase 3 analytics & adaptive learning engine.
 * Runs 100% locally in the browser with zero PII or external API dependency.
 */
export function computeAcademyAnalytics(
  progress: AcademyProgressState,
  fullChapters: FullChapterContent[]
): AcademyAnalyticsSummary {
  const chapterMap: Record<string, FullChapterContent> = {};
  for (const fc of fullChapters) {
    chapterMap[fc.summary.id] = fc;
  }

  // Track unique study dates (YYYY-MM-DD)
  const studyDaysSet = new Set<string>();

  const attemptsByChapter: Record<string, QuizAttemptRecord[]> = {};
  for (const att of progress.quizAttempts) {
    if (!attemptsByChapter[att.chapterId]) attemptsByChapter[att.chapterId] = [];
    attemptsByChapter[att.chapterId].push(att);
    if (att.completedAt) {
      studyDaysSet.add(att.completedAt.slice(0, 10));
    }
  }

  // Per-chapter analytics rows
  const chapterRows: ChapterAnalyticsRow[] = fullChapters.map((fc) => {
    const chProg = progress.chapters[fc.summary.id];
    const mastery = computeChapterMastery(chProg, fc.sections.length);
    if (chProg?.lastStudiedAt) {
      studyDaysSet.add(chProg.lastStudiedAt.slice(0, 10));
    }

    return {
      chapterId: fc.summary.id,
      chapterNumber: fc.summary.chapterNumber,
      title: fc.summary.title,
      strand: fc.summary.strand,
      masteryPercent: mastery.percent,
      band: mastery.band,
      completedSections: chProg?.completedSectionIds.length ?? 0,
      totalSections: fc.sections.length,
      labsExplored: chProg?.labModesExplored.length ?? 0,
      bestQuizScore: chProg?.bestQuizScore ?? null,
      attemptsCount: attemptsByChapter[fc.summary.id]?.length ?? 0,
      lastStudiedAt: chProg?.lastStudiedAt ?? null,
    };
  });

  const totalChapters = chapterRows.length;
  const overallMastery =
    totalChapters > 0
      ? Math.round(
          chapterRows.reduce((acc, r) => acc + r.masteryPercent, 0) / totalChapters
        )
      : 0;

  const masteredChaptersCount = chapterRows.filter((r) => r.band === 'Mastered').length;
  const proficientChaptersCount = chapterRows.filter((r) => r.band === 'Proficient').length;
  const startedChaptersCount = chapterRows.filter((r) => r.masteryPercent > 0).length;

  const completedSections = chapterRows.reduce((a, r) => a + r.completedSections, 0);
  const totalSections = chapterRows.reduce((a, r) => a + r.totalSections, 0);
  const labsExplored = chapterRows.reduce((a, r) => a + r.labsExplored, 0);
  const totalLabs = totalChapters * 3;

  // Quiz accuracy aggregates
  const totalQuizAttempts = progress.quizAttempts.length;
  const totalQuestionsAnswered = progress.quizAttempts.reduce((a, q) => a + q.totalQuestions, 0);
  const totalCorrectAnswers = progress.quizAttempts.reduce((a, q) => a + q.correctCount, 0);
  const totalHintsUsed = progress.quizAttempts.reduce((a, q) => a + q.hintsUsed, 0);

  const overallQuizAccuracy =
    totalQuestionsAnswered > 0
      ? Math.round((totalCorrectAnswers / totalQuestionsAnswered) * 100)
      : null;
  const averageHintsPerQuiz =
    totalQuizAttempts > 0 ? Number((totalHintsUsed / totalQuizAttempts).toFixed(1)) : 0;

  // Strand breakdown
  const strandBreakdown: StrandAnalytics[] = ALL_STRANDS.map((strand) => {
    const rows = chapterRows.filter((r) => r.strand === strand);
    const avg =
      rows.length > 0
        ? Math.round(rows.reduce((a, r) => a + r.masteryPercent, 0) / rows.length)
        : 0;
    return {
      strand,
      chapterCount: rows.length,
      averageMastery: avg,
      completedSections: rows.reduce((a, r) => a + r.completedSections, 0),
      totalSections: rows.reduce((a, r) => a + r.totalSections, 0),
      labsExplored: rows.reduce((a, r) => a + r.labsExplored, 0),
      totalLabs: rows.length * 3,
      band: bandFromPercent(avg),
    };
  });

  const startedStrands = strandBreakdown.filter((s) => s.averageMastery > 0);
  const strongestStrand =
    startedStrands.length > 0
      ? [...startedStrands].sort((a, b) => b.averageMastery - a.averageMastery)[0]
      : null;
  const focusStrand =
    strandBreakdown.length > 0
      ? [...strandBreakdown].sort((a, b) => a.averageMastery - b.averageMastery)[0]
      : null;

  // Weak-topic diagnostics: count misses per (chapterId, sectionId), clearing if the most recent core quiz for that chapter got 100% without missing it
  const weakCounter: Record<string, WeakTopicDiagnostic> = {};
  const chronologicalAttempts = [...progress.quizAttempts].reverse(); // oldest -> newest

  for (const att of chronologicalAttempts) {
    const fc = chapterMap[att.chapterId];
    if (!fc) continue;

    // If student got 100% on a core quiz for this chapter, clear earlier weak flags for this chapter
    if (att.mode === 'core-quiz' && att.scorePercent === 100) {
      for (const key of Object.keys(weakCounter)) {
        if (weakCounter[key].chapterId === att.chapterId) {
          delete weakCounter[key];
        }
      }
      continue;
    }

    for (const secId of att.weakSections) {
      const secObj = fc.sections.find((s) => s.id === secId);
      const key = `${att.chapterId}:${secId}`;
      if (!weakCounter[key]) {
        weakCounter[key] = {
          chapterId: att.chapterId,
          chapterNumber: fc.summary.chapterNumber,
          chapterTitle: fc.summary.title,
          sectionId: secId,
          sectionTitle: secObj?.title ?? `Section ${secId}`,
          missCount: 0,
          latestMissedAt: att.completedAt,
        };
      }
      weakCounter[key].missCount += 1;
      weakCounter[key].latestMissedAt = att.completedAt;
    }
  }

  const weakTopics = Object.values(weakCounter).sort(
    (a, b) =>
      b.missCount - a.missCount ||
      b.latestMissedAt.localeCompare(a.latestMissedAt)
  );

  // Score trend (chronological, up to last 12 attempts)
  const scoreTrend: ScoreTrendPoint[] = chronologicalAttempts
    .slice(-12)
    .map((att, idx) => {
      const fc = chapterMap[att.chapterId];
      return {
        attemptNumber: idx + 1,
        chapterLabel: fc ? `Ch.${fc.summary.chapterNumber}` : att.chapterId,
        scorePercent: att.scorePercent,
        mode: att.mode,
        completedAt: att.completedAt,
      };
    });

  // Adaptive Recommendations Engine (up to 3 prioritized, non-duplicate actions)
  const recommendations: AdaptiveRecommendation[] = [];
  const usedTargets = new Set<string>();

  const pushRec = (rec: AdaptiveRecommendation) => {
    const dedupeKey = `${rec.chapterId}:${rec.targetTab}:${rec.targetSectionId ?? ''}`;
    if (recommendations.length >= 3 || usedTargets.has(dedupeKey)) return;
    usedTargets.add(dedupeKey);
    recommendations.push(rec);
  };

  // Priority 1: Targeted revision for the top weak topic from verified quizzes
  for (const wt of weakTopics.slice(0, 2)) {
    pushRec({
      id: `revise-${wt.chapterId}-${wt.sectionId}`,
      priority: 'revision',
      categoryLabel: 'Targeted Revision',
      title: `Revise Section ${wt.sectionId}: ${wt.sectionTitle}`,
      reason: `Flagged in ${wt.missCount} recent quiz attempt${wt.missCount === 1 ? '' : 's'} in Chapter ${wt.chapterNumber} (${wt.chapterTitle}). Re-read the worked example, then retake the quiz.`,
      chapterId: wt.chapterId,
      targetTab: 'learn',
      targetSectionId: wt.sectionId,
      ctaLabel: `Open Section ${wt.sectionId}`,
    });
  }

  // Priority 2: Started chapter with lessons/quiz activity but unfinished Interactive Lab
  const labCandidate = chapterRows.find(
    (r) =>
      (r.completedSections > 0 || r.attemptsCount > 0) &&
      r.labsExplored < 3 &&
      r.masteryPercent < 85
  );
  if (labCandidate) {
    pushRec({
      id: `lab-${labCandidate.chapterId}`,
      priority: 'lab',
      categoryLabel: 'Visual Intuition Boost',
      title: `Explore Ch. ${labCandidate.chapterNumber} Interactive Lab`,
      reason: `You have explored ${labCandidate.labsExplored} of 3 visual modes in ${labCandidate.title}. Hands-on visual proof strengthens long-term retention.`,
      chapterId: labCandidate.chapterId,
      targetTab: 'lab',
      ctaLabel: 'Launch Maths Lab',
    });
  }

  // Priority 3: Ready for Verified Core Quiz (studied topics/labs but hasn't hit >=85% quiz yet)
  const quizCandidate = chapterRows.find(
    (r) =>
      (r.completedSections >= Math.ceil(r.totalSections / 2) || r.labsExplored >= 2) &&
      (r.bestQuizScore === null || r.bestQuizScore < 85)
  );
  if (quizCandidate) {
    pushRec({
      id: `quiz-${quizCandidate.chapterId}`,
      priority: 'quiz',
      categoryLabel: 'Mastery Check',
      title: `Take Ch. ${quizCandidate.chapterNumber} Verified Quiz`,
      reason:
        quizCandidate.bestQuizScore === null
          ? `You have built strong foundations in ${quizCandidate.title}. Test your readiness with the curated verified quiz.`
          : `Your best score in ${quizCandidate.title} is ${quizCandidate.bestQuizScore}%. Aim for 85%+ to unlock Mastered status.`,
      chapterId: quizCandidate.chapterId,
      targetTab: 'quiz',
      ctaLabel: 'Start Verified Quiz',
    });
  }

  // Priority 4: Next unstarted or in-progress chapter along the NCERT Grade 6 sequence
  const inProgressChapter = chapterRows.find(
    (r) => r.masteryPercent > 0 && r.masteryPercent < 85
  );
  if (inProgressChapter) {
    const fc = chapterMap[inProgressChapter.chapterId];
    const chProg = progress.chapters[inProgressChapter.chapterId];
    const nextUnreadSection = fc?.sections.find(
      (s) => !(chProg?.completedSectionIds ?? []).includes(s.id)
    );
    pushRec({
      id: `continue-${inProgressChapter.chapterId}`,
      priority: 'continue',
      categoryLabel: 'Continue Learning',
      title: nextUnreadSection
        ? `Continue Ch. ${inProgressChapter.chapterNumber}: Sec. ${nextUnreadSection.id}`
        : `Complete Chapter ${inProgressChapter.chapterNumber}: ${inProgressChapter.title}`,
      reason: `${inProgressChapter.title} is at ${inProgressChapter.masteryPercent}% mastery (${inProgressChapter.completedSections}/${inProgressChapter.totalSections} topics done).`,
      chapterId: inProgressChapter.chapterId,
      targetTab: 'learn',
      targetSectionId: nextUnreadSection?.id,
      ctaLabel: 'Continue Chapter',
    });
  }

  // Fill remaining slots (e.g. brand-new student) with balanced starter path across strands
  const starterOrder = ['ch-01', 'ch-02', 'ch-04', 'ch-06', 'ch-07', 'ch-10'];
  for (const cid of starterOrder) {
    if (recommendations.length >= 3) break;
    const row = chapterRows.find((r) => r.chapterId === cid);
    if (!row || row.band === 'Mastered') continue;
    pushRec({
      id: `start-${row.chapterId}`,
      priority: 'continue',
      categoryLabel: row.strand,
      title: `Chapter ${String(row.chapterNumber).padStart(2, '0')}: ${row.title}`,
      reason:
        row.masteryPercent === 0
          ? `Start building Grade 6 mastery in ${row.strand} with original visual lessons and an interactive lab.`
          : `Continue strengthening ${row.strand} (${row.masteryPercent}% mastery so far).`,
      chapterId: row.chapterId,
      targetTab: 'learn',
      ctaLabel: row.masteryPercent === 0 ? 'Start Chapter' : 'Continue',
    });
  }

  return {
    overallMastery,
    masteredChaptersCount,
    proficientChaptersCount,
    startedChaptersCount,
    totalChapters,
    completedSections,
    totalSections,
    labsExplored,
    totalLabs,
    totalQuizAttempts,
    totalQuestionsAnswered,
    totalCorrectAnswers,
    overallQuizAccuracy,
    averageHintsPerQuiz,
    activeStudyDays: studyDaysSet.size,
    strandBreakdown,
    chapterRows,
    weakTopics,
    scoreTrend,
    recommendations,
    strongestStrand,
    focusStrand,
  };
}

/**
 * Generates a clean plain-text summary suitable for pasting into WhatsApp or email
 * for parents and teachers—zero personal data stored.
 */
export function formatParentReportPlainText(
  analytics: AcademyAnalyticsSummary,
  studentLabel: string
): string {
  const nameLine = studentLabel.trim() ? `Student: ${studentLabel.trim()}\n` : '';
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const strandLines = analytics.strandBreakdown
    .map((s) => `- ${s.strand}: ${s.averageMastery}% (${s.band})`)
    .join('\n');

  const focusLines =
    analytics.weakTopics.length > 0
      ? analytics.weakTopics
          .slice(0, 4)
          .map(
            (w) =>
              `- Ch. ${w.chapterNumber} Sec. ${w.sectionId} (${w.sectionTitle})`
          )
          .join('\n')
      : '- No weak quiz topics flagged yet.';

  return [
    'Maths Academy by LearnwithNitin — NCERT Grade 6 Progress Report',
    `Date: ${dateStr}`,
    nameLine.trim(),
    '',
    `Overall Mastery: ${analytics.overallMastery}% (${analytics.masteredChaptersCount}/10 chapters mastered)`,
    `Topics Completed: ${analytics.completedSections}/${analytics.totalSections} | Interactive Labs: ${analytics.labsExplored}/${analytics.totalLabs}`,
    `Verified Quiz Accuracy: ${
      analytics.overallQuizAccuracy !== null
        ? `${analytics.overallQuizAccuracy}% (${analytics.totalCorrectAnswers}/${analytics.totalQuestionsAnswered} across ${analytics.totalQuizAttempts} attempts)`
        : 'No quizzes completed yet'
    }`,
    '',
    'Strand Performance:',
    strandLines,
    '',
    'Recommended Revision Focus:',
    focusLines,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}
