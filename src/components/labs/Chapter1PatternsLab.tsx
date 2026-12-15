import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import {
  evenNumber,
  hexagonalCentered,
  matchstickSquares,
  oddNumber,
  powerOfTwo,
  square,
  sumFirstNOdd,
  triangular,
  virahanka,
} from '../../curriculum/mathVerifier';

export type LabMode = 'sequences' | 'proofs' | 'shapes';

type SequenceKind =
  | 'triangular'
  | 'square'
  | 'odd'
  | 'even'
  | 'hexagonal'
  | 'powers2'
  | 'virahanka';

type ProofKind = 'odd-squares' | 'triangle-squares';
type ShapeKind = 'polygons' | 'stacked-triangles' | 'matchstick-squares';

interface Chapter1PatternsLabProps {
  onModeExplored: (mode: LabMode) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const SEQUENCE_DEFS: Record<
  SequenceKind,
  {
    label: string;
    formula: string;
    ruleText: string;
    maxN: number;
    compute: (n: number) => number;
  }
> = {
  triangular: {
    label: 'Triangular',
    formula: 'Tₙ = n(n + 1) ÷ 2',
    ruleText: 'Add the next counting number each step (+2, +3, +4, …).',
    maxN: 8,
    compute: triangular,
  },
  square: {
    label: 'Square',
    formula: 'Sₙ = n × n = n²',
    ruleText: 'Arrange dots in an equal n × n square grid.',
    maxN: 7,
    compute: square,
  },
  odd: {
    label: 'Odd Numbers',
    formula: 'Oₙ = 2n − 1',
    ruleText: 'Start at 1 and add 2 each step (always 1 unpaired dot).',
    maxN: 8,
    compute: oddNumber,
  },
  even: {
    label: 'Even Numbers',
    formula: 'Eₙ = 2n',
    ruleText: 'Start at 2 and add 2 each step (forms neat 2-row rectangles).',
    maxN: 8,
    compute: evenNumber,
  },
  hexagonal: {
    label: 'Hexagonal',
    formula: 'Hₙ = 3n(n − 1) + 1',
    ruleText: 'Wrap concentric 6-sided rings around a single centre dot.',
    maxN: 5,
    compute: hexagonalCentered,
  },
  powers2: {
    label: 'Powers of 2',
    formula: 'Pₙ = 2ⁿ⁻¹',
    ruleText: 'Start at 1 and double every step (×2).',
    maxN: 7,
    compute: powerOfTwo,
  },
  virahanka: {
    label: 'Virahanka',
    formula: 'Vₙ = Vₙ₋₁ + Vₙ₋₂',
    ruleText: 'Each term after 1, 2 is the sum of the two previous terms.',
    maxN: 8,
    compute: virahanka,
  },
};

function renderPolygonPoints(sides: number, cx: number, cy: number, radius: number): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function getPolygonName(sides: number): string {
  const names: Record<number, string> = {
    3: 'Equilateral Triangle',
    4: 'Square',
    5: 'Regular Pentagon',
    6: 'Regular Hexagon',
    7: 'Regular Heptagon',
    8: 'Regular Octagon',
  };
  return names[sides] ?? `${sides}-gon`;
}

export function Chapter1PatternsLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter1PatternsLabProps) {
  const [labMode, setLabMode] = useState<LabMode>('sequences');

  // Mode 1: Sequence state
  const [seqKind, setSeqKind] = useState<SequenceKind>('triangular');
  const [seqN, setSeqN] = useState<number>(4);
  const [predictInput, setPredictInput] = useState<string>('');
  const [predictFeedback, setPredictFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Mode 2: Proof state
  const [proofKind, setProofKind] = useState<ProofKind>('odd-squares');
  const [proofN, setProofN] = useState<number>(4);

  // Mode 3: Shape state
  const [shapeKind, setShapeKind] = useState<ShapeKind>('matchstick-squares');
  const [shapeStage, setShapeStage] = useState<number>(3);

  useEffect(() => {
    onModeExplored(labMode);
  }, [labMode, onModeExplored]);

  const seqDef = SEQUENCE_DEFS[seqKind];
  const clampedSeqN = Math.min(seqN, seqDef.maxN);
  const seqValues = useMemo(
    () => Array.from({ length: clampedSeqN }, (_, i) => seqDef.compute(i + 1)),
    [seqDef, clampedSeqN]
  );
  const currentSeqValue = seqDef.compute(clampedSeqN);
  const nextSeqValue = seqDef.compute(clampedSeqN + 1);

  const handleSelectSeq = (kind: SequenceKind) => {
    setSeqKind(kind);
    setSeqN((prev) => Math.min(prev, SEQUENCE_DEFS[kind].maxN));
    setPredictInput('');
    setPredictFeedback('idle');
  };

  const handleCheckPrediction = () => {
    const cleaned = predictInput.trim().replace(/,/g, '');
    if (!cleaned) return;
    const parsed = Number(cleaned);
    if (Number.isFinite(parsed) && parsed === nextSeqValue) {
      setPredictFeedback('correct');
    } else {
      setPredictFeedback('wrong');
    }
  };

  // Compute SVG dots for Mode 1
  const sequenceDots = useMemo(() => {
    const dots: Array<{ x: number; y: number; highlight?: boolean }> = [];
    const cx = 220;
    const cy = 145;

    if (seqKind === 'triangular') {
      const gap = clampedSeqN >= 7 ? 24 : 30;
      const totalH = (clampedSeqN - 1) * (gap * 0.86);
      const startY = cy - totalH / 2;
      for (let row = 0; row < clampedSeqN; row++) {
        const count = row + 1;
        const rowW = (count - 1) * gap;
        const startX = cx - rowW / 2;
        for (let col = 0; col < count; col++) {
          dots.push({
            x: startX + col * gap,
            y: startY + row * (gap * 0.86),
            highlight: row === clampedSeqN - 1,
          });
        }
      }
    } else if (seqKind === 'square') {
      const gap = clampedSeqN >= 6 ? 28 : 34;
      const side = (clampedSeqN - 1) * gap;
      const startX = cx - side / 2;
      const startY = cy - side / 2;
      for (let r = 0; r < clampedSeqN; r++) {
        for (let c = 0; c < clampedSeqN; c++) {
          dots.push({
            x: startX + c * gap,
            y: startY + r * gap,
            highlight: r === clampedSeqN - 1 || c === clampedSeqN - 1,
          });
        }
      }
    } else if (seqKind === 'odd' || seqKind === 'even') {
      const total = seqKind === 'odd' ? oddNumber(clampedSeqN) : evenNumber(clampedSeqN);
      const cols = Math.ceil(total / 2);
      const gap = cols > 6 ? 34 : 42;
      const startX = cx - ((cols - 1) * gap) / 2;
      for (let i = 0; i < total; i++) {
        const col = Math.floor(i / 2);
        const row = i % 2;
        dots.push({
          x: startX + col * gap,
          y: cy - 22 + row * 44,
          highlight: seqKind === 'odd' && i === total - 1,
        });
      }
    } else if (seqKind === 'hexagonal') {
      const rStep = clampedSeqN >= 5 ? 22 : 28;
      dots.push({ x: cx, y: cy, highlight: clampedSeqN === 1 });
      for (let ring = 1; ring < clampedSeqN; ring++) {
        const isOuter = ring === clampedSeqN - 1;
        for (let side = 0; side < 6; side++) {
          const a1 = (Math.PI / 3) * side;
          const a2 = (Math.PI / 3) * ((side + 1) % 6);
          const x1 = cx + ring * rStep * Math.cos(a1);
          const y1 = cy + ring * rStep * Math.sin(a1);
          const x2 = cx + ring * rStep * Math.cos(a2);
          const y2 = cy + ring * rStep * Math.sin(a2);
          for (let step = 0; step < ring; step++) {
            const t = step / ring;
            dots.push({
              x: x1 + (x2 - x1) * t,
              y: y1 + (y2 - y1) * t,
              highlight: isOuter,
            });
          }
        }
      }
    }
    return dots;
  }, [seqKind, clampedSeqN]);

  // Mode 3 Shape table rows
  const shapeRows = useMemo(() => {
    return Array.from({ length: shapeStage }, (_, idx) => {
      const stage = idx + 1;
      if (shapeKind === 'polygons') {
        return { stage, value: stage + 2, detail: getPolygonName(stage + 2) };
      }
      if (shapeKind === 'stacked-triangles') {
        return { stage, value: square(stage), detail: `${stage}² small triangles` };
      }
      return { stage, value: matchstickSquares(stage), detail: `3(${stage}) + 1 straws` };
    });
  }, [shapeKind, shapeStage]);

  return (
    <div className="space-y-6">
      {/* Lab Mode Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Interactive Maths Lab modes"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
        >
          {[
            { id: 'sequences' as LabMode, label: '1. Dot & Number Sequences' },
            { id: 'proofs' as LabMode, label: '2. Sequence Relations Proof' },
            { id: 'shapes' as LabMode, label: '3. Growing Shapes → Numbers' },
          ].map((tab) => {
            const active = labMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setLabMode(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-navy-900 font-semibold shadow-xs'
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
          onClick={() => {
            const context =
              labMode === 'sequences'
                ? `Student is exploring ${seqDef.label} sequence at term n = ${clampedSeqN} (value ${currentSeqValue}).`
                : labMode === 'proofs'
                  ? `Student is exploring the visual proof "${proofKind === 'odd-squares' ? 'Sum of odd numbers = squares' : 'Two consecutive triangular numbers = square'}" at n = ${proofN}.`
                  : `Student is exploring growing shape sequence "${shapeKind}" at stage n = ${shapeStage}.`;
            onAskTutorWithContext('Chapter 1 Interactive Maths Lab', context);
          }}
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Visual</span>
        </button>
      </div>

      {/* MODE 1: DOT & NUMBER SEQUENCE VISUALISER */}
      {labMode === 'sequences' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Stage (Left 65%) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Visual Stage · Section 1.2 & 1.3
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {seqDef.label} Sequence — Term {clampedSeqN}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Current Total</p>
                <p className="font-mono tabular-nums text-2xl font-bold text-navy-900">
                  {currentSeqValue}
                </p>
              </div>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-4 flex items-center justify-center min-h-[280px]">
              {seqKind === 'powers2' || seqKind === 'virahanka' ? (
                <svg
                  viewBox="0 0 440 270"
                  className="w-full max-w-[460px] h-auto"
                  role="img"
                  aria-label={`${seqDef.label} bar growth chart up to term ${clampedSeqN}`}
                >
                  {seqValues.map((val, idx) => {
                    const maxVal = Math.max(...seqValues, 1);
                    const barW = Math.min(42, 340 / seqValues.length - 10);
                    const totalW = seqValues.length * (barW + 12) - 12;
                    const startX = (440 - totalW) / 2;
                    const x = startX + idx * (barW + 12);
                    const barH = Math.max(18, (val / maxVal) * 180);
                    const y = 225 - barH;
                    const isLast = idx === seqValues.length - 1;
                    return (
                      <g key={idx}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={barH}
                          rx="6"
                          fill={isLast ? '#fbb90b' : '#0b2a86'}
                        />
                        <text
                          x={x + barW / 2}
                          y={y - 8}
                          textAnchor="middle"
                          className="fill-navy-900 font-mono text-[12px] font-semibold"
                        >
                          {val}
                        </text>
                        <text
                          x={x + barW / 2}
                          y={246}
                          textAnchor="middle"
                          className="fill-slate-500 font-mono text-[11px]"
                        >
                          n={idx + 1}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              ) : (
                <svg
                  viewBox="0 0 440 290"
                  className="w-full max-w-[460px] h-auto"
                  role="img"
                  aria-label={`${seqDef.label} dot lattice showing ${currentSeqValue} dots`}
                >
                  {sequenceDots.map((dot, idx) => (
                    <circle
                      key={idx}
                      cx={dot.x}
                      cy={dot.y}
                      r={clampedSeqN >= 7 ? 7 : 9}
                      fill={dot.highlight ? '#fbb90b' : '#0b2a86'}
                      stroke={dot.highlight ? '#0b2a86' : 'none'}
                      strokeWidth={dot.highlight ? 1.5 : 0}
                    />
                  ))}
                </svg>
              )}
            </div>

            {/* Live Sequence Strip */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Sequence up to Term {clampedSeqN}</span>
                <span>Golden highlight marks the newly added layer</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums text-sm">
                {seqValues.map((v, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-1 rounded-md border ${
                      i === seqValues.length - 1
                        ? 'bg-gold-100 border-gold-500 text-navy-900 font-semibold'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {v}
                  </span>
                ))}
                <span className="text-slate-400">…</span>
              </div>
            </div>
          </div>

          {/* Control & Concept Deck (Right 35%) */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-navy-700 mb-2.5">
                  Choose Number Family
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(SEQUENCE_DEFS) as SequenceKind[]).map((key) => {
                    const active = seqKind === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectSeq(key)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                        }`}
                      >
                        {SEQUENCE_DEFS[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Labeled Term Slider */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="seq-n-slider" className="font-semibold text-navy-900">
                    Term Number (n)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-navy-900">
                    n = {clampedSeqN} (max {seqDef.maxN})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Decrease term number"
                    onClick={() => {
                      setSeqN((n) => Math.max(1, n - 1));
                      setPredictFeedback('idle');
                      setPredictInput('');
                    }}
                    className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    id="seq-n-slider"
                    type="range"
                    min={1}
                    max={seqDef.maxN}
                    value={clampedSeqN}
                    onChange={(e) => {
                      setSeqN(Number(e.target.value));
                      setPredictFeedback('idle');
                      setPredictInput('');
                    }}
                    className="flex-1 accent-navy-900 cursor-pointer"
                  />
                  <button
                    type="button"
                    aria-label="Increase term number"
                    onClick={() => {
                      setSeqN((n) => Math.min(seqDef.maxN, n + 1));
                      setPredictFeedback('idle');
                      setPredictInput('');
                    }}
                    className="p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Mathematical Rule Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5">
                <p className="text-xs font-semibold text-navy-700">Pattern Rule</p>
                <p className="font-mono text-sm font-semibold text-navy-900">{seqDef.formula}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{seqDef.ruleText}</p>
              </div>
            </div>

            {/* Predict Next Term Mini-Check */}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <label htmlFor="predict-next-input" className="block text-xs font-semibold text-navy-900">
                Quick Test: Predict Term {clampedSeqN + 1}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="predict-next-input"
                  type="text"
                  inputMode="numeric"
                  value={predictInput}
                  onChange={(e) => {
                    setPredictInput(e.target.value);
                    setPredictFeedback('idle');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheckPrediction();
                  }}
                  placeholder={`Value for n = ${clampedSeqN + 1}`}
                  className="flex-1 px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-navy-900"
                />
                <button
                  type="button"
                  onClick={handleCheckPrediction}
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Check
                </button>
              </div>
              {predictFeedback === 'correct' && (
                <p className="text-xs font-medium text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Correct — Term {clampedSeqN + 1} is {nextSeqValue}!
                  </span>
                </p>
              )}
              {predictFeedback === 'wrong' && (
                <p className="text-xs font-medium text-amber-700">
                  Not quite yet. Check how the last two terms changed and try again.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SEQUENCE RELATIONS VISUAL PROOF */}
      {labMode === 'proofs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">Visual Proof · Section 1.4</p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {proofKind === 'odd-squares'
                    ? 'Why Consecutive Odd Numbers Always Form a Square'
                    : 'Why Two Consecutive Triangular Numbers Fuse into a Square'}
                </h3>
              </div>
              <span className="font-mono tabular-nums text-lg font-bold text-navy-900">
                {proofN} × {proofN} = {square(proofN)}
              </span>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-5 flex items-center justify-center min-h-[290px]">
              <svg
                viewBox="0 0 340 300"
                className="w-full max-w-[340px] h-auto"
                role="img"
                aria-label={`Square grid proof of size ${proofN} by ${proofN}`}
              >
                {Array.from({ length: proofN }, (_, r) =>
                  Array.from({ length: proofN }, (_, c) => {
                    const gap = proofN >= 6 ? 38 : 46;
                    const side = (proofN - 1) * gap;
                    const x = 170 - side / 2 + c * gap;
                    const y = 150 - side / 2 + r * gap;

                    const isGold =
                      proofKind === 'odd-squares'
                        ? r === proofN - 1 || c === proofN - 1
                        : c > r;

                    return (
                      <g key={`${r}-${c}`}>
                        <circle
                          cx={x}
                          cy={y}
                          r={proofN >= 6 ? 12 : 15}
                          fill={isGold ? '#fbb90b' : '#0b2a86'}
                          stroke={isGold ? '#0b2a86' : 'none'}
                          strokeWidth={isGold ? 1.5 : 0}
                        />
                      </g>
                    );
                  })
                )}
              </svg>
            </div>

            {/* Live Equation Readout */}
            <div className="bg-navy-900 text-white rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs text-slate-300 font-medium">Verified Identity</span>
              <span className="font-mono tabular-nums text-sm sm:text-base font-semibold text-gold-400">
                {proofKind === 'odd-squares'
                  ? `${Array.from({ length: proofN }, (_, i) => oddNumber(i + 1)).join(' + ')} = ${sumFirstNOdd(proofN)} = ${proofN}²`
                  : `T${proofN - 1} (${triangular(proofN - 1)}) + T${proofN} (${triangular(proofN)}) = ${triangular(proofN - 1) + triangular(proofN)} = ${proofN}²`}
              </span>
            </div>
          </div>

          {/* Proof Controls */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-navy-700">Select Visual Identity</p>
                <button
                  type="button"
                  onClick={() => setProofKind('odd-squares')}
                  className={`w-full px-4 py-3 text-left text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    proofKind === 'odd-squares'
                      ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                  }`}
                >
                  Sum of Odd Numbers = Square (n²)
                </button>
                <button
                  type="button"
                  onClick={() => setProofKind('triangle-squares')}
                  className={`w-full px-4 py-3 text-left text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                    proofKind === 'triangle-squares'
                      ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                  }`}
                >
                  Tₙ₋₁ + Tₙ = Square (n²)
                </button>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="proof-n-slider" className="font-semibold text-navy-900">
                    Square Side Length (n)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-navy-900">
                    n = {proofN}
                  </span>
                </div>
                <input
                  id="proof-n-slider"
                  type="range"
                  min={2}
                  max={7}
                  value={proofN}
                  onChange={(e) => setProofN(Number(e.target.value))}
                  className="w-full accent-navy-900 cursor-pointer"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-navy-900">What the Colours Prove</p>
                {proofKind === 'odd-squares' ? (
                  <p>
                    The navy core is the previous square ({proofN - 1}² = {square(proofN - 1)}).
                    The golden L-shaped border adds{' '}
                    <span className="font-mono font-semibold text-navy-900">
                      {oddNumber(proofN)}
                    </span>{' '}
                    dots—the {proofN}th odd number—producing an exact {proofN} × {proofN} square.
                  </p>
                ) : (
                  <p>
                    The navy lower triangle holds{' '}
                    <span className="font-mono font-semibold text-navy-900">
                      T{proofN} = {triangular(proofN)}
                    </span>{' '}
                    dots, while the golden inverted upper triangle holds{' '}
                    <span className="font-mono font-semibold text-navy-900">
                      T{proofN - 1} = {triangular(proofN - 1)}
                    </span>{' '}
                    dots. Together they fill every slot of the {proofN} × {proofN} square.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setProofN(4)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to n = 4</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: GROWING SHAPES TO NUMBER SEQUENCES */}
      {labMode === 'shapes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Geometry to Numbers · Sections 1.5 & 1.6
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  {shapeKind === 'polygons'
                    ? `Shape ${shapeStage}: ${getPolygonName(shapeStage + 2)}`
                    : shapeKind === 'stacked-triangles'
                      ? `Stage ${shapeStage}: Stacked Triangle Mosaic`
                      : `Stage ${shapeStage}: ${shapeStage} Connected Matchstick Square${shapeStage === 1 ? '' : 's'}`}
                </h3>
              </div>
              <span className="font-mono tabular-nums text-lg font-bold text-navy-900">
                {shapeKind === 'polygons'
                  ? `${shapeStage + 2} sides`
                  : shapeKind === 'stacked-triangles'
                    ? `${square(shapeStage)} triangles`
                    : `${matchstickSquares(shapeStage)} straws`}
              </span>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-5 flex items-center justify-center min-h-[260px]">
              {shapeKind === 'polygons' && (
                <svg
                  viewBox="0 0 320 240"
                  className="w-full max-w-[300px] h-auto"
                  role="img"
                  aria-label={`${getPolygonName(shapeStage + 2)} with ${shapeStage + 2} equal sides`}
                >
                  <polygon
                    points={renderPolygonPoints(shapeStage + 2, 160, 120, 86)}
                    fill="rgba(15, 41, 74, 0.08)"
                    stroke="#0b2a86"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  {Array.from({ length: shapeStage + 2 }, (_, i) => {
                    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / (shapeStage + 2);
                    const vx = 160 + 86 * Math.cos(angle);
                    const vy = 120 + 86 * Math.sin(angle);
                    return <circle key={i} cx={vx} cy={vy} r="5" fill="#fbb90b" stroke="#0b2a86" strokeWidth="1.5" />;
                  })}
                </svg>
              )}

              {shapeKind === 'stacked-triangles' && (
                <svg
                  viewBox="0 0 340 240"
                  className="w-full max-w-[340px] h-auto"
                  role="img"
                  aria-label={`Stage ${shapeStage} stacked triangle mosaic containing ${square(shapeStage)} small triangles`}
                >
                  {(() => {
                    const unit = Math.min(44, 190 / shapeStage);
                    const h = unit * 0.866;
                    const topY = 120 - (shapeStage * h) / 2;
                    const elements: React.ReactElement[] = [];

                    for (let r = 0; r < shapeStage; r++) {
                      const rowStartX = 170 - ((r + 1) * unit) / 2;
                      const yTop = topY + r * h;
                      const yBot = yTop + h;
                      const isBottom = r === shapeStage - 1;

                      // Upward small triangles
                      for (let c = 0; c <= r; c++) {
                        const xLeft = rowStartX + c * unit;
                        const xMid = xLeft + unit / 2;
                        const xRight = xLeft + unit;
                        elements.push(
                          <polygon
                            key={`up-${r}-${c}`}
                            points={`${xMid},${yTop} ${xRight},${yBot} ${xLeft},${yBot}`}
                            fill={isBottom ? 'rgba(234,179,8,0.35)' : 'rgba(15,41,74,0.12)'}
                            stroke="#0b2a86"
                            strokeWidth="1.75"
                          />
                        );
                      }

                      // Downward small triangles
                      for (let c = 0; c < r; c++) {
                        const xLeft = rowStartX + (c + 0.5) * unit;
                        const xRight = xLeft + unit;
                        const xMid = xLeft + unit / 2;
                        elements.push(
                          <polygon
                            key={`dn-${r}-${c}`}
                            points={`${xLeft},${yTop} ${xRight},${yTop} ${xMid},${yBot}`}
                            fill={isBottom ? 'rgba(234,179,8,0.18)' : 'rgba(15,41,74,0.04)'}
                            stroke="#0b2a86"
                            strokeWidth="1.75"
                          />
                        );
                      }
                    }
                    return elements;
                  })()}
                </svg>
              )}

              {shapeKind === 'matchstick-squares' && (
                <svg
                  viewBox="0 0 420 160"
                  className="w-full max-w-[420px] h-auto"
                  role="img"
                  aria-label={`${shapeStage} connected matchstick squares using ${matchstickSquares(shapeStage)} straws`}
                >
                  {(() => {
                    const size = Math.min(58, 340 / shapeStage);
                    const totalW = shapeStage * size;
                    const startX = (420 - totalW) / 2;
                    const yTop = 80 - size / 2;
                    const yBot = yTop + size;

                    return (
                      <g>
                        {/* Starting left vertical straw in navy */}
                        <line
                          x1={startX}
                          y1={yTop}
                          x2={startX}
                          y2={yBot}
                          stroke="#0b2a86"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        {Array.from({ length: shapeStage }, (_, i) => {
                          const x0 = startX + i * size;
                          const x1 = x0 + size;
                          const strokeColor = i === shapeStage - 1 ? '#fbb90b' : '#15379a';
                          return (
                            <g key={i}>
                              <line x1={x0} y1={yTop} x2={x1} y2={yTop} stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
                              <line x1={x0} y1={yBot} x2={x1} y2={yBot} stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
                              <line x1={x1} y1={yTop} x2={x1} y2={yBot} stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
                            </g>
                          );
                        })}
                      </g>
                    );
                  })()}
                </svg>
              )}
            </div>

            {/* Live Stage-to-Number Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-semibold">Stage (n)</th>
                    <th className="py-2 pr-4 font-semibold">Count</th>
                    <th className="py-2 font-semibold">Hidden Number Rule</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  {shapeRows.map((row) => (
                    <tr
                      key={row.stage}
                      className={`border-b border-slate-100 last:border-b-0 ${
                        row.stage === shapeStage ? 'bg-gold-50 font-semibold text-navy-900' : 'text-slate-700'
                      }`}
                    >
                      <td className="py-2 pr-4">Stage {row.stage}</td>
                      <td className="py-2 pr-4">{row.value}</td>
                      <td className="py-2 font-sans text-slate-600">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-navy-700">Choose Shape Sequence</p>
                {[
                  { id: 'matchstick-squares' as ShapeKind, label: 'Connected Matchstick Squares (3n + 1)' },
                  { id: 'stacked-triangles' as ShapeKind, label: 'Stacked Triangle Mosaic (n²)' },
                  { id: 'polygons' as ShapeKind, label: 'Regular Polygons (n + 2 sides)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setShapeKind(opt.id);
                      setShapeStage(3);
                    }}
                    className={`w-full px-4 py-3 text-left text-xs font-medium rounded-xl border transition-colors cursor-pointer ${
                      shapeKind === opt.id
                        ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="shape-stage-slider" className="font-semibold text-navy-900">
                    Growth Stage (n)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-navy-900">
                    Stage {shapeStage} (max 6)
                  </span>
                </div>
                <input
                  id="shape-stage-slider"
                  type="range"
                  min={1}
                  max={6}
                  value={shapeStage}
                  onChange={(e) => setShapeStage(Number(e.target.value))}
                  className="w-full accent-navy-900 cursor-pointer"
                />
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
                <p className="font-semibold text-navy-900">Mathematical Takeaway</p>
                {shapeKind === 'matchstick-squares' && (
                  <p>
                    Start with 1 dark navy vertical straw on the left. Every square adds 3 straws
                    (top, bottom, right), giving <span className="font-mono font-semibold">3n + 1</span>.
                  </p>
                )}
                {shapeKind === 'stacked-triangles' && (
                  <p>
                    Row 1 adds 1 triangle, Row 2 adds 3, Row 3 adds 5—consecutive odd numbers!
                    That is why the total is always the square number{' '}
                    <span className="font-mono font-semibold">n²</span>.
                  </p>
                )}
                {shapeKind === 'polygons' && (
                  <p>
                    Every stage adds one new side and one new vertex to the polygon, producing
                    the counting sequence starting at 3:{' '}
                    <span className="font-mono font-semibold">n + 2</span>.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
