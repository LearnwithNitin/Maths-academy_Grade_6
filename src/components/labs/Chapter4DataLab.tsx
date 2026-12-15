import { useEffect, useState } from 'react';
import { Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';

type DataLabMode = 'bar-graph' | 'tally' | 'pictograph';

interface Chapter4DataLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

interface SurveyItem {
  id: string;
  label: string;
  count: number;
}

const INITIAL_SURVEY: SurveyItem[] = [
  { id: 'cricket', label: 'Cricket', count: 18 },
  { id: 'football', label: 'Football', count: 14 },
  { id: 'chess', label: 'Chess', count: 10 },
  { id: 'athletics', label: 'Athletics', count: 16 },
];

function TallyBundleSvg({ count }: { count: number }) {
  const bundles = Math.floor(count / 5);
  const rem = count % 5;
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {Array.from({ length: bundles }, (_, bIdx) => (
        <svg key={`b-${bIdx}`} width="32" height="22" viewBox="0 0 32 22" aria-hidden="true">
          <line x1="4" y1="3" x2="4" y2="19" stroke="#0b2a86" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="10" y1="3" x2="10" y2="19" stroke="#0b2a86" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="3" x2="16" y2="19" stroke="#0b2a86" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="22" y1="3" x2="22" y2="19" stroke="#0b2a86" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="1" y1="17" x2="26" y2="5" stroke="#fbb90b" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      ))}
      {rem > 0 && (
        <svg width={rem * 7 + 4} height="22" viewBox={`0 0 ${rem * 7 + 4} 22`} aria-hidden="true">
          {Array.from({ length: rem }, (_, rIdx) => (
            <line
              key={rIdx}
              x1={4 + rIdx * 6}
              y1="3"
              x2={4 + rIdx * 6}
              y2="19"
              stroke="#0b2a86"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )}
      {count === 0 && <span className="text-xs text-slate-400">None</span>}
    </div>
  );
}

export function Chapter4DataLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter4DataLabProps) {
  const [mode, setMode] = useState<DataLabMode>('bar-graph');
  const [items, setItems] = useState<SurveyItem[]>(INITIAL_SURVEY);
  const [axisStep, setAxisStep] = useState<number>(5);
  const [pictoKey, setPictoKey] = useState<number>(4);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const totalCount = items.reduce((acc, it) => acc + it.count, 0);
  const maxItem = items.reduce((best, cur) => (cur.count > best.count ? cur : best), items[0]);
  const minItem = items.reduce((low, cur) => (cur.count < low.count ? cur : low), items[0]);
  const axisMax = Math.max(axisStep * 4, Math.ceil(maxItem.count / axisStep) * axisStep);

  const adjustCount = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, count: Math.max(0, Math.min(40, it.count + delta)) } : it
      )
    );
  };

  const ticks: number[] = [];
  for (let v = 0; v <= axisMax; v += axisStep) {
    ticks.push(v);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 4 Interactive Lab modes"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
        >
          {[
            { id: 'bar-graph' as DataLabMode, label: '1. Live Bar Graph & Scale' },
            { id: 'tally' as DataLabMode, label: '2. Tally Frequency Table' },
            { id: 'pictograph' as DataLabMode, label: '3. Pictograph Scale Key' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === tab.id
                  ? 'bg-white text-navy-900 font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            onAskTutorWithContext(
              'Chapter 4 Data Handling Lab',
              `Student is exploring ${mode} with survey totals: ${items.map((i) => `${i.label}=${i.count}`).join(', ')} (Total=${totalCount}).`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Visual</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Visual Stage */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          {mode === 'bar-graph' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">Bar Graph Studio · Section 4.4</p>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Grade 6 Favourite Sport Survey
                  </h3>
                </div>
                <span className="font-mono tabular-nums text-xs font-semibold text-navy-900">
                  Scale: 1 grid unit = {axisStep} students
                </span>
              </div>

              <div className="blueprint-dots border border-slate-200 rounded-xl p-4 flex items-center justify-center min-h-[260px]">
                <svg
                  viewBox="0 0 420 225"
                  className="w-full max-w-[440px] h-auto"
                  role="img"
                  aria-label="Interactive Grade 6 Sports Survey bar graph"
                >
                  <line x1="48" y1="20" x2="48" y2="188" stroke="#0b2a86" strokeWidth="1.8" />
                  <line x1="48" y1="188" x2="400" y2="188" stroke="#0b2a86" strokeWidth="1.8" />

                  {ticks.map((val) => {
                    const y = 188 - (val / axisMax) * 160;
                    return (
                      <g key={val}>
                        <line x1="44" y1={y} x2="400" y2={y} stroke="rgba(11,42,134,0.12)" strokeDasharray="3 3" />
                        <text x="38" y={y + 4} textAnchor="end" className="fill-slate-500 font-mono text-[11px]">
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {items.map((it, idx) => {
                    const slotW = 330 / items.length;
                    const barW = 46;
                    const x = 62 + idx * slotW + (slotW - barW) / 2;
                    const h = (it.count / axisMax) * 160;
                    const y = 188 - h;
                    const isMax = it.id === maxItem.id;
                    return (
                      <g key={it.id}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx="5"
                          fill={isMax ? '#fbb90b' : '#0b2a86'}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 6}
                          textAnchor="middle"
                          className="fill-navy-900 font-mono text-[12px] font-bold"
                        >
                          {it.count}
                        </text>
                        <text
                          x={x + barW / 2}
                          y={208}
                          textAnchor="middle"
                          className="fill-slate-700 text-[11px] font-medium"
                        >
                          {it.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          )}

          {mode === 'tally' && (
            <>
              <div>
                <p className="text-xs font-medium text-slate-500">Tally Frequency Table · Section 4.2</p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Live 5-Stroke Tally Bundles
                </h3>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="py-3 px-4 font-semibold">Sport</th>
                      <th className="py-3 px-4 font-semibold">Tally Marks (Groups of 5)</th>
                      <th className="py-3 px-4 font-semibold text-right">Frequency</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {items.map((it) => (
                      <tr key={it.id}>
                        <td className="py-3 px-4 font-semibold text-navy-900">{it.label}</td>
                        <td className="py-3 px-4">
                          <TallyBundleSvg count={it.count} />
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-navy-900">
                          {it.count}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {mode === 'pictograph' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-slate-500">Pictograph Studio · Section 4.3</p>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Scaled Symbol Chart
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-navy-900 bg-gold-100 px-3 py-1 rounded-md">
                  Key: 1 full square = {pictoKey} students
                </span>
              </div>

              <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
                {items.map((it) => {
                  const full = Math.floor(it.count / pictoKey);
                  const rem = it.count % pictoKey;
                  const frac = rem / pictoKey;
                  return (
                    <div
                      key={it.id}
                      className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <span className="w-24 text-sm font-semibold text-navy-900">{it.label}</span>
                      <div className="flex-1 flex flex-wrap items-center gap-2">
                        {Array.from({ length: full }, (_, idx) => (
                          <span
                            key={idx}
                            aria-hidden="true"
                            className="w-6 h-6 rounded-md bg-navy-900 border border-navy-900 inline-block"
                          />
                        ))}
                        {rem > 0 && (
                          <span
                            title={`Partial symbol (${rem} of ${pictoKey})`}
                            className="w-6 h-6 rounded-md border border-navy-900 bg-slate-100 overflow-hidden inline-flex items-end"
                          >
                            <span
                              className="bg-gold-400 h-full block"
                              style={{ width: `${Math.round(frac * 100)}%` }}
                            />
                          </span>
                        )}
                      </div>
                      <span className="font-mono tabular-nums text-xs font-semibold text-slate-600">
                        {it.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Live Summary Bar */}
          <div className="bg-navy-900 text-white rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
            <span>Total Surveyed: {totalCount}</span>
            <span>Most Popular: {maxItem.label} ({maxItem.count})</span>
            <span className="text-gold-400">
              Spread: {maxItem.count - minItem.count} ({maxItem.label} − {minItem.label})
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-navy-700">Adjust Survey Frequencies</p>
              {items.map((it) => (
                <div
                  key={it.id}
                  className="flex items-center justify-between gap-2 border border-slate-200 rounded-xl px-3 py-2"
                >
                  <span className="text-xs font-semibold text-navy-900">{it.label}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={`Decrease ${it.label}`}
                      onClick={() => adjustCount(it.id, -2)}
                      className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center font-mono tabular-nums text-sm font-bold text-navy-900">
                      {it.count}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${it.label}`}
                      onClick={() => adjustCount(it.id, 2)}
                      className="p-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {mode === 'bar-graph' && (
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-navy-700">Vertical Axis Scale</p>
                <div className="grid grid-cols-3 gap-2">
                  {[2, 5, 10].map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setAxisStep(step)}
                      className={`py-2 text-xs font-mono rounded-lg border cursor-pointer ${
                        axisStep === step
                          ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                      }`}
                    >
                      Step {step}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'pictograph' && (
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-navy-700">Pictograph Scale Key</p>
                <div className="grid grid-cols-3 gap-2">
                  {[2, 4, 6].map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setPictoKey(k)}
                      className={`py-2 text-xs font-mono rounded-lg border cursor-pointer ${
                        pictoKey === k
                          ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                      }`}
                    >
                      1 = {k}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setItems(INITIAL_SURVEY);
              setAxisStep(5);
              setPictoKey(4);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Survey Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
