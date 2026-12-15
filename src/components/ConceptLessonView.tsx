import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import type { LessonSection } from '../curriculum/types';

interface ConceptLessonViewProps {
  sections: LessonSection[];
  initialSectionId?: string;
  completedSectionIds: string[];
  onToggleSectionComplete: (sectionId: string) => void;
  onJumpToLab: () => void;
  onJumpToQuiz: () => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

export function ConceptLessonView({
  sections,
  initialSectionId,
  completedSectionIds,
  onToggleSectionComplete,
  onJumpToLab,
  onJumpToQuiz,
  onAskTutorWithContext,
}: ConceptLessonViewProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    initialSectionId && sections.some((s) => s.id === initialSectionId)
      ? initialSectionId
      : sections[0]?.id ?? '1.1'
  );
  const [revealedQuickCheckIds, setRevealedQuickCheckIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSectionId && sections.some((s) => s.id === initialSectionId)) {
      setActiveSectionId(initialSectionId);
    }
  }, [initialSectionId, sections]);

  const activeSection = sections.find((s) => s.id === activeSectionId) ?? sections[0];
  const activeIndex = sections.findIndex((s) => s.id === activeSection.id);
  const isCompleted = completedSectionIds.includes(activeSection.id);
  const quickCheckRevealed = Boolean(revealedQuickCheckIds[activeSection.id]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Section Index Sidebar */}
      <aside
        aria-label="Chapter sections"
        className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2"
      >
        <div className="px-2 pb-2 border-b border-slate-100 flex items-center justify-between text-xs">
          <span className="font-semibold text-navy-900">Chapter Sections</span>
          <span className="font-mono tabular-nums text-slate-500">
            {completedSectionIds.length} / {sections.length} done
          </span>
        </div>

        <nav className="space-y-1">
          {sections.map((section) => {
            const selected = section.id === activeSection.id;
            const done = completedSectionIds.includes(section.id);
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSectionId(section.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-start gap-2.5 cursor-pointer ${
                  selected
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {done ? (
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      selected ? 'text-gold-400' : 'text-emerald-600'
                    }`}
                  />
                ) : (
                  <Circle
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      selected ? 'text-slate-300' : 'text-slate-300'
                    }`}
                  />
                )}
                <div className="min-w-0">
                  <p
                    className={`font-mono text-[11px] ${
                      selected ? 'text-gold-400' : 'text-slate-400'
                    }`}
                  >
                    Section {section.id}
                  </p>
                  <p className="text-sm font-semibold truncate">{section.title}</p>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
          <button
            type="button"
            onClick={onJumpToLab}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-navy-900 bg-gold-100 hover:bg-gold-200/70 rounded-lg transition-colors cursor-pointer"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Try Interactive Maths Lab</span>
          </button>
        </div>
      </aside>

      {/* Main Active Concept Reading Panel */}
      <article className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-7">
        {/* Header */}
        <div className="space-y-2 border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-navy-700">
              Section {activeSection.id} · NCERT Ganita Prakash
            </span>
            <button
              type="button"
              onClick={() =>
                onAskTutorWithContext(
                  `Section ${activeSection.id}: ${activeSection.title}`,
                  `Student is studying "${activeSection.title}". Key rule: ${activeSection.keyRuleFormula}`
                )
              }
              className="ai-only inline-flex items-center gap-1.5 font-semibold text-navy-900 hover:text-navy-700 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Ask AI Tutor About This Topic</span>
            </button>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
            {activeSection.title}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">{activeSection.summary}</p>
        </div>

        {/* Core Explanation */}
        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-navy-900">Core Mathematical Idea</h3>
          <p className="text-[15px] text-slate-700 leading-relaxed max-w-[70ch]">
            {activeSection.coreIdea}
          </p>
        </div>

        {/* Formula / Key Rule Card */}
        <div className="bg-navy-900 text-white rounded-xl p-5 space-y-1.5">
          <p className="text-xs font-medium text-gold-400">{activeSection.keyRuleTitle}</p>
          <p className="font-mono text-sm sm:text-base font-semibold tracking-tight text-white">
            {activeSection.keyRuleFormula}
          </p>
        </div>

        {/* Worked Examples */}
        <div className="space-y-4">
          <h3 className="font-display text-lg font-bold text-navy-900">
            Step-by-Step Worked {activeSection.workedExamples.length === 1 ? 'Example' : 'Examples'}
          </h3>

          <div className="space-y-4">
            {activeSection.workedExamples.map((ex, idx) => (
              <div
                key={ex.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3.5"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-navy-700">
                    Worked Example {idx + 1} · {ex.title}
                  </p>
                  <p className="text-sm font-medium text-slate-900 leading-relaxed">{ex.problem}</p>
                </div>

                <ol className="space-y-2 text-sm text-slate-700">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="font-mono text-xs font-semibold text-navy-900 bg-white border border-slate-200 rounded w-5 h-5 inline-flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-emerald-800">
                    Verified Result: {ex.finalAnswer}
                  </span>
                  <span className="text-slate-600">{ex.keyInsight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Everyday Context */}
        <div className="bg-gold-50 border border-gold-500/30 rounded-xl p-4 space-y-1">
          <p className="text-xs font-semibold text-navy-900">Where You See This Beyond Class</p>
          <p className="text-sm text-slate-700 leading-relaxed">
            {activeSection.realWorldConnection}
          </p>
        </div>

        {/* Self-Check Reveal */}
        <div className="border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-navy-700">Quick Mental Check</p>
            <button
              type="button"
              onClick={() =>
                setRevealedQuickCheckIds((prev) => ({
                  ...prev,
                  [activeSection.id]: !prev[activeSection.id],
                }))
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
            >
              {quickCheckRevealed ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide Answer</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Reveal Verified Answer</span>
                </>
              )}
            </button>
          </div>
          <p className="text-sm font-medium text-slate-900">{activeSection.quickCheckPrompt}</p>
          {quickCheckRevealed && (
            <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
              {activeSection.quickCheckAnswer}
            </p>
          )}
        </div>

        {/* Action Footer: Mark Complete & Next Section */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              // A topic only counts towards mastery once the Quick Check has been attempted
              disabled={!isCompleted && !quickCheckRevealed}
              onClick={() => onToggleSectionComplete(activeSection.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-lg transition-colors ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 cursor-pointer'
                  : quickCheckRevealed
                    ? 'bg-navy-900 text-white hover:bg-navy-800 cursor-pointer'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed Topic' : 'Mark Topic Complete'}</span>
            </button>
            {!isCompleted && !quickCheckRevealed && (
              <p className="text-xs text-slate-500">
                Try the Quick Check above, then check your answer to unlock this.
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {activeIndex > 0 && (
              <button
                type="button"
                onClick={() => setActiveSectionId(sections[activeIndex - 1].id)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Previous Section
              </button>
            )}
            {activeIndex < sections.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveSectionId(sections[activeIndex + 1].id)}
                className="px-4 py-2 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer"
              >
                Next: Section {sections[activeIndex + 1].id}
              </button>
            ) : (
              <button
                type="button"
                onClick={onJumpToQuiz}
                className="px-4 py-2 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer"
              >
                Start Verified Chapter Quiz
              </button>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
