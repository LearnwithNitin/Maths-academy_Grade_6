import { ArrowLeft, ArrowRight, CheckCircle2, FlaskConical, Layers } from 'lucide-react';
import type { ChapterSummary } from '../curriculum/types';

interface ChapterPreviewViewProps {
  chapter: ChapterSummary;
  onBack: () => void;
  onOpenLiveChapters: () => void;
}

export function ChapterPreviewView({
  chapter,
  onBack,
  onOpenLiveChapters,
}: ChapterPreviewViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Chapters</span>
        </button>
      </div>

      {/* Chapter Header Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 blueprint-surface space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-mono font-semibold text-navy-900">
            Chapter {String(chapter.chapterNumber).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{chapter.strand}</span>
          <span aria-hidden="true">·</span>
          <span>NCERT Grade 6 (Ganita Prakash)</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-amber-700">Phase 2 · Batch 2</span>
        </div>

        <h1 className="font-display text-3xl font-bold text-navy-900">{chapter.title}</h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
          {chapter.shortDescription}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenLiveChapters}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Live Chapters 1–5</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </button>
        </div>
      </section>

      {/* Official Topic Mapping & Learning Outcomes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-navy-900">
            <Layers className="w-4 h-4 text-gold-600" />
            <h2 className="font-display text-lg font-bold">Mapped NCERT Topics</h2>
          </div>
          <ol className="space-y-2.5 text-sm text-slate-700">
            {chapter.topics.map((topic) => (
              <li
                key={topic}
                className="py-2 border-b border-slate-100 last:border-b-0 leading-snug"
              >
                {topic}
              </li>
            ))}
          </ol>
        </section>

        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-navy-900">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <h2 className="font-display text-lg font-bold">Student Learning Outcomes</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
              {chapter.learningOutcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-navy-900 text-white rounded-xl p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-gold-400">
              <FlaskConical className="w-4 h-4" />
              <p className="text-xs font-semibold uppercase tracking-wider">
                Planned Batch 2 Interactive Lab
              </p>
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              {chapter.plannedLabTitle}
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              {chapter.plannedLabSummary}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
