import { useEffect, useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { kaprekarStep } from '../../curriculum/mathVerifier';

type NumberPlayMode = 'kaprekar' | 'supercells' | 'collatz';

interface Chapter3NumberPlayLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const KAPREKAR_PRESETS = ['2514', '3524', '9831', '1000', '2026'];

const INITIAL_GRID = [
  [180, 420, 310],
  [390, 275, 510],
  [215, 495, 340],
];

export function Chapter3NumberPlayLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter3NumberPlayLabProps) {
  const [mode, setMode] = useState<NumberPlayMode>('kaprekar');

  // Kaprekar state
  const [kapInput, setKapInput] = useState<string>('2514');

  // Supercell 3x3 grid state
  const [grid, setGrid] = useState<number[][]>(INITIAL_GRID);

  // Collatz state
  const [collatzStart, setCollatzStart] = useState<number>(6);

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  // Compute Kaprekar steps safely (max 8 iterations)
  const kaprekarTrace = useMemo(() => {
    const cleaned = kapInput.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length !== 4) {
      return { valid: false, error: 'Enter a 4-digit number (for example 2514).', steps: [] };
    }
    const uniqueDigits = new Set(cleaned.split('')).size;
    if (uniqueDigits < 2) {
      return {
        valid: false,
        error: 'At least two digits must be different (avoid 1111, 2222, etc.).',
        steps: [],
      };
    }

    const steps: Array<{
      step: number;
      largestStr: string;
      smallestStr: string;
      diff: number;
    }> = [];
    let current = Number(cleaned);
    for (let i = 1; i <= 8; i++) {
      const res = kaprekarStep(current);
      steps.push({
        step: i,
        largestStr: res.largestStr,
        smallestStr: res.smallestStr,
        diff: res.diff,
      });
      if (res.diff === 6174 || res.diff === current) break;
      current = res.diff;
    }
    return { valid: true, error: null, steps };
  }, [kapInput]);

  // Compute Supercells in 3x3 grid (strictly greater than all orthogonal neighbours)
  const supercellFlags = useMemo(() => {
    return grid.map((row, r) =>
      row.map((val, c) => {
        const neighbours: number[] = [];
        if (r > 0) neighbours.push(grid[r - 1][c]);
        if (r < grid.length - 1) neighbours.push(grid[r + 1][c]);
        if (c > 0) neighbours.push(grid[r][c - 1]);
        if (c < row.length - 1) neighbours.push(grid[r][c + 1]);
        return neighbours.every((n) => val > n);
      })
    );
  }, [grid]);

  const supercellCount = supercellFlags.flat().filter(Boolean).length;

  // Compute Collatz path safely
  const collatzPath = useMemo(() => {
    const start = Math.max(2, Math.min(99, Math.floor(collatzStart) || 6));
    const seq: number[] = [start];
    let curr = start;
    while (curr !== 1 && seq.length < 40) {
      curr = curr % 2 === 0 ? curr / 2 : 3 * curr + 1;
      seq.push(curr);
    }
    return seq;
  }, [collatzStart]);

  const handleBumpCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) =>
        row.map((val, ci) => (ri === r && ci === c ? ((val + 75) % 900) + 100 : val))
      )
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 3 Interactive Lab modes"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
        >
          {[
            { id: 'kaprekar' as NumberPlayMode, label: '1. Kaprekar 6174 Routine' },
            { id: 'supercells' as NumberPlayMode, label: '2. Supercell 3×3 Grid' },
            { id: 'collatz' as NumberPlayMode, label: '3. Collatz Path Explorer' },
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
              mode === 'kaprekar'
                ? `Student is testing Kaprekar's 6174 routine starting from ${kapInput}.`
                : mode === 'supercells'
                  ? `Student is building a 3×3 supercell grid (currently ${supercellCount} supercells).`
                  : `Student is tracing the Collatz sequence starting from ${collatzStart}.`;
            onAskTutorWithContext('Chapter 3 Number Play Lab', ctx);
          }}
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Visual</span>
        </button>
      </div>

      {/* MODE 1: KAPREKAR 6174 */}
      {mode === 'kaprekar' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Kaprekar’s Constant · Section 3.4
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Iterative Convergence to 6174
                </h3>
              </div>
              {kaprekarTrace.valid && (
                <span className="font-mono tabular-nums text-sm font-bold text-emerald-700">
                  Reached 6174 in {kaprekarTrace.steps.length} step
                  {kaprekarTrace.steps.length === 1 ? '' : 's'}
                </span>
              )}
            </div>

            {!kaprekarTrace.valid ? (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-xs text-amber-900">
                {kaprekarTrace.error}
              </div>
            ) : (
              <div className="space-y-2.5">
                {kaprekarTrace.steps.map((s) => {
                  const isTarget = s.diff === 6174;
                  return (
                    <div
                      key={s.step}
                      className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 font-mono tabular-nums text-sm ${
                        isTarget
                          ? 'bg-navy-900 text-white border-navy-900'
                          : 'bg-slate-50 border-slate-200 text-navy-900'
                      }`}
                    >
                      <span className={`text-xs ${isTarget ? 'text-gold-400' : 'text-slate-500'}`}>
                        Step {s.step}
                      </span>
                      <span>
                        {s.largestStr} − {s.smallestStr} ={' '}
                        <strong className={isTarget ? 'text-gold-400' : 'text-navy-900'}>
                          {String(s.diff).padStart(4, '0')}
                        </strong>
                      </span>
                      <span className={`text-xs font-sans ${isTarget ? 'text-gold-400 font-semibold' : 'text-slate-500'}`}>
                        {isTarget ? 'Kaprekar Constant!' : 'Rearrange digits →'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="kap-input" className="block text-xs font-semibold text-navy-900">
                Try Any 4-Digit Number
              </label>
              <input
                id="kap-input"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={kapInput}
                onChange={(e) => setKapInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full px-3.5 py-2.5 font-mono text-base bg-white border border-slate-300 rounded-lg text-navy-900 focus:outline-none focus:border-navy-900"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-navy-700 mb-2">Interesting Starting Numbers</p>
              <div className="flex flex-wrap gap-2">
                {KAPREKAR_PRESETS.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setKapInput(num)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                      kapInput === num
                        ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed space-y-1">
              <p className="font-semibold text-navy-900">Discover the Pattern</p>
              <p>
                Even numbers with three repeated digits like <span className="font-mono font-semibold">1000</span>{' '}
                converge to <span className="font-mono font-semibold">6174</span> in 5 steps!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SUPERCELL 3×3 GRID */}
      {mode === 'supercells' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Interactive Table · Section 3.1
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Click Any Cell to Raise Its Value & Test Supercells
                </h3>
              </div>
              <span className="font-mono tabular-nums text-sm font-bold text-navy-900">
                {supercellCount} Supercell{supercellCount === 1 ? '' : 's'} Found
              </span>
            </div>

            <div className="blueprint-dots border border-slate-200 rounded-xl p-6 flex items-center justify-center">
              <div className="grid grid-cols-3 gap-3 w-full max-w-[340px]">
                {grid.map((row, r) =>
                  row.map((val, c) => {
                    const isSuper = supercellFlags[r][c];
                    return (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        onClick={() => handleBumpCell(r, c)}
                        className={`h-20 rounded-xl border-2 flex flex-col items-center justify-center transition-colors cursor-pointer ${
                          isSuper
                            ? 'bg-gold-100 border-gold-500 text-navy-900 shadow-xs'
                            : 'bg-white border-slate-300 text-navy-900 hover:border-navy-900'
                        }`}
                      >
                        <span className="font-mono tabular-nums text-lg font-bold">{val}</span>
                        <span className="text-[10px] font-semibold mt-0.5 text-slate-600">
                          {isSuper ? 'Supercell' : 'Click +75'}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
              <p className="font-semibold text-navy-900 text-sm">Supercell Challenge</p>
              <p>
                A cell is highlighted in marigold gold only when it is strictly larger than every
                cell directly above, below, left, and right of it.
              </p>
              <p>
                Can you arrange the 3×3 grid so that <span className="font-semibold text-navy-900">5 cells</span>{' '}
                are supercells at once? (Hint: try making the four corners and the exact centre the largest numbers!)
              </p>
            </div>

            <button
              type="button"
              onClick={() => setGrid(INITIAL_GRID)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Grid</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: COLLATZ EXPLORER */}
      {mode === 'collatz' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Collatz Conjecture · Section 3.6
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Hailstone Path from {collatzStart} to 1
                </h3>
              </div>
              <span className="font-mono tabular-nums text-xs font-semibold text-navy-900">
                {collatzPath.length - 1} steps · Peak = {Math.max(...collatzPath)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono tabular-nums text-xs">
              {collatzPath.map((val, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1.5 rounded-lg border ${
                    val === 1
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold'
                      : idx === 0
                        ? 'bg-navy-900 border-navy-900 text-white font-bold'
                        : val % 2 === 1
                          ? 'bg-gold-100 border-gold-500 text-navy-900 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {val}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="collatz-slider" className="font-semibold text-navy-900">
                  Starting Number
                </label>
                <span className="font-mono tabular-nums font-bold text-navy-900">
                  {collatzStart}
                </span>
              </div>
              <input
                id="collatz-slider"
                type="range"
                min={2}
                max={30}
                value={collatzStart}
                onChange={(e) => setCollatzStart(Number(e.target.value))}
                className="w-full accent-navy-900 cursor-pointer"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed space-y-1">
              <p className="font-semibold text-navy-900">Rules Colour Key</p>
              <p>
                Slate chips are <span className="font-semibold">even</span> (next = n ÷ 2).
                Gold chips are <span className="font-semibold">odd</span> (next = 3n + 1).
                Notice how starting at <span className="font-mono font-semibold">27</span> takes a wild journey!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
