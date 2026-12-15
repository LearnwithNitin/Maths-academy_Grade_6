import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

type AnglesLabMode = 'protractor' | 'clock' | 'estimate';

interface Chapter2AnglesLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

function classifyAngle(deg: number): { name: string; range: string } {
  if (deg === 0) return { name: 'Zero Angle', range: '0°' };
  if (deg < 90) return { name: 'Acute Angle', range: 'Between 0° and 90°' };
  if (deg === 90) return { name: 'Right Angle', range: 'Exactly 90° (¼ turn)' };
  if (deg < 180) return { name: 'Obtuse Angle', range: 'Between 90° and 180°' };
  if (deg === 180) return { name: 'Straight Angle', range: 'Exactly 180° (½ turn)' };
  if (deg < 360) return { name: 'Reflex Angle', range: 'Between 180° and 360°' };
  return { name: 'Complete Angle', range: 'Exactly 360° (1 full turn)' };
}

const PRESET_ANGLES = [30, 45, 60, 90, 120, 150, 180, 240, 315];
const ESTIMATE_TARGETS = [35, 65, 110, 145, 50, 125, 80, 160];

export function Chapter2AnglesLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter2AnglesLabProps) {
  const [mode, setMode] = useState<AnglesLabMode>('protractor');
  const [degrees, setDegrees] = useState<number>(60);
  const [clockHour, setClockHour] = useState<number>(4);

  // Estimate challenge state
  const [targetIndex, setTargetIndex] = useState<number>(0);
  const [guessInput, setGuessInput] = useState<string>('');
  const [guessResult, setGuessResult] = useState<{
    checked: boolean;
    diff: number;
    withinTolerance: boolean;
  } | null>(null);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const angleInfo = classifyAngle(degrees);
  const rad = (degrees * Math.PI) / 180;
  const cx = 190;
  const cy = 170;
  const rayLen = 115;
  const x2 = cx + rayLen * Math.cos(-rad);
  const y2 = cy + rayLen * Math.sin(-rad);
  const arcR = 46;
  const ax = cx + arcR * Math.cos(-rad);
  const ay = cy + arcR * Math.sin(-rad);

  // Clock angle math (exact hour on the hour)
  const rawClockAngle = (clockHour % 12) * 30;
  const smallerClockAngle = Math.min(rawClockAngle, 360 - rawClockAngle);
  const reflexClockAngle = 360 - smallerClockAngle;

  // Estimate target
  const targetDeg = ESTIMATE_TARGETS[targetIndex % ESTIMATE_TARGETS.length];
  const targetRad = (targetDeg * Math.PI) / 180;

  const handleCheckGuess = () => {
    const num = Number(guessInput.trim());
    if (!Number.isFinite(num) || num < 0 || num > 360) return;
    const diff = Math.abs(num - targetDeg);
    setGuessResult({ checked: true, diff, withinTolerance: diff <= 10 });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 2 Interactive Lab modes"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
        >
          {[
            { id: 'protractor' as AnglesLabMode, label: '1. Protractor & Angle Turn' },
            { id: 'clock' as AnglesLabMode, label: '2. Clock Hands Angles' },
            { id: 'estimate' as AnglesLabMode, label: '3. Estimate the Angle' },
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
          onClick={() => {
            const ctx =
              mode === 'protractor'
                ? `Student is exploring a ${degrees}° angle (${angleInfo.name}) on the interactive protractor.`
                : mode === 'clock'
                  ? `Student is inspecting clock hands at ${clockHour}:00 (smaller angle ${smallerClockAngle}°).`
                  : `Student is practising estimating angles without a protractor.`;
            onAskTutorWithContext('Chapter 2 Interactive Angles Lab', ctx);
          }}
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Visual</span>
        </button>
      </div>

      {/* MODE 1: PROTRACTOR & ANGLE TURN */}
      {mode === 'protractor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Interactive Protractor · Sections 2.2 – 2.5
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">{angleInfo.name}</h3>
              </div>
              <span className="font-mono tabular-nums text-2xl font-bold text-navy-900">
                {degrees}°
              </span>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-4 flex items-center justify-center min-h-[280px]">
              <svg
                viewBox="0 0 380 310"
                className="w-full max-w-[390px] h-auto"
                role="img"
                aria-label={`Interactive protractor showing an angle of ${degrees} degrees (${angleInfo.name})`}
              >
                {/* Protractor outer circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={118}
                  fill="rgba(255,255,255,0.85)"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
                {/* Tick marks every 15 degrees */}
                {Array.from({ length: 24 }, (_, idx) => {
                  const deg = idx * 15;
                  const rAngle = (-deg * Math.PI) / 180;
                  const isMajor = deg % 45 === 0;
                  const r1 = isMajor ? 104 : 110;
                  const r2 = 118;
                  return (
                    <g key={deg}>
                      <line
                        x1={cx + r1 * Math.cos(rAngle)}
                        y1={cy + r1 * Math.sin(rAngle)}
                        x2={cx + r2 * Math.cos(rAngle)}
                        y2={cy + r2 * Math.sin(rAngle)}
                        stroke={isMajor ? '#0b2a86' : '#94A3B8'}
                        strokeWidth={isMajor ? 1.8 : 1}
                      />
                      {deg % 90 === 0 && (
                        <text
                          x={cx + 132 * Math.cos(rAngle)}
                          y={cy + 132 * Math.sin(rAngle) + 4}
                          textAnchor="middle"
                          className="fill-slate-600 font-mono text-[11px] font-semibold"
                        >
                          {deg}°
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Shaded angle arc */}
                {degrees > 0 && degrees < 360 && (
                  <path
                    d={`M ${cx} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${degrees > 180 ? 1 : 0} 0 ${ax.toFixed(1)} ${ay.toFixed(1)} Z`}
                    fill="rgba(255, 184, 0, 0.28)"
                    stroke="#fbb90b"
                    strokeWidth="2.5"
                  />
                )}
                {degrees === 360 && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={arcR}
                    fill="rgba(255, 184, 0, 0.28)"
                    stroke="#fbb90b"
                    strokeWidth="2.5"
                  />
                )}

                {/* Right-angle square marker when exactly 90 */}
                {degrees === 90 && (
                  <rect
                    x={cx}
                    y={cy - 18}
                    width={18}
                    height={18}
                    fill="none"
                    stroke="#0b2a86"
                    strokeWidth="2"
                  />
                )}

                {/* Fixed horizontal baseline ray */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + rayLen}
                  y2={cy}
                  stroke="#0b2a86"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Rotated movable ray */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={x2}
                  y2={y2}
                  stroke="#15379a"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Vertex */}
                <circle cx={cx} cy={cy} r="5.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="2" />
              </svg>
            </div>

            <div className="bg-navy-900 text-white rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="text-slate-200">{angleInfo.range}</span>
              <span className="font-mono tabular-nums font-semibold text-gold-400">
                Matching outer turn: {360 - degrees}° (Sum = 360°)
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="angle-deg-slider" className="font-semibold text-navy-900">
                    Angle Measure (Degrees)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-navy-900">
                    {degrees}° / 360°
                  </span>
                </div>
                <input
                  id="angle-deg-slider"
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={degrees}
                  onChange={(e) => setDegrees(Number(e.target.value))}
                  className="w-full accent-navy-900 cursor-pointer"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-navy-700 mb-2">Quick Landmark Angles</p>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_ANGLES.map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => setDegrees(deg)}
                      className={`px-2.5 py-2 text-xs font-mono rounded-lg border transition-colors cursor-pointer ${
                        degrees === deg
                          ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-navy-900">Remember</p>
                <p>
                  Notice that changing the angle changes how wide the rays turn apart—the vertex
                  stays anchored, and a quarter turn is always <span className="font-mono font-semibold">90°</span>.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDegrees(90)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Right Angle (90°)</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: CLOCK HANDS ANGLES */}
      {mode === 'clock' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Real-World Turns · Section 2.2
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Clock Face at {clockHour}:00
                </h3>
              </div>
              <span className="font-mono tabular-nums text-2xl font-bold text-navy-900">
                {smallerClockAngle}°
              </span>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-4 flex items-center justify-center min-h-[280px]">
              <svg
                viewBox="0 0 280 280"
                className="w-full max-w-[270px] h-auto"
                role="img"
                aria-label={`Analog clock showing ${clockHour}:00 with an angle of ${smallerClockAngle} degrees`}
              >
                <circle cx="140" cy="140" r="112" fill="#FFFFFF" stroke="#0b2a86" strokeWidth="3" />
                {Array.from({ length: 12 }, (_, idx) => {
                  const num = idx + 1;
                  const a = ((num * 30 - 90) * Math.PI) / 180;
                  const tx = 140 + 92 * Math.cos(a);
                  const ty = 140 + 92 * Math.sin(a) + 4;
                  return (
                    <text
                      key={num}
                      x={tx}
                      y={ty}
                      textAnchor="middle"
                      className="fill-navy-900 font-mono text-[13px] font-bold"
                    >
                      {num}
                    </text>
                  );
                })}
                {/* Minute hand pointing to 12 */}
                <line x1="140" y1="140" x2="140" y2="54" stroke="#0b2a86" strokeWidth="4" strokeLinecap="round" />
                {/* Hour hand */}
                {(() => {
                  const ha = (((clockHour % 12) * 30 - 90) * Math.PI) / 180;
                  return (
                    <line
                      x1="140"
                      y1="140"
                      x2={140 + 64 * Math.cos(ha)}
                      y2={140 + 64 * Math.sin(ha)}
                      stroke="#fbb90b"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  );
                })()}
                <circle cx="140" cy="140" r="6" fill="#0b2a86" />
              </svg>
            </div>

            <div className="bg-navy-900 text-white rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-mono tabular-nums">
              <span>Smaller Angle: {smallerClockAngle}° ({classifyAngle(smallerClockAngle).name})</span>
              <span className="text-gold-400">Reflex Angle: {reflexClockAngle}°</span>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-navy-700 mb-2.5">Select Clock Time</p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((hr) => (
                  <button
                    key={hr}
                    type="button"
                    onClick={() => setClockHour(hr)}
                    className={`px-3 py-2 text-xs font-mono rounded-lg border transition-colors cursor-pointer ${
                      clockHour === hr
                        ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                    }`}
                  >
                    {hr}:00
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <p className="font-semibold text-navy-900">Why Each Hour Equals 30°</p>
              <p>
                A clock face divides a full <span className="font-mono font-semibold">360°</span> circle into 12 equal spaces.
                So <span className="font-mono font-semibold">360° ÷ 12 = 30°</span> per hour space!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: ESTIMATE THE ANGLE CHALLENGE */}
      {mode === 'estimate' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Benchmark Challenge · Section 2.3</p>
              <h3 className="font-display text-lg font-bold text-navy-900">
                Estimate This Angle Without a Protractor
              </h3>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-5 flex items-center justify-center min-h-[250px]">
              <svg viewBox="0 0 340 200" className="w-full max-w-[340px] h-auto">
                {/* Faint 90° benchmark dashed guide */}
                <line x1="170" y1="150" x2="170" y2="55" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                <text x="176" y="64" className="fill-slate-400 font-mono text-[10px]">
                  90° guide
                </text>
                <path
                  d={`M 210 150 A 40 40 0 0 0 ${(170 + 40 * Math.cos(-targetRad)).toFixed(1)} ${(150 + 40 * Math.sin(-targetRad)).toFixed(1)}`}
                  fill="none"
                  stroke="#fbb90b"
                  strokeWidth="3.5"
                />
                <line x1="170" y1="150" x2="275" y2="150" stroke="#0b2a86" strokeWidth="3.5" strokeLinecap="round" />
                <line
                  x1="170"
                  y1="150"
                  x2={170 + 105 * Math.cos(-targetRad)}
                  y2={150 + 105 * Math.sin(-targetRad)}
                  stroke="#15379a"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="170" cy="150" r="5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <label htmlFor="estimate-deg-input" className="block text-xs font-semibold text-navy-900">
                Your Estimate (in degrees)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="estimate-deg-input"
                  type="text"
                  inputMode="numeric"
                  value={guessInput}
                  onChange={(e) => setGuessInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheckGuess();
                  }}
                  placeholder="e.g. 60"
                  className="flex-1 px-3.5 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-navy-900"
                />
                <button
                  type="button"
                  onClick={handleCheckGuess}
                  className="px-4 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg cursor-pointer"
                >
                  Check
                </button>
              </div>

              {guessResult?.checked && (
                <div
                  className={`rounded-xl p-4 text-xs border space-y-1 ${
                    guessResult.withinTolerance
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Exact angle: {targetDeg}° ({classifyAngle(targetDeg).name})
                    </span>
                  </p>
                  <p>
                    {guessResult.withinTolerance
                      ? `Sharp estimation! You were within ${guessResult.diff}° of the exact measure.`
                      : `You were ${guessResult.diff}° away. Compare against the faint 90° vertical guide next time!`}
                  </p>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setTargetIndex((i) => i + 1);
                setGuessInput('');
                setGuessResult(null);
              }}
              className="w-full px-4 py-2.5 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer"
            >
              Try Next Angle
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
