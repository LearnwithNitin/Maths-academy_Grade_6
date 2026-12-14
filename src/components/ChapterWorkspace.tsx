import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckSquare,
  FlaskConical,
  Share2,
} from 'lucide-react';
import type { FullChapterContent } from '../curriculum/types';
import {
  computeChapterMastery,
  type ChapterProgressState,
  type QuizAttemptRecord,
} from '../storage/progressStorage';
import { AssessmentPlayer } from './AssessmentPlayer';
import { ConceptLessonView } from './ConceptLessonView';
import { LabRegistry } from './labs/LabRegistry';

export type ChapterTab = 'learn' | 'lab' | 'quiz';

interface ChapterWorkspaceProps {
  chapter: FullChapterContent;
  activeTab: ChapterTab;
  initialSectionId?: string;
  onChangeTab: (tab: ChapterTab) => void;
  chapterProgress: ChapterProgressState;
  aiAvailable: boolean;
  onToggleSectionComplete: (sectionId: string) => void;
  onLabModeExplored: (mode: string) => void;
  onQuizAttemptCompleted: (attempt: QuizAttemptRecord) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
  onBackToChapters: () => void;
}

export function ChapterWorkspace({
  chapter,
  activeTab,
  initialSectionId,
  onChangeTab,
  chapterProgress,
  aiAvailable,
  onToggleSectionComplete,
  onLabModeExplored,
  onQuizAttemptCompleted,
  onAskTutorWithContext,
  onBackToChapters,
}: ChapterWorkspaceProps) {
  const [linkCopied, setLinkCopied] = useState(false);
  const mastery = computeChapterMastery(chapterProgress, chapter.sections.length);
  const chapterFullTitle = `Chapter ${String(chapter.summary.chapterNumber).padStart(2, '0')}: ${chapter.summary.title}`;

  const handleCopyShareLink = async () => {
    const shareHash = `#chapter/${chapter.summary.id}/${activeTab}`;
    const shareUrl = `${window.location.origin}${window.location.pathname}${shareHash}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      // Fallback: update hash so user can copy directly from browser address bar
      window.location.hash = shareHash;
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2200);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9 space-y-7">
      {/* Breadcrumb, Share Action & Chapter Banner */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToChapters}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All 10 Chapters</span>
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-navy-900 bg-white border border-slate-200 hover:border-navy-900 rounded-lg transition-colors cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Chapter Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-gold-600" />
                <span>Copy Share Link</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 blueprint-surface flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-navy-900">
                Chapter {String(chapter.summary.chapterNumber).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{chapter.summary.strand}</span>
              <span aria-hidden="true">·</span>
              <span>NCERT Grade 6 (Ganita Prakash)</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {chapter.sections.length} Sections
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              {chapter.summary.title}
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              {chapter.summary.shortDescription}
            </p>
          </div>

          {/* Mastery Indicator */}
          <div className="w-full lg:w-64 shrink-0 bg-white border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-navy-900">Chapter Mastery</span>
              <span className="font-mono tabular-nums font-bold text-navy-900">
                {mastery.percent}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold-500 rounded-full transition-all duration-300"
                style={{ width: `${mastery.percent}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500">
              {mastery.band} · {chapterProgress.completedSectionIds.length}/{chapter.sections.length} topics ·{' '}
              {chapterProgress.labModesExplored.length}/3 lab modes
            </p>
          </div>
        </div>

        {/* Workspace Mode Tabs */}
        <div
          role="tablist"
          aria-label="Chapter learning modes"
          className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-full sm:w-fit overflow-x-auto"
        >
          {[
            { id: 'learn' as ChapterTab, label: '1. Concept Lessons', icon: BookOpen },
            { id: 'lab' as ChapterTab, label: '2. Interactive Maths Lab', icon: FlaskConical },
            { id: 'quiz' as ChapterTab, label: '3. Verified Quiz', icon: CheckSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-gold-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Workspace Tab Panel */}
      {activeTab === 'learn' && (
        <ConceptLessonView
          key={`learn-${chapter.summary.id}`}
          sections={chapter.sections}
          initialSectionId={initialSectionId}
          completedSectionIds={chapterProgress.completedSectionIds}
          onToggleSectionComplete={onToggleSectionComplete}
          onJumpToLab={() => onChangeTab('lab')}
          onJumpToQuiz={() => onChangeTab('quiz')}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      )}

      {activeTab === 'lab' && (
        <LabRegistry
          key={`lab-${chapter.summary.id}`}
          labId={chapter.labId}
          onModeExplored={onLabModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      )}

      {activeTab === 'quiz' && (
        <AssessmentPlayer
          key={`quiz-${chapter.summary.id}`}
          chapterId={chapter.summary.id}
          chapterTitle={chapterFullTitle}
          aiAvailable={aiAvailable}
          coreQuestions={chapter.coreQuizQuestions}
          bonusVerifiedQuestions={chapter.bonusVerifiedQuestions}
          sections={chapter.sections}
          onAttemptCompleted={onQuizAttemptCompleted}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      )}
    </div>
  );
}
