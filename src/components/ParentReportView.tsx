import { useState } from 'react';
import { Check, Copy, Printer, ShieldCheck } from 'lucide-react';
import {
  formatParentReportPlainText,
  type AcademyAnalyticsSummary,
} from '../analytics/learningAnalytics';
import { BRAND_LOGO_URL } from '../utils/assetPaths';

interface ParentReportViewProps {
  analytics: AcademyAnalyticsSummary;
}

export function ParentReportView({ analytics }: ParentReportViewProps) {
  // Intentionally kept strictly in temporary React state for printing—never persisted to localStorage or server
  const [studentName, setStudentName] = useState('');
  const [termNote, setTermNote] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const reportDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleCopySummary = async () => {
    const text = formatParentReportPlainText(analytics, studentName);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const parentHomeTip = (() => {
    if (analytics.weakTopics.length > 0) {
      const top = analytics.weakTopics[0];
      return `Focus 15 minutes this week on Chapter ${top.chapterNumber} (${top.chapterTitle}), specifically Section ${top.sectionId}: ${top.sectionTitle}. Have the student explain the worked example aloud before retrying the verified quiz.`;
    }
    if (analytics.focusStrand && analytics.focusStrand.averageMastery < 60) {
      return `Encourage steady practice in the ${analytics.focusStrand.strand} strand (currently ${analytics.focusStrand.averageMastery}%). Using the Interactive Maths Lab before taking the chapter quiz builds visual intuition.`;
    }
    return 'Strong balanced progress across NCERT Grade 6 strands! Encourage regular mixed review quizzes and asking the Socratic AI Tutor "why" questions to deepen conceptual reasoning.';
  })();

  return (
    <div className="space-y-6">
      {/* Screen-only Report Controls (hidden when printing) */}
      <div className="no-print bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-navy-900">
              Parent & Teacher Report Controls
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Optional label fields are used strictly for your printed PDF—never saved or uploaded anywhere.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-navy-900 bg-white border border-slate-300 hover:border-navy-900 rounded-lg transition-colors cursor-pointer"
            >
              {copiedSummary ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-gold-600" />
                  <span>Copy Text Summary</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-gold-400" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label htmlFor="report-student-name" className="block text-xs font-medium text-slate-700 mb-1">
              Student Name (optional, print-only)
            </label>
            <input
              id="report-student-name"
              type="text"
              maxLength={60}
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="e.g., Aarav Sharma — Class 6B"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-navy-900 focus:outline-none focus:bg-white focus:border-navy-900"
            />
          </div>
          <div>
            <label htmlFor="report-term-note" className="block text-xs font-medium text-slate-700 mb-1">
              Term / Teacher Note (optional, print-only)
            </label>
            <input
              id="report-term-note"
              type="text"
              maxLength={80}
              value={termNote}
              onChange={(e) => setTermNote(e.target.value)}
              placeholder="e.g., Term 1 Review · Mid-Semester Check-in"
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-navy-900 focus:outline-none focus:bg-white focus:border-navy-900"
            />
          </div>
        </div>
      </div>

      {/* Printable Report Sheet */}
      <article className="print-card bg-white border border-slate-200 rounded-2xl p-6 sm:p-9 space-y-7">
        {/* Official Branded Report Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-navy-900 pb-5">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_LOGO_URL}
              alt="Learn with Nitin crest"
              className="w-12 h-12 rounded-full object-cover bg-white ring-1 ring-slate-200 shrink-0"
            />
            <div>
              <p className="font-display text-lg font-bold text-navy-900">
                Learn with Nitin Maths Academy
              </p>
              <p className="text-xs text-slate-600">
                Official Grade 6 Learning Progress Report · NCERT Ganita Prakash
              </p>
            </div>
          </div>

          <div className="text-left sm:text-right text-xs text-slate-600 space-y-0.5">
            <p className="font-mono font-semibold text-navy-900">{reportDate}</p>
            {studentName.trim() && (
              <p className="font-semibold text-slate-800">{studentName.trim()}</p>
            )}
            {termNote.trim() && <p className="text-slate-500">{termNote.trim()}</p>}
          </div>
        </header>

        {/* Executive Performance Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-navy-50 border border-navy-900/15 rounded-xl p-4">
            <p className="text-[11px] font-medium text-slate-600">Overall Mastery</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
              {analytics.overallMastery}%
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {analytics.masteredChaptersCount}/10 chapters mastered
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[11px] font-medium text-slate-600">Concept Lessons</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
              {analytics.completedSections}/{analytics.totalSections}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">NCERT sections done</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[11px] font-medium text-slate-600">Interactive Labs</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
              {analytics.labsExplored}/{analytics.totalLabs}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Visual modes explored</p>
          </div>

          <div className="bg-gold-50 border border-gold-500/35 rounded-xl p-4">
            <p className="text-[11px] font-medium text-slate-700">Verified Quiz Accuracy</p>
            <p className="mt-1 font-mono tabular-nums text-2xl font-bold text-navy-900">
              {analytics.overallQuizAccuracy !== null ? `${analytics.overallQuizAccuracy}%` : '—'}
            </p>
            <p className="text-[11px] text-slate-600 mt-0.5">
              {analytics.totalQuizAttempts} verified attempt{analytics.totalQuizAttempts === 1 ? '' : 's'}
            </p>
          </div>
        </section>

        {/* Strand Performance Summary */}
        <section className="space-y-3">
          <h3 className="font-display text-base font-bold text-navy-900">
            Performance by Mathematical Strand
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {analytics.strandBreakdown.map((strand) => (
              <div
                key={strand.strand}
                className="border border-slate-200 rounded-xl p-4 space-y-2 bg-white"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-navy-900">{strand.strand}</span>
                  <span className="font-mono tabular-nums font-bold text-navy-900">
                    {strand.averageMastery}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-500 rounded-full"
                    style={{ width: `${strand.averageMastery}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  {strand.band} · {strand.completedSections}/{strand.totalSections} topics ·{' '}
                  {strand.labsExplored}/{strand.totalLabs} labs
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Complete 10-Chapter Mastery Table */}
        <section className="space-y-3">
          <h3 className="font-display text-base font-bold text-navy-900">
            Chapter-by-Chapter Mastery Ledger (Chapters 1–10)
          </h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <th className="py-2.5 px-3 font-semibold">Chapter</th>
                  <th className="py-2.5 px-3 font-semibold">Strand</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Topics</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Labs</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Best Quiz</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {analytics.chapterRows.map((row) => (
                  <tr key={row.chapterId}>
                    <td className="py-2.5 px-3 font-medium text-navy-900">
                      <span className="font-mono text-slate-500 mr-1.5">
                        {String(row.chapterNumber).padStart(2, '0')}
                      </span>
                      {row.title}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">{row.strand}</td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-center text-slate-700">
                      {row.completedSections}/{row.totalSections}
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-center text-slate-700">
                      {row.labsExplored}/3
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums text-center text-slate-700">
                      {row.bestQuizScore !== null ? `${row.bestQuizScore}%` : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <span className="font-mono tabular-nums font-bold text-navy-900 mr-1.5">
                        {row.masteryPercent}%
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          row.band === 'Mastered'
                            ? 'text-emerald-700'
                            : row.band === 'Proficient'
                              ? 'text-navy-700'
                              : row.band === 'Building'
                                ? 'text-amber-700'
                                : 'text-slate-400'
                        }`}
                      >
                        ({row.band})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Actionable Parent & Teacher Guidance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="bg-gold-50 border border-gold-500/35 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-semibold text-navy-900">Suggested Home Study Focus</p>
            <p className="text-xs text-slate-700 leading-relaxed">{parentHomeTip}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-semibold text-navy-900 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>Assessment Integrity & Privacy</span>
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mastery combines completed lessons (25%), interactive lab exploration (15%), and
              independently verified quiz accuracy (60%). All records stay strictly private on this
              device.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
