import { useEffect, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

type Ch10Mode = 'elevator-sim' | 'token-pairs' | 'number-line-ops';

interface Chapter10IntegersLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const FLOORS = [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5];

function fmtSigned(n: number): string {
  if (n > 0) return `+${n}`;
  return String(n);
}

export function Chapter10IntegersLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter10IntegersLabProps) {
  const [mode, setMode] = useState<Ch10Mode>('elevator-sim');

  // Mode 1: Elevator
  const [floor, setFloor] = useState<number>(2);
  const [lastMove, setLastMove] = useState<string>('Started at Floor +2');

  // Mode 2: Zero-Pair Tokens
  const [posTokens, setPosTokens] = useState<number>(5);
  const [negTokens, setNegTokens] = useState<number>(8);

  // Mode 3: Integer Number Line Jump
  const [startInt, setStartInt] = useState<number>(-3);
  const [jumpInt, setJumpInt] = useState<number>(7);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const moveElevator = (delta: number) => {
    setFloor((prev) => {
      const next = Math.max(-5, Math.min(5, prev + delta));
      setLastMove(`(${fmtSigned(prev)}) + (${fmtSigned(delta)}) = ${fmtSigned(next)}`);
      return next;
    });
  };

  const zeroPairs = Math.min(posTokens, negTokens);
  const tokenNet = posTokens - negTokens;
  const endInt = Math.max(-10, Math.min(10, startInt + jumpInt));

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 10 Interactive Lab modes"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
        >
          {[
            { id: 'elevator-sim' as Ch10Mode, label: '1. Elevator Floor Model' },
            { id: 'token-pairs' as Ch10Mode, label: '2. Zero-Pair Tokens' },
            { id: 'number-line-ops' as Ch10Mode, label: '3. Integer Number Line' },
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
              'Chapter 10 Interactive Integers Lab',
              mode === 'elevator-sim'
                ? `Moving elevator across zero: ${lastMove}.`
                : mode === 'token-pairs'
                  ? `Using ${posTokens} positive (+1) tokens and ${negTokens} negative (-1) tokens (net value ${fmtSigned(tokenNet)}).`
                  : `Jumping on the integer number line: (${fmtSigned(startInt)}) + (${fmtSigned(jumpInt)}) = ${fmtSigned(endInt)}.`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Lab</span>
        </button>
      </div>

      {/* Mode 1: Elevator Floor Simulator */}
      {mode === 'elevator-sim' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 blueprint-surface">
            <div className="max-w-xs mx-auto space-y-1">
              {FLOORS.map((f) => {
                const isCurrent = f === floor;
                const isGround = f === 0;
                return (
                  <div
                    key={f}
                    className={`px-3.5 py-2 rounded-lg border flex items-center justify-between text-xs font-mono transition-colors ${
                      isCurrent
                        ? 'bg-navy-900 border-gold-400 text-white font-bold shadow-xs'
                        : isGround
                          ? 'bg-gold-50 border-gold-500/45 text-navy-900 font-semibold'
                          : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    <span>
                      {isGround
                        ? 'Ground Floor (0)'
                        : f > 0
                          ? `Floor ${fmtSigned(f)}`
                          : `Basement ${f}`}
                    </span>
                    {isCurrent && (
                      <span className="text-gold-400 font-sans font-semibold">Lift Here</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-navy-700">Lift Control Panel</p>
              <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                Current Position: Floor {fmtSigned(floor)}
              </h3>
              <p className="mt-1 font-mono text-xs text-slate-600">{lastMove}</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[1, 2, 3].map((step) => (
                <button
                  key={`up-${step}`}
                  type="button"
                  onClick={() => moveElevator(step)}
                  className="px-3 py-2.5 text-sm font-mono font-bold text-white bg-navy-900 hover:bg-navy-800 rounded-lg cursor-pointer"
                >
                  +{step} Up
                </button>
              ))}
              {[-1, -2, -3].map((step) => (
                <button
                  key={`dn-${step}`}
                  type="button"
                  onClick={() => moveElevator(step)}
                  className="px-3 py-2.5 text-sm font-mono font-bold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg cursor-pointer"
                >
                  {step} Down
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setFloor(0);
                setLastMove('Reset to Ground Floor 0');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Return to Ground Floor (0)</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Zero-Pair Token Cancellation */}
      {mode === 'token-pairs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-navy-900">
                Positive Tokens (+1): <span className="font-mono">{posTokens}</span>
              </p>
              <div className="flex flex-wrap gap-2 min-h-[38px]">
                {Array.from({ length: posTokens }, (_, i) => (
                  <span
                    key={`p-${i}`}
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center font-mono text-xs font-bold border-2 ${
                      i < zeroPairs
                        ? 'bg-navy-900/20 border-dashed border-navy-900/40 text-navy-900/60'
                        : 'bg-navy-900 border-navy-900 text-white'
                    }`}
                  >
                    +1
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-navy-900">
                Negative Tokens (−1): <span className="font-mono">{negTokens}</span>
              </p>
              <div className="flex flex-wrap gap-2 min-h-[38px]">
                {Array.from({ length: negTokens }, (_, i) => (
                  <span
                    key={`n-${i}`}
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center font-mono text-xs font-bold border-2 ${
                      i < zeroPairs
                        ? 'bg-gold-400/25 border-dashed border-gold-600/50 text-navy-900/60'
                        : 'bg-gold-400 border-navy-900 text-navy-900'
                    }`}
                  >
                    −1
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-navy-900">{zeroPairs} Zero Pair(s)</span>{' '}
                (dashed) cancel to 0
              </p>
              <p className="font-mono text-base font-bold text-navy-900">
                Net Value = {fmtSigned(tokenNet)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPosTokens((p) => Math.min(12, p + 1))}
                className="px-3 py-2.5 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg cursor-pointer"
              >
                Add (+1) Token
              </button>
              <button
                type="button"
                onClick={() => setNegTokens((n) => Math.min(12, n + 1))}
                className="px-3 py-2.5 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg cursor-pointer"
              >
                Add (−1) Token
              </button>
            </div>

            <button
              type="button"
              disabled={zeroPairs === 0}
              onClick={() => {
                setPosTokens((p) => p - zeroPairs);
                setNegTokens((n) => n - zeroPairs);
              }}
              className="w-full px-4 py-2.5 text-xs font-semibold text-emerald-900 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
            >
              Cancel {zeroPairs} Zero Pair{zeroPairs === 1 ? '' : 's'}
            </button>

            <button
              type="button"
              onClick={() => {
                setPosTokens(5);
                setNegTokens(8);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Tokens</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode 3: Integer Number Line Jump Explorer */}
      {mode === 'number-line-ops' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="text-xs font-semibold text-navy-900">
              Start Integer:{' '}
              <span className="font-mono text-gold-600">{fmtSigned(startInt)}</span>
              <input
                type="range"
                min={-8}
                max={8}
                value={startInt}
                onChange={(e) => setStartInt(Number(e.target.value))}
                className="w-full accent-navy-900 mt-2"
              />
            </label>
            <label className="text-xs font-semibold text-navy-900">
              Add Movement:{' '}
              <span className="font-mono text-gold-600">{fmtSigned(jumpInt)}</span>
              <input
                type="range"
                min={-8}
                max={8}
                value={jumpInt}
                onChange={(e) => setJumpInt(Number(e.target.value))}
                className="w-full accent-navy-900 mt-2"
              />
            </label>
          </div>

          <div className="blueprint-dots border border-slate-200 rounded-xl p-5 overflow-x-auto">
            <svg viewBox="0 0 640 110" className="w-full min-w-[500px] h-auto">
              <line x1="24" y1="68" x2="616" y2="68" stroke="#0b2a86" strokeWidth="2.5" />
              {(() => {
                const toX = (n: number) => 320 + n * 28;
                const x1 = toX(startInt);
                const x2 = toX(endInt);
                const midX = (x1 + x2) / 2;
                return (
                  <g>
                    {startInt !== endInt && (
                      <path
                        d={`M ${x1} 62 Q ${midX} 16 ${x2} 62`}
                        fill="none"
                        stroke="#fbb90b"
                        strokeWidth="3"
                      />
                    )}
                    {Array.from({ length: 21 }, (_, i) => {
                      const val = i - 10;
                      const x = toX(val);
                      const isZero = val === 0;
                      const isStart = val === startInt;
                      const isEnd = val === endInt;
                      return (
                        <g key={val}>
                          <line
                            x1={x}
                            y1={isZero ? 56 : 62}
                            x2={x}
                            y2={isZero ? 80 : 74}
                            stroke={isZero ? '#7a5600' : '#0b2a86'}
                            strokeWidth={isZero ? 2.5 : 1.5}
                          />
                          {isStart && <circle cx={x} cy="68" r="6" fill="#0b2a86" />}
                          {isEnd && (
                            <circle cx={x} cy="68" r="7.5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="2" />
                          )}
                          <text
                            x={x}
                            y="95"
                            textAnchor="middle"
                            className={`font-mono text-[10px] ${
                              isEnd || isZero ? 'fill-navy-900 font-bold' : 'fill-slate-500'
                            }`}
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="bg-navy-50 border border-navy-900/15 rounded-xl p-4 text-center font-mono text-sm font-bold text-navy-900">
            ({fmtSigned(startInt)}) + ({fmtSigned(jumpInt)}) = {fmtSigned(endInt)}
          </div>
        </div>
      )}
    </div>
  );
}
