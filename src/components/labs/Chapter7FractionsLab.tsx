import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { gcd, lcm } from '../../curriculum/mathVerifier';

type Ch7Mode = 'fraction-wall' | 'number-line' | 'brahmagupta-add';

interface Chapter7FractionsLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

export function Chapter7FractionsLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter7FractionsLabProps) {
  const [mode, setMode] = useState<Ch7Mode>('fraction-wall');

  // Mode 1: Equivalence & Comparison Strips
  const [numA, setNumA] = useState<number>(2);
  const [denA, setDenA] = useState<number>(3);
  const [numB, setNumB] = useState<number>(4);
  const [denB, setDenB] = useState<number>(6);

  // Mode 2: Number Line (improper & mixed)
  const [nlDen, setNlDen] = useState<number>(4);
  const [nlNum, setNlNum] = useState<number>(7);

  // Mode 3: Brahmagupta addition/subtraction
  const [op, setOp] = useState<'+' | '-'>('+');
  const [opA, setOpA] = useState<{ n: number; d: number }>({ n: 2, d: 3 });
  const [opB, setOpB] = useState<{ n: number; d: number }>({ n: 1, d: 4 });

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  // Mode 1 computations
  const valA = numA / denA;
  const valB = numB / denB;
  const relation =
    Math.abs(valA - valB) < 1e-9
      ? 'Equivalent (=)'
      : valA > valB
        ? `${numA}/${denA} is greater (>)`
        : `${numB}/${denB} is greater (<)`;
  const gA = gcd(numA, denA);
  const gB = gcd(numB, denB);

  // Mode 2 computations
  const maxNlNum = nlDen * 3;
  const safeNlNum = Math.min(nlNum, maxNlNum);
  const wholePart = Math.floor(safeNlNum / nlDen);
  const remPart = safeNlNum % nlDen;

  // Mode 3 Brahmagupta computations
  const commonDen = lcm(opA.d, opB.d);
  const eqNumA = opA.n * (commonDen / opA.d);
  const eqNumB = opB.n * (commonDen / opB.d);
  const rawResultNum = op === '+' ? eqNumA + eqNumB : Math.max(0, eqNumA - eqNumB);
  const resGcd = rawResultNum === 0 ? 1 : gcd(rawResultNum, commonDen);
  const simpNum = rawResultNum / resGcd;
  const simpDen = commonDen / resGcd;

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 7 Interactive Lab modes"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl"
        >
          {[
            { id: 'fraction-wall' as Ch7Mode, label: '1. Equivalence Strips' },
            { id: 'number-line' as Ch7Mode, label: '2. Mixed & Number Line' },
            { id: 'brahmagupta-add' as Ch7Mode, label: '3. Brahmagupta Studio' },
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
              'Chapter 7 Interactive Fractions Lab',
              mode === 'fraction-wall'
                ? `Comparing ${numA}/${denA} and ${numB}/${denB} on fraction strips (${relation}).`
                : mode === 'number-line'
                  ? `Locating ${safeNlNum}/${nlDen} on the number line (mixed form: ${wholePart} ${remPart}/${nlDen}).`
                  : `Solving ${opA.n}/${opA.d} ${op} ${opB.n}/${opB.d} using common denominator ${commonDen}.`
            )
          }
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Lab</span>
        </button>
      </div>

      {/* Mode 1: Equivalence & Comparison Fraction Strips */}
      {mode === 'fraction-wall' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 blueprint-surface space-y-6">
            {[
              { label: 'Fraction A', n: numA, d: denA, fill: '#0b2a86' },
              { label: 'Fraction B', n: numB, d: denB, fill: '#fbb90b' },
            ].map((bar) => (
              <div key={bar.label} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-semibold text-navy-900">
                  <span>
                    {bar.label}: {bar.n}/{bar.d}
                  </span>
                  <span className="text-slate-500">
                    Simplest: {bar.n / gcd(bar.n, bar.d)}/{bar.d / gcd(bar.n, bar.d)}
                  </span>
                </div>
                <svg viewBox="0 0 360 44" className="w-full h-auto" role="img" aria-label={`${bar.n} over ${bar.d}`}>
                  {Array.from({ length: bar.d }, (_, i) => {
                    const partW = 356 / bar.d;
                    return (
                      <rect
                        key={i}
                        x={2 + i * partW}
                        y={2}
                        width={partW}
                        height={40}
                        fill={i < bar.n ? bar.fill : '#FFFFFF'}
                        stroke="#0b2a86"
                        strokeWidth="1.8"
                      />
                    );
                  })}
                </svg>
              </div>
            ))}

            <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 text-center text-sm font-display font-bold text-navy-900">
              Comparison Result: <span className="text-gold-600">{relation}</span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-navy-900">Adjust Fraction A (Navy)</p>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs text-slate-600">
                  Numerator: <span className="font-mono font-bold text-navy-900">{numA}</span>
                  <input
                    type="range"
                    min={1}
                    max={denA}
                    value={numA}
                    onChange={(e) => setNumA(Number(e.target.value))}
                    className="w-full accent-navy-900 mt-1"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Denominator: <span className="font-mono font-bold text-navy-900">{denA}</span>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    value={denA}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setDenA(d);
                      if (numA > d) setNumA(d);
                    }}
                    className="w-full accent-navy-900 mt-1"
                  />
                </label>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <p className="text-xs font-semibold text-navy-900">Adjust Fraction B (Gold)</p>
              <div className="grid grid-cols-2 gap-3">
                <label className="text-xs text-slate-600">
                  Numerator: <span className="font-mono font-bold text-navy-900">{numB}</span>
                  <input
                    type="range"
                    min={1}
                    max={denB}
                    value={numB}
                    onChange={(e) => setNumB(Number(e.target.value))}
                    className="w-full accent-navy-900 mt-1"
                  />
                </label>
                <label className="text-xs text-slate-600">
                  Denominator: <span className="font-mono font-bold text-navy-900">{denB}</span>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    value={denB}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setDenB(d);
                      if (numB > d) setNumB(d);
                    }}
                    className="w-full accent-navy-900 mt-1"
                  />
                </label>
              </div>
            </div>

            <div className="bg-navy-50 border border-navy-900/15 rounded-xl p-4 text-xs text-navy-900 font-mono space-y-1">
              <p>
                Simplest A = {numA / gA}/{denA / gA}
              </p>
              <p>
                Simplest B = {numB / gB}/{denB / gB}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Number Line & Mixed/Improper Converter */}
      {mode === 'number-line' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="text-xs font-semibold text-navy-900">
              Equal parts per whole (Denominator):{' '}
              <span className="font-mono text-gold-600">{nlDen}</span>
              <input
                type="range"
                min={2}
                max={8}
                value={nlDen}
                onChange={(e) => {
                  const nextD = Number(e.target.value);
                  setNlDen(nextD);
                  setNlNum((prev) => Math.min(prev, nextD * 3));
                }}
                className="w-full accent-navy-900 mt-2"
              />
            </label>
            <label className="text-xs font-semibold text-navy-900">
              Steps from 0 (Numerator):{' '}
              <span className="font-mono text-gold-600">{safeNlNum}</span>
              <input
                type="range"
                min={1}
                max={maxNlNum}
                value={safeNlNum}
                onChange={(e) => setNlNum(Number(e.target.value))}
                className="w-full accent-navy-900 mt-2"
              />
            </label>
          </div>

          <div className="blueprint-dots border border-slate-200 rounded-xl p-5 overflow-x-auto">
            <svg viewBox="0 0 600 100" className="w-full min-w-[460px] h-auto">
              <line x1="30" y1="54" x2="570" y2="54" stroke="#0b2a86" strokeWidth="2.5" />
              {Array.from({ length: maxNlNum + 1 }, (_, step) => {
                const x = 30 + (step / maxNlNum) * 540;
                const isWhole = step % nlDen === 0;
                const isSelected = step === safeNlNum;
                return (
                  <g key={step}>
                    <line
                      x1={x}
                      y1={isWhole ? 40 : 47}
                      x2={x}
                      y2={isWhole ? 68 : 61}
                      stroke={isWhole ? '#0b2a86' : '#64748B'}
                      strokeWidth={isWhole ? 2.5 : 1.5}
                    />
                    {isWhole && (
                      <text
                        x={x}
                        y={86}
                        textAnchor="middle"
                        className="fill-navy-900 font-mono text-[13px] font-bold"
                      >
                        {step / nlDen}
                      </text>
                    )}
                    {isSelected && (
                      <g>
                        <circle cx={x} cy={54} r="7" fill="#fbb90b" stroke="#0b2a86" strokeWidth="2.5" />
                        <text
                          x={x}
                          y={26}
                          textAnchor="middle"
                          className="fill-navy-900 font-mono text-[13px] font-bold"
                        >
                          {safeNlNum}/{nlDen}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Fraction Form</p>
              <p className="mt-1 font-mono text-xl font-bold text-navy-900">
                {safeNlNum}/{nlDen}
              </p>
            </div>
            <div className="bg-gold-50 border border-gold-500/35 rounded-xl p-4">
              <p className="text-xs text-slate-600">Mixed Form</p>
              <p className="mt-1 font-mono text-xl font-bold text-navy-900">
                {wholePart === 0
                  ? `${remPart}/${nlDen}`
                  : remPart === 0
                    ? `${wholePart} (Whole)`
                    : `${wholePart} ${remPart}/${nlDen}`}
              </p>
            </div>
            <div className="bg-navy-50 border border-navy-900/15 rounded-xl p-4">
              <p className="text-xs text-slate-600">Classification</p>
              <p className="mt-1 font-display text-base font-bold text-navy-900">
                {safeNlNum < nlDen
                  ? 'Proper Fraction (< 1)'
                  : safeNlNum % nlDen === 0
                    ? 'Whole Number'
                    : 'Improper Fraction (> 1)'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Brahmagupta Addition & Subtraction Studio */}
      {mode === 'brahmagupta-add' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-sm font-mono">
              <select
                aria-label="First fraction"
                value={`${opA.n}/${opA.d}`}
                onChange={(e) => {
                  const [n, d] = e.target.value.split('/').map(Number);
                  setOpA({ n, d });
                }}
                className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-navy-900 font-bold"
              >
                {['1/2', '2/3', '3/4', '5/6', '4/5'].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['+', '-'] as const).map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setOp(sym)}
                    className={`px-3 py-1 rounded-md font-bold cursor-pointer ${
                      op === sym ? 'bg-navy-900 text-white' : 'text-slate-700'
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>

              <select
                aria-label="Second fraction"
                value={`${opB.n}/${opB.d}`}
                onChange={(e) => {
                  const [n, d] = e.target.value.split('/').map(Number);
                  setOpB({ n, d });
                }}
                className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-navy-900 font-bold"
              >
                {['1/4', '1/3', '1/5', '1/6', '2/5'].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <ol className="space-y-3 text-sm text-slate-700">
            <li className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="font-mono font-bold text-navy-900 mr-2">Step 1:</span>
              Find a common fractional unit for denominators {opA.d} and {opB.d}:{' '}
              <span className="font-mono font-bold text-navy-900">
                LCM({opA.d}, {opB.d}) = {commonDen}
              </span>
              .
            </li>
            <li className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="font-mono font-bold text-navy-900 mr-2">Step 2:</span>
              Convert both fractions into equivalent {commonDen}ths:{' '}
              <span className="font-mono font-bold text-navy-900">
                {opA.n}/{opA.d} = {eqNumA}/{commonDen}
              </span>{' '}
              and{' '}
              <span className="font-mono font-bold text-navy-900">
                {opB.n}/{opB.d} = {eqNumB}/{commonDen}
              </span>
              .
            </li>
            <li className="bg-gold-50 border border-gold-500/35 rounded-xl p-4 text-navy-900">
              <span className="font-mono font-bold mr-2">Step 3:</span>
              {op === '-' && eqNumA < eqNumB ? (
                <span>
                  Swap so the larger fraction comes first ({eqNumA}/{commonDen} &lt; {eqNumB}/
                  {commonDen}).
                </span>
              ) : (
                <span>
                  Combine numerators:{' '}
                  <span className="font-mono font-bold">
                    ({eqNumA} {op} {eqNumB}) / {commonDen} = {rawResultNum}/{commonDen}
                  </span>
                  {resGcd > 1 && (
                    <span className="font-mono font-bold text-emerald-700">
                      {' '}
                      = {simpNum}/{simpDen} (simplest form)
                    </span>
                  )}
                  .
                </span>
              )}
            </li>
          </ol>
        </div>
      )}
    </div>
  );
}
