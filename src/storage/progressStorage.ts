export interface QuizAttemptRecord {
  id: string;
  chapterId: string;
  mode: 'core-quiz' | 'ai-practice';
  scorePercent: number;
  correctCount: number;
  totalQuestions: number;
  hintsUsed: number;
  weakSections: string[];
  completedAt: string;
}

export interface ChapterProgressState {
  chapterId: string;
  completedSectionIds: string[];
  labModesExplored: string[];
  bestQuizScore: number | null;
  lastStudiedAt: string | null;
}

export interface AcademyProgressState {
  schemaVersion: 1;
  lastActiveChapterId: string;
  chapters: Record<string, ChapterProgressState>;
  quizAttempts: QuizAttemptRecord[];
}

/**
 * Storage Adapter interface so Phase 4 can plug in authenticated cloud sync
 * with parental consent without changing any UI component logic.
 */
export interface ProgressStorageAdapter {
  load(): AcademyProgressState;
  save(state: AcademyProgressState): void;
  reset(): AcademyProgressState;
}

const STORAGE_KEY = 'lwn_maths_academy_progress_v1';

export function createInitialProgressState(): AcademyProgressState {
  return {
    schemaVersion: 1,
    lastActiveChapterId: 'ch-01',
    chapters: {
      'ch-01': {
        chapterId: 'ch-01',
        completedSectionIds: [],
        labModesExplored: [],
        bestQuizScore: null,
        lastStudiedAt: null,
      },
    },
    quizAttempts: [],
  };
}

export const localProgressStorage: ProgressStorageAdapter = {
  load(): AcademyProgressState {
    if (typeof window === 'undefined') return createInitialProgressState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialProgressState();
      const parsed = JSON.parse(raw) as Partial<AcademyProgressState>;
      if (parsed.schemaVersion !== 1 || !parsed.chapters) {
        return createInitialProgressState();
      }
      return {
        schemaVersion: 1,
        lastActiveChapterId: parsed.lastActiveChapterId || 'ch-01',
        chapters: {
          'ch-01': {
            chapterId: 'ch-01',
            completedSectionIds: [],
            labModesExplored: [],
            bestQuizScore: null,
            lastStudiedAt: null,
          },
          ...parsed.chapters,
        },
        quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts.slice(0, 30) : [],
      };
    } catch {
      return createInitialProgressState();
    }
  },

  save(state: AcademyProgressState): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore private-mode quota failures gracefully
    }
  },

  reset(): AcademyProgressState {
    const fresh = createInitialProgressState();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
    }
    return fresh;
  },
};

export function computeChapterMastery(
  progress: ChapterProgressState | undefined,
  totalSections: number
): {
  percent: number;
  band: 'Not Started' | 'Building' | 'Proficient' | 'Mastered';
} {
  if (!progress) {
    return { percent: 0, band: 'Not Started' };
  }
  const sectionRatio =
    totalSections > 0 ? Math.min(1, progress.completedSectionIds.length / totalSections) : 0;
  const labRatio = Math.min(1, progress.labModesExplored.length / 3);
  const quizRatio = progress.bestQuizScore !== null ? Math.min(1, progress.bestQuizScore / 100) : 0;

  // Weighted mastery: 25% concept lessons + 15% interactive maths lab + 60% verified quiz
  const percent = Math.round(sectionRatio * 25 + labRatio * 15 + quizRatio * 60);

  if (percent === 0) return { percent: 0, band: 'Not Started' };
  if (percent < 60) return { percent, band: 'Building' };
  if (percent < 85) return { percent, band: 'Proficient' };
  return { percent, band: 'Mastered' };
}
