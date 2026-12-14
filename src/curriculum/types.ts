export type GradeId = 'grade-6' | 'grade-7' | 'grade-8';

export type MathStrand = 'Numbers & Patterns' | 'Geometry' | 'Data & Measurement';

export type ChapterAvailability = 'available' | 'phase-2';

export type QuestionDifficulty = 'Foundational' | 'Application' | 'Challenge';

export type QuestionFormat = 'mcq' | 'numeric';

export type VisualDiagramSpec =
  | { type: 'triangular-dots'; terms: number[] }
  | { type: 'polygon-sequence'; sideCounts: number[] }
  | { type: 'stacked-triangles'; stages: number[] }
  | { type: 'matchstick-squares'; counts: number[] }
  | { type: 'angle-measure'; degrees: number; label?: string }
  | { type: 'bar-chart'; title: string; bars: Array<{ label: string; value: number }>; maxValue: number }
  | { type: 'supercell-row'; values: number[] }
  | { type: 'rectangle-grid'; width: number; height: number; unit: string; showDiagonal?: boolean }
  | { type: 'fraction-strip'; numerator: number; denominator: number; label?: string }
  | { type: 'integer-line'; min: number; max: number; highlights: number[] };

export interface ChapterSummary {
  id: string;
  gradeId: GradeId;
  chapterNumber: number;
  title: string;
  strand: MathStrand;
  shortDescription: string;
  estimatedMinutes: number;
  availability: ChapterAvailability;
  topics: string[];
  learningOutcomes: string[];
  plannedLabTitle: string;
  plannedLabSummary: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
  keyInsight: string;
}

export interface LessonSection {
  id: string; // e.g., "1.1"
  chapterId: string;
  title: string;
  summary: string;
  coreIdea: string;
  keyRuleTitle: string;
  keyRuleFormula: string;
  realWorldConnection: string;
  workedExamples: WorkedExample[];
  quickCheckPrompt: string;
  quickCheckAnswer: string;
}

export interface AssessmentQuestion {
  id: string;
  chapterId: string;
  sectionId: string;
  difficulty: QuestionDifficulty;
  format: QuestionFormat;
  origin: 'curated-verified' | 'ai-verified';
  prompt: string;
  diagram?: VisualDiagramSpec;
  options?: string[];
  correctOptionIndex?: number; // Required when format === 'mcq'
  verifiedNumericAnswer?: number; // Required when format === 'numeric'
  verifiedAnswerDisplay: string;
  hint: string;
  solutionSteps: string[];
  conceptSummary: string;
  /** Deterministic mathematical verifier key for automated build/runtime audits */
  verificationRuleId?: string;
}

export interface FullChapterContent {
  summary: ChapterSummary;
  sections: LessonSection[];
  coreQuizQuestions: AssessmentQuestion[];
  bonusVerifiedQuestions: AssessmentQuestion[];
  labId: string;
}
