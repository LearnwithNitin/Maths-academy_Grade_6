import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  FileText,
  FlaskConical,
  RotateCcw,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { computeAcademyAnalytics } from '../analytics/learningAnalytics';
import type { ChapterSummary, FullChapterContent } from '../curriculum/types';
import type { AcademyProgressState } from '../storage/progressStorage';
import { ParentReportView } from './ParentReportView';

interface ProgressViewProps {
  chapters: ChapterSummary[];
  fullChapters: FullChapterContent[];
  progress: AcademyProgressState;
  onOpenChapter: (
    chapterId: string,
    tab?: 'learn' | 'lab' | 'quiz',
    sectionId?: string
  ) => void;
  onResetProgress: () => void;
}

type ProgressTab = 'analytics' | 'parent-report';

export function ProgressView({
  chapters,
  fullChapters,
  progress,
  onOpenChapter,
  onResetProgress,
}: ProgressViewProps) {
  const [activeTab, setActiveTab] = useState<ProgressTab>('analytics');
  const [confirmReset, setConfirmReset] = useState(false);

  const analytics = useMemo(
    () => computeAcademyAnalytics(progress, fullChapters),
    [progress, fullChapters]
  );

  const chapterSummariesById: Record<string, ChapterSummary> = useMemo(() => {
    const map: Record<string, ChapterSummary> = {};
    for (const ch of chapters) map[ch.id] = ch;
    return map;
  }, [chapters]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header & Mode Switcher */}
      <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold text-navy-700">
            Phase 3 Analytics & Adaptive Plan · Guest Mode (Local Device Only)
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy-900">
            Learning Progress & Reports
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Sub-view Tabs */}
          <div
            role="tablist"
            aria-label="Progress view mode"
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'analytics'}
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Analytics & Plan</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'parent-report'}
              onClick={() => setActiveTab('parent-report')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'parent-report'
                  ? 'bg-navy-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Parent Report</span>
            </button>
          </div>

          {/* Local Reset Confirmation */}
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:border-navy-900 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5 text-xs">
              <span className="text-rose-900 font-medium">Clear progress?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-md cursor-pointer"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 font-medium text-slate-700 hover:text-navy-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tab 2: Printable Parent & Teacher Report */}
      {activeTab === 'parent-report' ? (
        <ParentReportView analytics={analytics} />
      ) : (
        <div className="space-y-8">
          {/* 4-Column Analytics KPI Strip */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <p className="text-xs font-medium text-slate-500">Overall Grade 6 Mastery</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-navy-900">
                {analytics.overallMastery}%
              </p>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-500 rounded-full transition-all"
                  style={{ width: `${analytics.overallMastery}%` }}
                />
              </div>
              <p className="text-xs text-slate-600">
                {analytics.masteredChaptersCount} mastered · {analytics.proficientChaptersCount} proficient
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <p className="text-xs font-medium text-slate-500">Verified Quiz Accuracy</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-navy-900">
                {analytics.overallQuizAccuracy !== null
                  ? `${analytics.overallQuizAccuracy}%`
                  : '—'}
              </p>
              <p className="text-xs text-slate-600">
                {analytics.totalQuizAttempts > 0
                  ? `${analytics.totalCorrectAnswers}/${analytics.totalQuestionsAnswered} correct · ${analytics.averageHintsPerQuiz} hints/quiz`
                  : 'No verified quizzes logged yet'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <p className="text-xs font-medium text-slate-500">Topics & Visual Labs</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-navy-900">
                {analytics.completedSections}/{analytics.totalSections}
              </p>
              <p className="text-xs text-slate-600">
                {analytics.labsExplored}/{analytics.totalLabs} Interactive Lab modes explored
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <p className="text-xs font-medium text-slate-500">Weak Topics Flagged</p>
              <p className="font-mono tabular-nums text-3xl font-bold text-navy-900">
                {analytics.weakTopics.length}
              </p>
              <p className="text-xs text-slate-600">
                {analytics.weakTopics.length === 0
                  ? 'All tested sections clean'
                  : 'Targeted revision links ready'}
              </p>
            </div>
          </section>

          {/* Adaptive Learning Recommendations */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-navy-700">
                  Adaptive Study Recommendations
                </p>
                <h2 className="font-display text-xl font-bold text-navy-900">
                  Recommended Next Steps
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('parent-report')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-gold-600" />
                <span>Open Printable Parent Report</span>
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
                const accentText =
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
                    className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <p className={`text-xs font-semibold inline-flex items-center gap-1.5 ${accentText}`}>
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{rec.categoryLabel}</span>
                      </p>
                      <h3 className="font-display text-base font-bold text-navy-900 leading-snug">
                        {rec.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{rec.reason}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenChapter(rec.chapterId, rec.targetTab, rec.targetSectionId)
                      }
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer"
                    >
                      <span>{rec.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Visual Charts Row: Strand Mastery + Quiz Accuracy Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Strand Mastery Visual Breakdown */}
            <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold text-navy-700">NCERT Syllabus Balance</p>
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Mastery by Mathematical Strand
                </h2>
              </div>

              <div className="space-y-4">
                {analytics.strandBreakdown.map((st) => (
                  <div key={st.strand} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-navy-900">
                        {st.strand}{' '}
                        <span className="font-normal text-slate-500">
                          ({st.chapterCount} ch.)
                        </span>
                      </span>
                      <span className="font-mono tabular-nums font-bold text-navy-900">
                        {st.averageMastery}%
                      </span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-navy-900 rounded-full transition-all duration-300"
                        style={{ width: `${st.averageMastery}%` }}
                      />
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {st.band} · {st.completedSections}/{st.totalSections} topics · {st.labsExplored}/{st.totalLabs} labs
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Quiz Accuracy Trend SVG Line Chart */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-navy-700">Longitudinal Progress</p>
                  <h2 className="font-display text-lg font-bold text-navy-900">
                    Verified Quiz Score Trend
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-gold-600 font-semibold">
                  Gold line = 85% Mastery Target
                </span>
              </div>

              {analytics.scoreTrend.length < 2 ? (
                <div className="blueprint-dots border border-slate-200 rounded-xl p-8 text-center space-y-2">
                  <p className="text-sm font-semibold text-navy-900">
                    Complete at least 2 verified quizzes to unlock your score trend graph
                  </p>
                  <p className="text-xs text-slate-600">
                    {analytics.scoreTrend.length === 1
                      ? `1 quiz logged so far (${analytics.scoreTrend[0].chapterLabel}: ${analytics.scoreTrend[0].scorePercent}%). Take one more to see your trend line.`
                      : 'Each completed quiz across Chapters 1–10 automatically plots here.'}
                  </p>
                </div>
              ) : (
                <div className="blueprint-dots border border-slate-200 rounded-xl p-4 overflow-x-auto">
                  <svg
                    viewBox="0 0 460 175"
                    className="w-full min-w-[360px] h-auto"
                    role="img"
                    aria-label="Line chart of chronological verified quiz scores"
                  >
                    {/* Y-axis gridlines (0, 50, 85 target, 100) */}
                    {[0, 50, 85, 100].map((pct) => {
                      const y = 140 - (pct / 100) * 116;
                      const isTarget = pct === 85;
                      return (
                        <g key={pct}>
                          <line
                            x1="40"
                            y1={y}
                            x2="440"
                            y2={y}
                            stroke={isTarget ? '#fbb90b' : 'rgba(11,42,134,0.12)'}
                            strokeWidth={isTarget ? 1.8 : 1}
                            strokeDasharray={isTarget ? '5 4' : '3 3'}
                          />
                          <text
                            x="34"
                            y={y + 3.5}
                            textAnchor="end"
                            className={`font-mono text-[10px] ${
                              isTarget ? 'fill-gold-600 font-bold' : 'fill-slate-500'
                            }`}
                          >
                            {pct}%
                          </text>
                        </g>
                      );
                    })}

                    {/* Score Polyline */}
                    {(() => {
                      const pts = analytics.scoreTrend.map((pt, idx) => {
                        const x =
                          56 +
                          (idx / Math.max(1, analytics.scoreTrend.length - 1)) * 368;
                        const y = 140 - (pt.scorePercent / 100) * 116;
                        return { x, y, pt };
                      });
                      const polyStr = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
                      return (
                        <g>
                          <polyline
                            points={polyStr}
                            fill="none"
                            stroke="#0b2a86"
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                          />
                          {pts.map((p, i) => (
                            <g key={i}>
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r="5"
                                fill={p.pt.scorePercent >= 85 ? '#1b7f47' : '#fbb90b'}
                                stroke="#0b2a86"
                                strokeWidth="1.8"
                              />
                              <text
                                x={p.x}
                                y={160}
                                textAnchor="middle"
                                className="fill-slate-600 font-mono text-[9.5px]"
                              >
                                {p.pt.chapterLabel}
                              </text>
                            </g>
                          ))}
                        </g>
                      );
                    })()}
                  </svg>
                </div>
              )}
            </section>
          </div>

          {/* Weak-Topic Diagnostic Radar */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-navy-700">Diagnostic Insights</p>
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Topics Needing Revision
                </h2>
              </div>
              <span className="text-xs text-slate-500">
                Auto-clears when you score 100% on the chapter’s core quiz
              </span>
            </div>

            {analytics.weakTopics.length === 0 ? (
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex items-center gap-3 text-xs text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <p>
                  No weak quiz topics are currently flagged! Take verified quizzes across Chapters
                  1–10 to surface personalized revision recommendations here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {analytics.weakTopics.slice(0, 6).map((wt) => (
                  <div
                    key={`${wt.chapterId}-${wt.sectionId}`}
                    className="border border-amber-200 bg-amber-50/60 rounded-xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-mono font-semibold text-amber-900">
                        Ch. {String(wt.chapterNumber).padStart(2, '0')} · Section {wt.sectionId} · Missed {wt.missCount}×
                      </p>
                      <p className="text-sm font-semibold text-navy-900 truncate mt-0.5">
                        {wt.sectionTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(wt.chapterId, 'learn', wt.sectionId)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Revise Topic
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* All 10 Chapters Mastery Matrix & Recent Quiz Attempts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-navy-900">
                All 10 Chapters Breakdown
              </h2>

              <div className="divide-y divide-slate-100">
                {analytics.chapterRows.map((row) => (
                  <div key={row.chapterId} className="py-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-900 truncate">
                          <span className="font-mono text-xs text-slate-500 mr-1.5">
                            Ch. {String(row.chapterNumber).padStart(2, '0')}
                          </span>
                          {row.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {row.completedSections}/{row.totalSections} topics · {row.labsExplored}/3
                          labs · Best quiz:{' '}
                          {row.bestQuizScore !== null ? `${row.bestQuizScore}%` : '—'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono tabular-nums text-xs font-bold text-navy-900 mr-1">
                          {row.masteryPercent}%
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(row.chapterId, 'learn')}
                          className="px-2 py-1 text-[11px] font-semibold text-navy-900 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                        >
                          Learn
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(row.chapterId, 'quiz')}
                          className="px-2 py-1 text-[11px] font-semibold text-navy-900 bg-gold-100 hover:bg-gold-200/80 rounded-md cursor-pointer"
                        >
                          Quiz
                        </button>
                      </div>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-500 rounded-full transition-all"
                        style={{ width: `${row.masteryPercent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Recent Quiz Attempts
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    onOpenChapter(progress.lastActiveChapterId || 'ch-01', 'quiz')
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
                >
                  <span>Practice Quiz</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {progress.quizAttempts.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center space-y-2">
                  <p className="text-sm font-semibold text-navy-900">No quiz attempts yet</p>
                  <p className="text-xs text-slate-600">
                    Complete any verified chapter quiz across Chapters 1–10 to record your mastery
                    score here.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-3 font-semibold">Chapter</th>
                        <th className="py-2 pr-3 font-semibold">Score</th>
                        <th className="py-2 pr-3 font-semibold">Correct</th>
                        <th className="py-2 font-semibold">Sections to Review</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {progress.quizAttempts.slice(0, 12).map((att) => {
                        const ch = chapterSummariesById[att.chapterId];
                        const chLabel = ch
                          ? `Ch. ${String(ch.chapterNumber).padStart(2, '0')}`
                          : att.chapterId;
                        return (
                          <tr key={att.id}>
                            <td className="py-2.5 pr-3 font-medium text-navy-900 whitespace-nowrap">
                              <span className="font-mono font-semibold">{chLabel}</span>{' '}
                              <span className="text-slate-500">
                                · {att.mode === 'core-quiz' ? 'Core' : 'Bonus'}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 font-mono tabular-nums font-semibold text-navy-900">
                              {att.scorePercent}%
                            </td>
                            <td className="py-2.5 pr-3 font-mono tabular-nums text-slate-600">
                              {att.correctCount}/{att.totalQuestions}
                            </td>
                            <td className="py-2.5 text-slate-600">
                              {att.weakSections.length === 0
                                ? 'All sections mastered'
                                : att.weakSections.map((s) => `Sec. ${s}`).join(', ')}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          {/* Privacy & Phase Roadmap Notice */}
          <section className="bg-navy-50 border border-navy-900/15 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-navy-900 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-navy-900">
                  Child Privacy First · Zero Personal Information Collected
                </p>
                <p>
                  Progress, recommendations, and printable parent reports stay 100% in this
                  browser: no sign-in, email, or child personal data is stored or sent to any
                  server. The only exception is the optional AI Tutor (when available): questions
                  typed into it are sent to Google's Gemini AI to write the replies.
                </p>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
