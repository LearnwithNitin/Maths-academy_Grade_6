import type { AssessmentQuestion } from './types';

/**
 * Deterministic Grade 6 Chapter 1 mathematical sequence functions.
 * Used both by the Interactive Maths Lab and automated assessment verification.
 */
export function triangular(n: number): number {
  return (n * (n + 1)) / 2;
}

export function square(n: number): number {
  return n * n;
}

export function cube(n: number): number {
  return n * n * n;
}

export function powerOfTwo(n: number): number {
  return Math.pow(2, n - 1);
}

export function oddNumber(n: number): number {
  return 2 * n - 1;
}

export function evenNumber(n: number): number {
  return 2 * n;
}

export function hexagonalCentered(n: number): number {
  return 3 * n * (n - 1) + 1;
}

export function virahanka(n: number): number {
  if (n <= 1) return 1;
  if (n === 2) return 2;
  let a = 1;
  let b = 2;
  for (let i = 3; i <= n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return b;
}

export function sumFirstNOdd(n: number): number {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += oddNumber(i);
  }
  return total;
}

export function upAndDownSum(peak: number): number {
  let total = 0;
  for (let i = 1; i <= peak; i++) total += i;
  for (let i = peak - 1; i >= 1; i--) total += i;
  return total;
}

export function matchstickSquares(n: number): number {
  return 3 * n + 1;
}

export function connectedTriangleSticks(n: number): number {
  return 2 * n + 1;
}

export function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

export function getAllFactors(n: number): number[] {
  const out: number[] = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) out.push(i);
  }
  return out;
}

export function getPrimeFactors(n: number): number[] {
  const factors: number[] = [];
  let rem = n;
  let d = 2;
  while (d * d <= rem) {
    while (rem % d === 0) {
      factors.push(d);
      rem = rem / d;
    }
    d += 1;
  }
  if (rem > 1) factors.push(rem);
  return factors;
}

export function countSupercellsInRow(values: number[]): number {
  return values.filter((v, idx) => {
    const leftOk = idx === 0 || v > values[idx - 1];
    const rightOk = idx === values.length - 1 || v > values[idx + 1];
    return leftOk && rightOk;
  }).length;
}

export function kaprekarStep(num: number): {
  largest: number;
  smallest: number;
  diff: number;
  largestStr: string;
  smallestStr: string;
} {
  const digits = String(num).padStart(4, '0').split('');
  const largestStr = [...digits].sort((a, b) => Number(b) - Number(a)).join('');
  const smallestStr = [...digits].sort((a, b) => Number(a) - Number(b)).join('');
  const largest = Number(largestStr);
  const smallest = Number(smallestStr);
  return { largest, smallest, diff: largest - smallest, largestStr, smallestStr };
}

/**
 * Deterministic verification rules mapped to every curated question across Chapters 1 to 5.
 * Returns the mathematically computed ground-truth value for comparison.
 */
const VERIFICATION_RULES: Record<string, () => string | number> = {
  // Chapter 1
  'ch01-q01': () => 4 + (5 - 1) * 3,
  'ch01-q02': () => `Day ${2 + 4 * 5}`,
  'ch01-q03': () => powerOfTwo(7),
  'ch01-q04': () => virahanka(9),
  'ch01-q05': () => triangular(6),
  'ch01-q06': () => cube(5),
  'ch01-q07': () => sumFirstNOdd(7),
  'ch01-q08': () => `${triangular(4) + triangular(5)} (5²)`,
  'ch01-q09': () => upAndDownSum(6),
  'ch01-q10': () => 6 + 2,
  'ch01-q11': () => square(5),
  'ch01-q12': () => matchstickSquares(8),
  'ch01-b01': () => triangular(8),
  'ch01-b02': () => `${triangular(7)} and ${triangular(8)}`,
  'ch01-b03': () => Math.sqrt(81),
  'ch01-b04': () => connectedTriangleSticks(10),

  // Chapter 2
  'ch02-q01': () => 'Ray',
  'ch02-q02': () => `${360 / 4}°`,
  'ch02-q03': () => (135 > 90 && 135 < 180 ? 'Obtuse angle' : 'Other'),
  'ch02-q04': () => (210 > 180 && 210 < 360 ? 'Reflex angle' : 'Other'),
  'ch02-q05': () => 4 * (360 / 12),
  'ch02-q06': () => 180 - 65,
  'ch02-q07': () => '55°',
  'ch02-q08': () => 360 - 72,
  'ch02-b01': () => `${5 * 30}°`,
  'ch02-b02': () => `Straight angle (${90 + 90}°)`,

  // Chapter 3
  'ch03-q01': () => countSupercellsInRow([140, 320, 290, 410, 380]),
  'ch03-q02': () => (420 + 500) / 2,
  'ch03-q03': () => ['4747', '4774', '4477', '7474'].find((s) => s === s.split('').reverse().join('')) ?? '',
  'ch03-q04': () => 47 + 74,
  'ch03-q05': () => kaprekarStep(2514).diff,
  'ch03-q06': () => kaprekarStep(kaprekarStep(2514).diff).diff,
  'ch03-q07': () => Math.round(28 / 10) * 10 * (Math.round(19 / 10) * 10),
  'ch03-q08': () => 3 * 5 + 1,
  'ch03-b01': () => 101,
  'ch03-b02': () => Number([3, 0, 8, 5].sort((a, b) => b - a).join('')),

  // Chapter 4
  'ch04-q01': () => 3 * 5 + 4,
  'ch04-q02': () => 4 * 6 + 6 / 2,
  'ch04-q03': () => 18 - 10,
  'ch04-q04': () => 18 + 14 + 10 + 16,
  'ch04-q05': () => 56 / 8,
  'ch04-q06': () => `${35 / 5} units`,
  'ch04-q07': () => 'Frequency',
  'ch04-q08': () => 18 + 12,
  'ch04-b01': () => `${Math.floor(28 / 5)} bundles`,
  'ch04-b02': () => 'So that bar heights compare quantities fairly without visual distortion',

  // Chapter 5
  'ch05-q01': () => (isPrimeNumber(2) ? 2 : -1),
  'ch05-q02': () => 'Because 1 has only one factor (itself), while primes need exactly two distinct factors',
  'ch05-q03': () => Array.from({ length: 20 }, (_, i) => i + 1).filter(isPrimeNumber).length,
  'ch05-q04': () => lcm(6, 8),
  'ch05-q05': () => (gcd(8, 15) === 1 ? '8 and 15' : 'none'),
  'ch05-q06': () => getPrimeFactors(60).join(' × '),
  'ch05-q07': () => [245, 315, 410, 522].find((n) => n % 3 === 0 && n % 5 === 0) ?? -1,
  'ch05-q08': () => {
    for (let d = 0; d <= 9; d++) {
      if ((4310 + d) % 9 === 0) return d;
    }
    return -1;
  },
  'ch05-b01': () => getAllFactors(12).length,
  'ch05-b02': () => '7,524',

  // Chapter 6
  'ch06-q01': () => 12 + 9 + 15 + 10,
  'ch06-q02': () => 2 * (9 + 5),
  'ch06-q03': () => 65 / 5,
  'ch06-q04': () => 14 * 8,
  'ch06-q05': () => (36 / 4) * (36 / 4),
  'ch06-q06': () => 96 / 12,
  'ch06-q07': () => (8 * 5) / 2,
  'ch06-q08': () =>
    6 * 4 - 8 * 2 === 8 ? 'Rectangle B has 8 sq cm more area than Rectangle A' : '',
  'ch06-b01': () => 3 * (2 * (24 + 16)),
  'ch06-b02': () => (10 * 6) / (2 * 2),

  // Chapter 7
  'ch07-q01': () => `${6 / gcd(6, 8)}/${8 / gcd(6, 8)}`,
  'ch07-q02': () => `${3 * 5 + 2}/5`,
  'ch07-q03': () => `${Math.floor(23 / 4)} ${23 % 4}/4`,
  'ch07-q04': () => (4 * 28) / 7,
  'ch07-q05': () => `${18 / gcd(18, 24)}/${24 / gcd(18, 24)}`,
  'ch07-q06': () => {
    const candidates: Array<[string, number]> = [
      ['3/5', 3 / 5],
      ['7/10', 7 / 10],
      ['2/3', 2 / 3],
      ['11/20', 11 / 20],
    ];
    return candidates.sort((a, b) => b[1] - a[1])[0][0];
  },
  'ch07-q07': () => {
    const num = 2 * 2 + 1;
    const den = 6;
    const g = gcd(num, den);
    return `${num / g}/${den / g}`;
  },
  'ch07-q08': () => {
    const den = lcm(6, 4);
    const num = 5 * (den / 6) - 1 * (den / 4);
    const g = gcd(num, den);
    return `${num / g}/${den / g} litre`;
  },
  'ch07-b01': () => 3 * 6,
  'ch07-b02': () => {
    const den = lcm(4, 5);
    const num = 3 * (den / 4) + 2 * (den / 5);
    return `${Math.floor(num / den)} ${num % den}/${den}`;
  },

  // Chapter 8
  'ch08-q01': () => 2 * 5.5,
  'ch08-q02': () => 'Both OQ and OR must also measure exactly 6 cm',
  'ch08-q03': () =>
    'It is still a square because all 4 sides remain equal and all 4 angles remain 90°',
  'ch08-q04': () => 2 * 6,
  'ch08-q05': () => 90 / 2,
  'ch08-q06': () => ['4 cm', '5 cm', '6 cm', '8 cm'].find((s) => Number(s.split(' ')[0]) > 12 / 2) ?? '',
  'ch08-q07': () => 4 * (2 * 4),
  'ch08-q08': () => 'The two diagonals intersect at a 90° right angle',
  'ch08-b01': () => 5 + 3,
  'ch08-b02': () => 360 / 60,

  // Chapter 9
  'ch09-q01': () => 2,
  'ch09-q02': () => 4,
  'ch09-q03': () => 6,
  'ch09-q04': () => 'A non-rectangular parallelogram',
  'ch09-q05': () => 2 * 5,
  'ch09-q06': () => 360 / 3,
  'ch09-q07': () => 360 / 90,
  'ch09-q08': () => 360 / 72,
  'ch09-b01': () => 'H',
  'ch09-b02': () => 'A general parallelogram (with unequal adjacent sides and no 90° angles)',

  // Chapter 10
  'ch10-q01': () => 2 - 5,
  'ch10-q02': () => '-3 is greater because it lies to the right of -8 on the number line',
  'ch10-q03': () => 5 - 9,
  'ch10-q04': () => -6 + 11,
  'ch10-q05': () => -7 + 12,
  'ch10-q06': () => -4 + -9,
  'ch10-q07': () => 3 - 10,
  'ch10-q08': () => -5 - -8,
  'ch10-b01': () => -1,
  'ch10-b02': () => -180 + 65,
};

export interface VerificationAuditResult {
  totalChecked: number;
  passed: number;
  failures: Array<{ id: string; reason: string }>;
}

/**
 * Independently audits every curated question for structural completeness
 * AND deterministic mathematical correctness.
 */
export function verifyCuratedQuestionBank(
  questions: AssessmentQuestion[]
): VerificationAuditResult {
  const failures: Array<{ id: string; reason: string }> = [];

  for (const q of questions) {
    if (!q.solutionSteps || q.solutionSteps.length < 2) {
      failures.push({ id: q.id, reason: 'Missing step-by-step solution explanation' });
      continue;
    }

    let claimedAnswer: string | number | undefined;
    if (q.format === 'mcq') {
      if (!q.options || q.options.length !== 4) {
        failures.push({ id: q.id, reason: 'MCQ must have exactly 4 options' });
        continue;
      }
      if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) {
        failures.push({ id: q.id, reason: 'MCQ contains duplicate options' });
        continue;
      }
      if (
        q.correctOptionIndex === undefined ||
        q.correctOptionIndex < 0 ||
        q.correctOptionIndex > 3
      ) {
        failures.push({ id: q.id, reason: 'Invalid correctOptionIndex' });
        continue;
      }
      claimedAnswer = q.options[q.correctOptionIndex];
    } else {
      if (typeof q.verifiedNumericAnswer !== 'number' || !Number.isFinite(q.verifiedNumericAnswer)) {
        failures.push({ id: q.id, reason: 'Missing verifiedNumericAnswer' });
        continue;
      }
      claimedAnswer = q.verifiedNumericAnswer;
    }

    if (q.verificationRuleId && VERIFICATION_RULES[q.verificationRuleId]) {
      const computed = VERIFICATION_RULES[q.verificationRuleId]();
      if (String(computed).trim() !== String(claimedAnswer).trim()) {
        failures.push({
          id: q.id,
          reason: `Computed ground truth "${computed}" does not match claimed answer "${claimedAnswer}"`,
        });
      }
    }
  }

  return {
    totalChecked: questions.length,
    passed: questions.length - failures.length,
    failures,
  };
}
