import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  getAllFactors,
  getPrimeFactors,
  isPrimeNumber,
} from '../../curriculum/mathVerifier';

type PrimeLabMode = 'sieve' | 'factor-tree' | 'divisibility';

interface Chapter5PrimeTimeLabProps {
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

const SIEVE_PRIMES = [2, 3, 5, 7];

export function Chapter5PrimeTimeLab({
  onModeExplored,
  onAskTutorWithContext,
}: Chapter5PrimeTimeLabProps) {
  const [mode, setMode] = useState<PrimeLabMode>('sieve');

  // Mode 1: Sieve state
  const [activeSieves, setActiveSieves] = useState<number[]>([2, 3]);

  // Mode 2: Factorisation state
  const [factorTarget, setFactorTarget] = useState<number>(60);

  // Mode 3: Divisibility state
  const [divInput, setDivInput] = useState<string>('4320');

  useEffect(() => {
    onModeExplored(mode);
  }, [mode, onModeExplored]);

  const toggleSievePrime = (p: number) => {
    setActiveSieves((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p].sort((a, b) => a - b)
    );
  };

  const sieveGrid = useMemo(() => {
    return Array.from({ length: 100 }, (_, idx) => {
      const n = idx + 1;
      if (n === 1) return { n, status: 'neither' as const };
      const crossedBy = activeSieves.find((p) => n > p && n % p === 0);
      if (crossedBy) return { n, status: 'crossed' as const };
      const isActiveBasePrime = activeSieves.includes(n);
      if (isActiveBasePrime || (activeSieves.length === 4 && isPrimeNumber(n))) {
        return { n, status: 'prime' as const };
      }
      return { n, status: 'untested' as const };
    });
  }, [activeSieves]);

  const remainingUncrossed = sieveGrid.filter((c) => c.status !== 'crossed' && c.status !== 'neither').length;

  const primeFactors = useMemo(() => getPrimeFactors(factorTarget), [factorTarget]);
  const allFactors = useMemo(() => getAllFactors(factorTarget), [factorTarget]);

  const divNumber = Math.max(1, Number(divInput.replace(/\D/g, '').slice(0, 6)) || 0);
  const digitList = String(divNumber).split('').map(Number);
  const digitSum = digitList.reduce((a, b) => a + b, 0);
  const lastDigit = divNumber % 10;
  const lastTwo = divNumber % 100;
  const lastThree = divNumber % 1000;

  const divisibilityChecks = [
    {
      divisor: 2,
      passes: divNumber % 2 === 0,
      reason: `Last digit is ${lastDigit} (${divNumber % 2 === 0 ? 'even' : 'odd'})`,
    },
    {
      divisor: 3,
      passes: divNumber % 3 === 0,
      reason: `Digit sum = ${digitSum} (${digitSum % 3 === 0 ? 'multiple of 3' : 'not a multiple of 3'})`,
    },
    {
      divisor: 4,
      passes: divNumber % 4 === 0,
      reason: `Last two digits = ${lastTwo} (${lastTwo % 4 === 0 ? 'divisible by 4' : 'not divisible by 4'})`,
    },
    {
      divisor: 5,
      passes: divNumber % 5 === 0,
      reason: `Last digit is ${lastDigit} (needs 0 or 5)`,
    },
    {
      divisor: 8,
      passes: divNumber % 8 === 0,
      reason: `Last three digits = ${lastThree} (${lastThree % 8 === 0 ? 'divisible by 8' : 'not divisible by 8'})`,
    },
    {
      divisor: 9,
      passes: divNumber % 9 === 0,
      reason: `Digit sum = ${digitSum} (${digitSum % 9 === 0 ? 'multiple of 9' : 'not a multiple of 9'})`,
    },
    {
      divisor: 10,
      passes: divNumber % 10 === 0,
      reason: `Last digit is ${lastDigit} (needs 0)`,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Chapter 5 Interactive Lab modes"
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
        >
          {[
            { id: 'sieve' as PrimeLabMode, label: '1. Sieve of Eratosthenes (1–100)' },
            { id: 'factor-tree' as PrimeLabMode, label: '2. Prime Factorisation Lab' },
            { id: 'divisibility' as PrimeLabMode, label: '3. Divisibility Tester' },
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
              mode === 'sieve'
                ? `Student is running the Sieve of Eratosthenes with filters: ${activeSieves.join(', ') || 'none'}.`
                : mode === 'factor-tree'
                  ? `Student is finding prime factors of ${factorTarget} (${primeFactors.join(' × ')}).`
                  : `Student is checking divisibility rules for ${divNumber}.`;
            onAskTutorWithContext('Chapter 5 Prime Time Lab', ctx);
          }}
          className="ai-only inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>Ask AI Tutor About This Visual</span>
        </button>
      </div>

      {/* MODE 1: SIEVE OF ERATOSTHENES */}
      {mode === 'sieve' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Interactive Grid · Section 5.3
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Uncover All 25 Prime Numbers (1 to 100)
                </h3>
              </div>
              <span className="font-mono tabular-nums text-xs font-bold text-navy-900">
                {remainingUncrossed} uncrossed {activeSieves.length === 4 ? '(All 25 Primes!)' : ''}
              </span>
            </div>

            <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
              {sieveGrid.map((cell) => {
                let cls = 'bg-white border-slate-200 text-navy-900';
                if (cell.status === 'neither') {
                  cls = 'bg-slate-100 border-slate-200 text-slate-400 line-through';
                } else if (cell.status === 'crossed') {
                  cls = 'bg-slate-100 border-slate-200 text-slate-300 line-through';
                } else if (cell.status === 'prime') {
                  cls = 'bg-gold-100 border-gold-500 text-navy-900 font-bold';
                }
                return (
                  <div
                    key={cell.n}
                    className={`aspect-square rounded-md border flex items-center justify-center font-mono tabular-nums text-[11px] sm:text-xs ${cls}`}
                  >
                    {cell.n}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-navy-700">
                Toggle Multiples to Cross Out
              </p>
              <div className="space-y-2">
                {SIEVE_PRIMES.map((p) => {
                  const active = activeSieves.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleSievePrime(p)}
                      className={`w-full px-4 py-2.5 text-left text-xs font-medium rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                      }`}
                    >
                      <span>Cross out multiples of {p}</span>
                      <span className="font-mono text-[11px] text-gold-400">
                        {active ? 'Active' : 'Off'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setActiveSieves([2, 3, 5, 7])}
                className="w-full px-4 py-2.5 text-xs font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg cursor-pointer"
              >
                Apply All 4 Filters (2, 3, 5, 7)
              </button>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed">
                Notice <span className="font-mono font-semibold">1</span> is crossed out immediately
                because it is neither prime nor composite. Filtering multiples of 2, 3, 5, and 7
                leaves all <span className="font-mono font-semibold">25 primes</span> below 100!
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveSieves([])}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Sieve Filters</span>
            </button>
          </div>
        </div>
      )}

      {/* MODE 2: PRIME FACTORISATION LAB */}
      {mode === 'factor-tree' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Prime Fingerprint · Sections 5.1 & 5.5
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Prime Factorisation of {factorTarget}
                </h3>
              </div>
              <span
                className={`text-xs font-semibold ${
                  isPrimeNumber(factorTarget) ? 'text-emerald-700' : 'text-navy-700'
                }`}
              >
                {isPrimeNumber(factorTarget) ? 'Prime Number' : 'Composite Number'}
              </span>
            </div>

            <div className="bg-navy-900 text-white rounded-xl p-5 space-y-1.5">
              <p className="text-xs text-gold-400 font-medium">Complete Prime Product</p>
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold">
                {factorTarget} = {primeFactors.join(' × ')}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-navy-900">
                All {allFactors.length} Factors of {factorTarget}
              </p>
              <div className="flex flex-wrap gap-2 font-mono tabular-nums text-xs">
                {allFactors.map((f) => (
                  <span
                    key={f}
                    className={`px-3 py-1.5 rounded-lg border ${
                      isPrimeNumber(f)
                        ? 'bg-gold-100 border-gold-500 text-navy-900 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {f}
                    {isPrimeNumber(f) ? ' (prime)' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="factor-slider" className="font-semibold text-navy-900">
                  Choose Number
                </label>
                <span className="font-mono tabular-nums font-bold text-navy-900">
                  {factorTarget}
                </span>
              </div>
              <input
                id="factor-slider"
                type="range"
                min={2}
                max={120}
                value={factorTarget}
                onChange={(e) => setFactorTarget(Number(e.target.value))}
                className="w-full accent-navy-900 cursor-pointer"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-navy-700 mb-2">Classic Examples</p>
              <div className="grid grid-cols-3 gap-2">
                {[24, 36, 48, 60, 72, 97].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setFactorTarget(num)}
                    className={`py-2 text-xs font-mono rounded-lg border cursor-pointer ${
                      factorTarget === num
                        ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: DIVISIBILITY TESTER */}
      {mode === 'divisibility' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Divisibility Diagnostics · Section 5.6
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Testing {divNumber.toLocaleString()} Without Long Division
                </h3>
              </div>
              <span className="font-mono tabular-nums text-xs text-slate-600">
                Digit Sum = {digitSum}
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {divisibilityChecks.map((row) => (
                <div
                  key={row.divisor}
                  className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    {row.passes ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-slate-300 shrink-0" />
                    )}
                    <span className="font-mono font-bold text-navy-900 w-24">
                      Divisible by {row.divisor}
                    </span>
                    <span className="text-slate-600">{row.reason}</span>
                  </div>
                  <span
                    className={`font-semibold ${
                      row.passes ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {row.passes ? 'Yes' : 'No'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <label htmlFor="div-test-input" className="block text-xs font-semibold text-navy-900">
                Enter Any Whole Number
              </label>
              <input
                id="div-test-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={divInput}
                onChange={(e) => setDivInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full px-3.5 py-2.5 font-mono text-base bg-white border border-slate-300 rounded-lg text-navy-900 focus:outline-none focus:border-navy-900"
              />
            </div>

            <div>
              <p className="text-xs font-semibold text-navy-700 mb-2">Test Numbers</p>
              <div className="flex flex-wrap gap-2">
                {['4320', '7524', '315', '1024', '4311'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setDivInput(val)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                      divInput === val
                        ? 'bg-navy-900 text-white border-navy-900 font-semibold'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-navy-900'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
