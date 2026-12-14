import { GRADE_6_CHAPTERS } from './grade6/chaptersMeta';
import { CHAPTER_1_CONTENT } from './grade6/chapter01';
import { CHAPTER_2_CONTENT } from './grade6/chapter02';
import { CHAPTER_3_CONTENT } from './grade6/chapter03';
import { CHAPTER_4_CONTENT } from './grade6/chapter04';
import { CHAPTER_5_CONTENT } from './grade6/chapter05';
import { CHAPTER_6_CONTENT } from './grade6/chapter06';
import { CHAPTER_7_CONTENT } from './grade6/chapter07';
import { CHAPTER_8_CONTENT } from './grade6/chapter08';
import { CHAPTER_9_CONTENT } from './grade6/chapter09';
import { CHAPTER_10_CONTENT } from './grade6/chapter10';
import { verifyCuratedQuestionBank, type VerificationAuditResult } from './mathVerifier';
import type { ChapterSummary, FullChapterContent, GradeId } from './types';

export interface GradeDefinition {
  id: GradeId;
  label: string;
  textbookReference: string;
  chapters: ChapterSummary[];
  available: boolean;
}

/**
 * Grade-extensible curriculum registry:
 * All 10 NCERT Grade 6 (Ganita Prakash) chapters are live and deterministically verified.
 * Grades 7 & 8 plug cleanly into the exact same schema in Phase 4.
 */
export const CURRICULUM_GRADES: GradeDefinition[] = [
  {
    id: 'grade-6',
    label: 'Grade 6',
    textbookReference: 'NCERT Ganita Prakash',
    chapters: GRADE_6_CHAPTERS,
    available: true,
  },
  {
    id: 'grade-7',
    label: 'Grade 7',
    textbookReference: 'NCERT Mathematics (Planned)',
    chapters: [],
    available: false,
  },
  {
    id: 'grade-8',
    label: 'Grade 8',
    textbookReference: 'NCERT Mathematics (Planned)',
    chapters: [],
    available: false,
  },
];

const FULL_CHAPTERS_BY_ID: Record<string, FullChapterContent> = {
  'ch-01': CHAPTER_1_CONTENT,
  'ch-02': CHAPTER_2_CONTENT,
  'ch-03': CHAPTER_3_CONTENT,
  'ch-04': CHAPTER_4_CONTENT,
  'ch-05': CHAPTER_5_CONTENT,
  'ch-06': CHAPTER_6_CONTENT,
  'ch-07': CHAPTER_7_CONTENT,
  'ch-08': CHAPTER_8_CONTENT,
  'ch-09': CHAPTER_9_CONTENT,
  'ch-10': CHAPTER_10_CONTENT,
};

export function getGrade6Chapters(): ChapterSummary[] {
  return GRADE_6_CHAPTERS;
}

export function getAvailableFullChapters(): FullChapterContent[] {
  return Object.values(FULL_CHAPTERS_BY_ID);
}

export function getChapterSummary(chapterId: string): ChapterSummary | undefined {
  return GRADE_6_CHAPTERS.find((c) => c.id === chapterId);
}

export function getFullChapterContent(chapterId: string): FullChapterContent | undefined {
  return FULL_CHAPTERS_BY_ID[chapterId];
}

let cachedAudit: VerificationAuditResult | null = null;

export function getAllCuratedVerificationAudit(): VerificationAuditResult {
  if (!cachedAudit) {
    const allQuestions = Object.values(FULL_CHAPTERS_BY_ID).flatMap((ch) => [
      ...ch.coreQuizQuestions,
      ...ch.bonusVerifiedQuestions,
    ]);
    cachedAudit = verifyCuratedQuestionBank(allQuestions);
  }
  return cachedAudit;
}
