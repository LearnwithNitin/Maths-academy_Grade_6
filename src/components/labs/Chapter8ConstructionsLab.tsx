import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

type Ch8Mode = 'circle-compass' | 'rect-builder' | 'equidistant-arcs';

interface Chapter8ConstructionsLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const RECT_STEPS = [
  'Step 1: Draw base line segment AB = 6 cm with a ruler.',
  'Step 2: Erect 90° perpendicular rays upward from endpoints A and B.',
  'Step 3: Set compass to 4 cm and swing arcs from A and B to mark points D and C.',
  'Step 4: Join D to C with a straightedge to enclose rectangle ABCD.',
  'Step 5: Draw diagonals AC and BD—notice both measure 7.21 cm and bisect at O!',
];

export function Chapter8ConstructionsLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter8ConstructionsLabProps) {
  const [mode, setMode] = useState<Ch8Mode>('circle-compass');
  const [radiusCm, setRadiusCm] = useState<number>(4.5);
  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [rectStep, setRectStep] = useState<number>(3);
  const [arcRadius, setArcRadius] = useState<number>(6);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  // Mode 3: Points A and B are 8 cm apart (200px apart at 25px/cm)
  const distAB = 8;
  const halfDist = distAB / 2;
  const arcsIntersectTwo = arcRadius > halfDist;
  const arcsTouchOne = arcRadius === halfDist;
  const pxScale = 24;
  const ax = 190 - (halfDist * pxScale);
  const bx = 190 + (halfDist * pxScale);
  const cy = 125;
  const rPx = arcRadius * pxScale;
  const dy = arcsIntersectTwo ? Math.sqrt(Math.max(0, rPx * rPx - (halfDist * pxScale) ** 2)) : 0;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 8 Interactive Lab modes"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
        >
          {[
            { id: 'circle-compass' as Ch8Mode, label: '1. Circle & 6-Petal Compass' },
            { id: 'rect-builder' as Ch8Mode, label: '2. Guided Rectangle Construction' },
            { id: 'equidistant-arcs' as Ch8Mode, label: '3. Equidistant Arc Finder' },
          ].map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white font-semibold'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() =>
            onAskTutorWithContext(
              'Chapter 8 Playing with Constructions Lab',
              mode === 'circle-compass'
                ? `Exploring a circle of radius ${radiusCm} cm (diameter ${2 * radiusCm} cm).`
                : mode === 'rect-builder'
                  ? `Reviewing Step ${rectStep} of constructing a 6 cm × 4 cm rectangle.`
                  : `Testing compass radius ${arcRadius} cm from points A and B that are ${distAB} cm apart.`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Lab</span>
        </button>
      </div>

      {/* Mode 1: Circle & 6-Petal Compass */}
      {mode === 'circle-compass' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[290px]">
            <svg viewBox="0 0 360 260" className="w-full max-w-[360px] h-auto">
              {(() => {
                const cx = 180;
                const y = 130;
                const r = radiusCm * 18;
                return (
                  <g>
                    <circle cx={cx} cy={y} r={r} fill="rgba(11,42,134,0.05)" stroke="#0b2a86" strokeWidth="2.5" />
                    {showPetals &&
                      Array.from({ length: 6 }, (_, i) => {
                        const a = (i * Math.PI) / 3;
                        const px = cx + r * Math.cos(a);
                        const py = y + r * Math.sin(a);
                        return (
                          <circle
                            key={i}
                            cx={px}
                            cy={py}
                            r={r}
                            fill="none"
                            stroke="#fbb90b"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        );
                      })}
                    <line x1={cx - r} y1={y} x2={cx + r} y2={y} stroke="#7a5600" strokeWidth="2" strokeDasharray="5 3" />
                    <line x1={cx} y1={y} x2={cx + r} y2={y} stroke="#0b2a86" strokeWidth="3" />
                    <circle cx={cx} cy={y} r="4.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="2" />
                    <text x={cx + r / 2} y={y - 10} textAnchor="middle" className="fill-navy-900 font-mono text-[12px] font-bold">
                      r = {radiusCm} cm
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-semibold text-navy-900 mb-1.5">
                <label htmlFor="comp-r-slider">Compass Radius (r)</label>
                <span className="font-mono tabular-nums">{radiusCm} cm</span>
              </div>
              <input
                id="comp-r-slider"
                type="range"
                min={2}
                max={6}
                step={0.5}
                value={radiusCm}
                onChange={(e) => setRadiusCm(Number(e.target.value))}
                className="w-full accent-navy-900"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowPetals((p) => !p)}
              className="w-full px-4 py-2.5 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer"
            >
              {showPetals ? 'Hide 6-Petal Rosette Arcs' : 'Step Compass Around Circle (6 Petals)'}
            </button>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-mono text-navy-900 space-y-1.5">
              <p>Radius (r) = {radiusCm} cm</p>
              <p>Diameter (2r) = {(radiusCm * 2).toFixed(1)} cm</p>
              <p className="text-slate-600 font-sans pt-1">
                Every point on the navy boundary stays at the exact distance {radiusCm} cm from centre O.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Guided Rectangle Construction */}
      {mode === 'rect-builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[290px]">
            <svg viewBox="0 0 360 240" className="w-full max-w-[360px] h-auto">
              {/* Step 1: Base AB */}
              <line x1="80" y1="190" x2="280" y2="190" stroke="#0b2a86" strokeWidth="3" />
              <circle cx="80" cy="190" r="4" fill="#0b2a86" />
              <circle cx="280" cy="190" r="4" fill="#0b2a86" />
              <text x="72" y="208" className="fill-navy-900 font-mono text-[12px] font-bold">A</text>
              <text x="278" y="208" className="fill-navy-900 font-mono text-[12px] font-bold">B</text>
              <text x="180" y="210" textAnchor="middle" className="fill-slate-600 font-mono text-[11px]">6 cm</text>

              {/* Step 2: 90 deg rays */}
              {rectStep >= 2 && (
                <g>
                  <line x1="80" y1="190" x2="80" y2="40" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
                  <line x1="280" y1="190" x2="280" y2="40" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
                  <rect x="80" y="176" width="14" height="14" fill="none" stroke="#0b2a86" strokeWidth="1.5" />
                  <rect x="266" y="176" width="14" height="14" fill="none" stroke="#0b2a86" strokeWidth="1.5" />
                </g>
              )}

              {/* Step 3: Compass arcs of 4 cm */}
              {rectStep >= 3 && (
                <g>
                  <path d="M 60 76 A 114 114 0 0 1 100 76" fill="none" stroke="#fbb90b" strokeWidth="2.5" />
                  <path d="M 260 76 A 114 114 0 0 1 300 76" fill="none" stroke="#fbb90b" strokeWidth="2.5" />
                  <line x1="80" y1="190" x2="80" y2="76" stroke="#0b2a86" strokeWidth="3" />
                  <line x1="280" y1="190" x2="280" y2="76" stroke="#0b2a86" strokeWidth="3" />
                  <circle cx="80" cy="76" r="4" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
                  <circle cx="280" cy="76" r="4" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
                  <text x="64" y="72" className="fill-navy-900 font-mono text-[12px] font-bold">D</text>
                  <text x="286" y="72" className="fill-navy-900 font-mono text-[12px] font-bold">C</text>
                </g>
              )}

              {/* Step 4: Top edge DC */}
              {rectStep >= 4 && (
                <line x1="80" y1="76" x2="280" y2="76" stroke="#0b2a86" strokeWidth="3" />
              )}

              {/* Step 5: Diagonals */}
              {rectStep >= 5 && (
                <g>
                  <line x1="80" y1="190" x2="280" y2="76" stroke="#fbb90b" strokeWidth="2" strokeDasharray="5 3" />
                  <line x1="280" y1="190" x2="80" y2="76" stroke="#fbb90b" strokeWidth="2" strokeDasharray="5 3" />
                  <circle cx="180" cy="133" r="4.5" fill="#0b2a86" />
                  <text x="180" y="122" textAnchor="middle" className="fill-navy-900 font-mono text-[11px] font-bold">O (Midpoint)</text>
                </g>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <p className="text-xs font-semibold text-navy-700">Construction Stage ({rectStep} of 5)</p>
            <div className="space-y-2">
              {RECT_STEPS.map((text, idx) => {
                const sNum = idx + 1;
                const active = sNum === rectStep;
                return (
                  <button
                    key={sNum}
                    type="button"
                    onClick={() => setRectStep(sNum)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs leading-relaxed transition-colors cursor-pointer ${
                      active
                        ? 'bg-navy-50 border-navy-900 text-navy-900 font-semibold'
                        : sNum < rectStep
                          ? 'bg-emerald-50/50 border-emerald-200 text-slate-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
                    }`}
                  >
                    {text}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Equidistant Arc Finder */}
      {mode === 'equidistant-arcs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface flex items-center justify-center min-h-[290px]">
            <svg viewBox="0 0 380 250" className="w-full max-w-[380px] h-auto">
              <line x1={ax} y1={cy} x2={bx} y2={cy} stroke="#0b2a86" strokeWidth="2.5" />
              <circle cx={ax} cy={cy} r={rPx} fill="none" stroke="#15379a" strokeWidth="1.8" strokeDasharray="5 4" />
              <circle cx={bx} cy={cy} r={rPx} fill="none" stroke="#fbb90b" strokeWidth="1.8" strokeDasharray="5 4" />
              <circle cx={ax} cy={cy} r="5" fill="#0b2a86" />
              <circle cx={bx} cy={cy} r="5" fill="#0b2a86" />
              <text x={ax} y={cy + 20} textAnchor="middle" className="fill-navy-900 font-mono text-[12px] font-bold">A</text>
              <text x={bx} y={cy + 20} textAnchor="middle" className="fill-navy-900 font-mono text-[12px] font-bold">B</text>

              {arcsIntersectTwo && (
                <g>
                  <line x1={190} y1={cy - dy} x2={190} y2={cy + dy} stroke="#1b7f47" strokeWidth="2" strokeDasharray="4 3" />
                  <circle cx={190} cy={cy - dy} r="5.5" fill="#1b7f47" stroke="#0b2a86" strokeWidth="1.5" />
                  <circle cx={190} cy={cy + dy} r="5.5" fill="#1b7f47" stroke="#0b2a86" strokeWidth="1.5" />
                  <text x={202} y={cy - dy + 4} className="fill-emerald-800 font-mono text-[11px] font-bold">P (PA=PB)</text>
                  <text x={202} y={cy + dy + 4} className="fill-emerald-800 font-mono text-[11px] font-bold">Q (QA=QB)</text>
                </g>
              )}
              {arcsTouchOne && (
                <circle cx={190} cy={cy} r="5.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <p className="text-xs text-slate-500">Fixed distance AB = {distAB} cm (Half = {halfDist} cm)</p>
              <div className="flex justify-between text-xs font-semibold text-navy-900 mt-3 mb-1.5">
                <label htmlFor="arc-r-slider">Equal Compass Radius (r)</label>
                <span className="font-mono tabular-nums">{arcRadius} cm</span>
              </div>
              <input
                id="arc-r-slider"
                type="range"
                min={2}
                max={7}
                step={0.5}
                value={arcRadius}
                onChange={(e) => setArcRadius(Number(e.target.value))}
                className="w-full accent-navy-900"
              />
            </div>

            <div
              className={`rounded-xl border p-4 text-xs leading-relaxed ${
                arcsIntersectTwo
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : arcsTouchOne
                    ? 'bg-gold-50 border-gold-500/35 text-navy-900'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              {arcsIntersectTwo
                ? `Success! Since ${arcRadius} cm > ${halfDist} cm, the two arcs cross at points P and Q, both at exact distance ${arcRadius} cm from A and B.`
                : arcsTouchOne
                  ? `Radius = ${halfDist} cm equals exactly half of AB, so the circles only kiss at the midpoint.`
                  : `Too short! Since ${arcRadius} cm < ${halfDist} cm, the two arcs leave a gap and never meet.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
