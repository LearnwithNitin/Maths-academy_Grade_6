import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  FlaskConical,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { computeAcademyAnalytics } from '../analytics/learningAnalytics';
import type { ChapterSummary, FullChapterContent, MathStrand } from '../curriculum/types';
import {
  computeChapterMastery,
  type AcademyProgressState,
} from '../storage/progressStorage';
import { BRAND_LOGO_URL, HERO_ILLUSTRATION_URL } from '../utils/assetPaths';

interface DashboardViewProps {
  mode: 'dashboard' | 'chapters';
  chapters: ChapterSummary[];
  fullChapters: FullChapterContent[];
  progress: AcademyProgressState;
  onOpenChapter: (
    chapterId: string,
    initialTab?: 'learn' | 'lab' | 'quiz',
    sectionId?: string
  ) => void;
  onPreviewChapter: (chapter: ChapterSummary) => void;
  onOpenTutor: () => void;
  onOpenProgress: () => void;
}

const STRAND_FILTERS: Array<'All' | MathStrand> = [
  'All',
  'Numbers & Patterns',
  'Geometry',
  'Data & Measurement',
];

const HERO_IMAGE_PATH = HERO_ILLUSTRATION_URL;

export function DashboardView({
  mode,
  chapters,
  fullChapters,
  progress,
  onOpenChapter,
  onPreviewChapter,
  onOpenTutor,
  onOpenProgress,
}: DashboardViewProps) {
  const [selectedStrand, setSelectedStrand] = useState<'All' | MathStrand>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImageError, setHeroImageError] = useState(false);

  const analytics = useMemo(
    () => computeAcademyAnalytics(progress, fullChapters),
    [progress, fullChapters]
  );

  const fullChapterMap = useMemo(() => {
    const map: Record<string, FullChapterContent> = {};
    for (const fc of fullChapters) {
      map[fc.summary.id] = fc;
    }
    return map;
  }, [fullChapters]);

  // Compute aggregate KPI metrics across all currently live chapters (Chapters 1–5)
  const stats = useMemo(() => {
    let totalSections = 0;
    let completedSections = 0;
    let totalMastery = 0;
    let totalVerifiedQuestions = 0;

    for (const fc of fullChapters) {
      totalSections += fc.sections.length;
      totalVerifiedQuestions += fc.coreQuizQuestions.length + fc.bonusVerifiedQuestions.length;
      const chProg = progress.chapters[fc.summary.id];
      completedSections += chProg?.completedSectionIds.length ?? 0;
      totalMastery += computeChapterMastery(chProg, fc.sections.length).percent;
    }

    const avgMastery =
      fullChapters.length > 0 ? Math.round(totalMastery / fullChapters.length) : 0;

    return {
      liveCount: fullChapters.length,
      totalSections,
      completedSections,
      avgMastery,
      totalVerifiedQuestions,
    };
  }, [fullChapters, progress.chapters]);

  // Determine the resume chapter for the hero CTA
  const resumeChapter =
    fullChapterMap[progress.lastActiveChapterId] ?? fullChapters[0];
  const resumeProgress = progress.chapters[resumeChapter.summary.id];
  const resumeMastery = computeChapterMastery(
    resumeProgress,
    resumeChapter.sections.length
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      const matchesStrand = selectedStrand === 'All' || ch.strand === selectedStrand;
      if (!matchesStrand) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.shortDescription.toLowerCase().includes(q) ||
        ch.topics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [chapters, selectedStrand, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Hero Banner (Dashboard mode) */}
      {mode === 'dashboard' && (
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary Focal Narrative Card */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 blueprint-surface flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={BRAND_LOGO_URL}
                    alt="Learn with Nitin — Learn, Create, Grow"
                    className="w-12 h-12 rounded-full object-cover bg-white ring-1 ring-navy-900/15 shadow-xs shrink-0"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-navy-900">
                      Learn with Nitin Maths Academy
                    </p>
                    <p className="text-xs text-slate-500">
                      Learn · Create · Grow · NCERT Grade 6 (Ganita Prakash)
                    </p>
                  </div>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                  Build mathematical clarity, one visual pattern at a time.
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  Explore original Grade 6 concept lessons, test ideas inside hands-on
                  geometric labs, and check your mastery with independently verified
                  problems and step-by-step Socratic guidance.
                </p>
              </div>

              <div className="pt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenChapter(resumeChapter.summary.id, 'learn')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
                >
                  <span>
                    {resumeMastery.percent > 0
                      ? `Continue Ch. ${resumeChapter.summary.chapterNumber}: ${resumeChapter.summary.title}`
                      : `Begin Ch. ${resumeChapter.summary.chapterNumber}: ${resumeChapter.summary.title}`}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChapter(resumeChapter.summary.id, 'lab')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4 text-gold-600" />
                  <span>Open Interactive Lab</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenTutor}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-gold-600" />
                  <span>Ask AI Tutor</span>
                </button>
              </div>
            </div>

            {/* Right Visual Blueprint Frame */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div className="relative flex-1 min-h-[220px] bg-slate-50">
                {!heroImageError ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Geometric blueprint illustration showing compass arcs, triangular lattices, and golden spiral lines"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImageError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full blueprint-surface flex items-center justify-center p-8">
                    <svg
                      viewBox="0 0 240 160"
                      className="w-full max-w-[220px] h-auto"
                      aria-hidden="true"
                    >
                      <circle
                        cx="120"
                        cy="80"
                        r="56"
                        stroke="#002B7F"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <polygon
                        points="120,24 168,108 72,108"
                        stroke="#FFB800"
                        strokeWidth="2"
                        fill="rgba(255,184,0,0.08)"
                      />
                      <rect
                        x="80"
                        y="40"
                        width="80"
                        height="80"
                        stroke="#002B7F"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        fill="none"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <div className="px-5 py-4 bg-navy-900 text-white flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-300">
                    All 10 Grade 6 Chapters Live · Complete Syllabus
                  </p>
                  <p className="font-display text-sm font-semibold text-white truncate">
                    Chapter {String(resumeChapter.summary.chapterNumber).padStart(2, '0')} ·{' '}
                    {resumeChapter.summary.title}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-sm font-semibold text-gold-400 whitespace-nowrap">
                  {resumeMastery.percent}% Ready
                </span>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Interactive Chapters</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-navy-900">
                {stats.liveCount} / {chapters.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">Complete NCERT Ganita Prakash</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Topics Completed</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-navy-900">
                {stats.completedSections} / {stats.totalSections}
              </p>
              <p className="mt-1 text-xs text-slate-600">Across all 10 chapters</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Average Mastery</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-navy-900">
                {stats.avgMastery}%
              </p>
              <p className="mt-1 text-xs text-slate-600">Across all {stats.liveCount} live chapters</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Verified Question Bank</p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-navy-900">
                {stats.totalVerifiedQuestions} Qs
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {progress.quizAttempts.length > 0
                  ? `${progress.quizAttempts.length} quiz attempt${progress.quizAttempts.length === 1 ? '' : 's'} logged`
                  : '100% independently verified'}
              </p>
            </div>
          </div>

          {/* Phase 3 Adaptive Study Recommendations Strip */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-navy-700">
                  Adaptive Learning Path
                </p>
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Recommended Next Steps for You
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenProgress}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
              >
                <BarChart3 className="w-3.5 h-3.5 text-gold-600" />
                <span>View Full Analytics & Parent Report</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {analytics.recommendations.map((rec) => {
                const Icon =
                  rec.priority === 'revision'
                    ? AlertTriangle
                    : rec.priority === 'lab'
                      ? FlaskConical
                      : rec.priority === 'quiz'
                        ? Target
                        : Compass;
                const labelTone =
                  rec.priority === 'revision'
                    ? 'text-amber-700'
                    : rec.priority === 'lab'
                      ? 'text-navy-700'
                      : rec.priority === 'quiz'
                        ? 'text-emerald-700'
                        : 'text-slate-600';

                return (
                  <div
                    key={rec.id}
                    className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <p className={`text-[11px] font-semibold inline-flex items-center gap-1.5 ${labelTone}`}>
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{rec.categoryLabel}</span>
                      </p>
                      <h3 className="font-display text-sm font-bold text-navy-900 leading-snug">
                        {rec.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {rec.reason}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenChapter(rec.chapterId, rec.targetTab, rec.targetSectionId)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer"
                    >
                      <span>{rec.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Chapters Section Header & Interactive Filters */}
      <section className="space-y-6" aria-labelledby="chapters-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold text-navy-700">
              Grade 6 Curriculum · NCERT Ganita Prakash
            </p>
            <h2
              id="chapters-heading"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy-900"
            >
              All 10 Chapters
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chapter or topic..."
                aria-label="Search chapters or topics"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-navy-900"
              />
            </div>

            {/* Interactive Strand Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Filter chapters by strand"
              className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            >
              {STRAND_FILTERS.map((strand) => {
                const active = selectedStrand === strand;
                return (
                  <button
                    key={strand}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedStrand(strand)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-navy-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {strand === 'All' ? 'All 10' : strand}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 10 NCERT Chapter Cards Grid */}
        {filteredChapters.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-navy-900">
              No matching chapters found
            </p>
            <p className="text-sm text-slate-600">
              Try clearing your search or switching back to All 10 chapters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedStrand('All');
              }}
              className="mt-2 px-4 py-2 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredChapters.map((chapter) => {
              const fullCh = fullChapterMap[chapter.id];
              const isAvailable = chapter.availability === 'available' && Boolean(fullCh);
              const mastery =
                isAvailable && fullCh
                  ? computeChapterMastery(
                      progress.chapters[chapter.id],
                      fullCh.sections.length
                    )
                  : null;

              return (
                <article
                  key={chapter.id}
                  className={`rounded-xl border transition-colors flex flex-col justify-between p-6 ${
                    isAvailable
                      ? 'bg-white border-navy-900/25 shadow-xs hover:border-navy-900'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Unboxed Editorial Metadata Line */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-navy-900">
                          Chapter {String(chapter.chapterNumber).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.strand}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {chapter.topics.length} topics
                        </span>
                      </div>
                      <span
                        className={`font-semibold ${
                          isAvailable ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {isAvailable ? 'Interactive Now' : 'Batch 2 Roadmap'}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-navy-900">
                      {chapter.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {chapter.shortDescription}
                    </p>

                    {/* Subtle Topic Preview List */}
                    <p className="text-xs text-slate-500 pt-1">
                      <span className="font-semibold text-slate-700">Key focus: </span>
                      {chapter.topics
                        .slice(0, 3)
                        .map((t) => t.replace(/^\d+\.\d+\s+/, ''))
                        .join(' · ')}
                      {chapter.topics.length > 3 ? ` · +${chapter.topics.length - 3} more` : ''}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                    {isAvailable && mastery && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-600 font-medium">
                            Progress ({mastery.band})
                          </span>
                          <span className="font-mono tabular-nums font-semibold text-navy-900">
                            {mastery.percent}%
                          </span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold-500 rounded-full transition-all duration-300"
                            style={{ width: `${mastery.percent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 flex items-center gap-1.5">
                        {isAvailable ? (
                          <>
                            <BookOpen className="w-3.5 h-3.5 text-navy-700" />
                            <span>Lessons, Lab & Verified Quiz</span>
                          </>
                        ) : (
                          <>
                            <Compass className="w-3.5 h-3.5 text-slate-400" />
                            <span>Est. {chapter.estimatedMinutes} min · Topic map ready</span>
                          </>
                        )}
                      </span>

                      {isAvailable ? (
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter.id, 'learn')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>{mastery && mastery.percent > 0 ? 'Continue' : 'Open Chapter'}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onPreviewChapter(chapter)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>View Syllabus Map</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
