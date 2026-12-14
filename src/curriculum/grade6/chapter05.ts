import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';
import { GRADE_6_CHAPTERS } from './chaptersMeta';

const chapter5Summary = GRADE_6_CHAPTERS[4];

export const CHAPTER_5_SECTIONS: LessonSection[] = [
  {
    id: '5.1',
    chapterId: 'ch-05',
    title: 'Factors, Multiples, and Common Multiples',
    summary:
      'Understand how factors divide a number cleanly without remainder, while multiples skip-count forward endlessly.',
    coreIdea:
      'If 6 × 4 = 24, then 6 and 4 are factors of 24, and 24 is a multiple of both 6 and 4. Every whole number has a finite set of factors (starting at 1 and ending at itself) and an endless list of multiples.',
    keyRuleTitle: 'Factors vs. Multiples',
    keyRuleFormula: 'Factors divide evenly (≤ n)  |  Multiples skip-count (n, 2n, 3n, …)',
    realWorldConnection:
      'Two school bells ringing every 6 minutes and every 8 minutes ring together again at their smallest common multiple—24 minutes later!',
    workedExamples: [
      {
        id: 'ex-5-1-a',
        title: 'Finding the Smallest Common Multiple of 6 and 8',
        problem: 'Two lamps flash every 6 seconds and every 8 seconds. After how many seconds will they flash together next?',
        steps: [
          'List multiples of 6: 6, 12, 18, 24, 30, …',
          'List multiples of 8: 8, 16, 24, 32, …',
          'Spot the first number in both lists: 24 seconds.',
        ],
        finalAnswer: '24 seconds',
        keyInsight: 'Listing multiples of the larger number first (8, 16, 24) and testing divisibility by 6 is even faster.',
      },
    ],
    quickCheckPrompt: 'List all factors of 18.',
    quickCheckAnswer: '1, 2, 3, 6, 9, and 18 (six factors in three pairs: 1×18, 2×9, 3×6).',
  },
  {
    id: '5.2',
    chapterId: 'ch-05',
    title: 'Prime and Composite Numbers',
    summary:
      'Classify whole numbers greater than 1 into indivisible prime building blocks and factorisable composite numbers.',
    coreIdea:
      'A prime number has EXACTLY two distinct factors: 1 and itself (like 2, 3, 5, 7, 11). A composite number has MORE than two factors (like 4, 6, 8, 9). Because 1 has only one factor (itself), 1 is neither prime nor composite.',
    keyRuleTitle: 'Prime Test Definition',
    keyRuleFormula: 'Prime: exactly 2 factors  |  Composite: > 2 factors  |  1: neither',
    realWorldConnection:
      'Prime numbers act like mathematical atoms—every larger whole number is built by multiplying primes, and huge primes protect modern internet banking.',
    workedExamples: [
      {
        id: 'ex-5-2-a',
        title: 'Why 2 is Special Among Primes',
        problem: 'Explain why 2 is the only even prime number.',
        steps: [
          'The factors of 2 are only 1 and 2, so 2 is prime.',
          'Every larger even number (4, 6, 8, 10, …) has 1, 2, and itself as factors—at least three factors.',
          'Therefore every even number greater than 2 is composite.',
        ],
        finalAnswer: '2 is the only even prime',
        keyInsight: 'Watch out for 9, 15, and 21—being odd does NOT automatically make a number prime!',
      },
    ],
    quickCheckPrompt: 'Is 21 prime or composite?',
    quickCheckAnswer: 'Composite — its factors are 1, 3, 7, and 21 (3 × 7 = 21).',
  },
  {
    id: '5.3',
    chapterId: 'ch-05',
    title: 'The Sieve of Eratosthenes (1 to 100)',
    summary:
      'Filter out all composite numbers systematically to uncover every prime number from 1 to 100.',
    coreIdea:
      'Over 2,200 years ago, Greek scholar Eratosthenes designed an effortless grid filter: cross out 1, circle 2 and cross out all other multiples of 2, circle 3 and cross out multiples of 3, then repeat for 5 and 7. Every remaining uncrossed number up to 100 is guaranteed prime (there are 25 in total!).',
    keyRuleTitle: '1–100 Sieve Shortcut',
    keyRuleFormula: 'Sieve multiples of 2, 3, 5, and 7  ⇒  25 Primes Remain',
    realWorldConnection:
      'Computer algorithms still use modern versions of Eratosthenes’ sieve to generate millions of primes in milliseconds.',
    workedExamples: [
      {
        id: 'ex-5-3-a',
        title: 'Counting Primes Between 1 and 20',
        problem: 'List and count all prime numbers between 1 and 20.',
        steps: [
          'Skip 1 (neither prime nor composite).',
          'Check each number: 2, 3, 5, 7, 11, 13, 17, 19 have no divisors besides 1 and themselves.',
          'Count the list carefully: there are 8 prime numbers.',
        ],
        finalAnswer: '8 primes (2, 3, 5, 7, 11, 13, 17, 19)',
        keyInsight: 'Try the Interactive Sieve Lab to watch multiples of 2, 3, 5, and 7 clear across the 1–100 grid.',
      },
    ],
    quickCheckPrompt: 'Why don’t we need to sieve multiples of 11 when finding primes up to 100?',
    quickCheckAnswer: 'Because 11 × 11 = 121 > 100 — every smaller multiple of 11 (22, 33, 44, …) was already crossed out by 2, 3, 5, or 7!',
  },
  {
    id: '5.4',
    chapterId: 'ch-05',
    title: 'Co-Prime Numbers and Factor Pairs',
    summary:
      'Discover pairs of numbers that share no common factor other than 1—even when neither number is prime!',
    coreIdea:
      'Two numbers are called co-prime if their ONLY common factor is 1. For example, 8 (factors: 1, 2, 4, 8) and 15 (factors: 1, 3, 5, 15) are both composite, yet they share no factor besides 1—so (8, 15) are co-prime.',
    keyRuleTitle: 'Co-Prime Condition',
    keyRuleFormula: 'Common Factors of (a, b) = { 1 }  ⇒  a and b are Co-Prime',
    realWorldConnection:
      'Mechanical gear designers choose co-prime tooth counts (like 15 teeth and 28 teeth) so wear spreads evenly across every gear tooth.',
    workedExamples: [
      {
        id: 'ex-5-4-a',
        title: 'Testing Whether 8 and 15 are Co-Prime',
        problem: 'Check whether 8 and 15 are co-prime.',
        steps: [
          'Factors of 8: 1, 2, 4, 8.',
          'Factors of 15: 1, 3, 5, 15.',
          'The only number appearing in both lists is 1, so 8 and 15 are co-prime.',
        ],
        finalAnswer: 'Yes — 8 and 15 are co-prime',
        keyInsight: 'Any two consecutive whole numbers (like 14 and 15) are ALWAYS co-prime.',
      },
    ],
    quickCheckPrompt: 'Are 12 and 18 co-prime?',
    quickCheckAnswer: 'No — they share common factors 2, 3, and 6 (besides 1).',
  },
  {
    id: '5.5',
    chapterId: 'ch-05',
    title: 'Prime Factorisation',
    summary:
      'Break any composite number down into its unique fingerprint of prime factors using factor trees.',
    coreIdea:
      'Keep splitting a composite number into any two factors until every branch ends in a prime number. Remarkably, no matter which factor pair you split first (for example, 60 = 6 × 10 or 60 = 4 × 15), you ALWAYS finish with the exact same collection of primes: 2 × 2 × 3 × 5.',
    keyRuleTitle: 'Unique Prime Fingerprint',
    keyRuleFormula: 'Every number > 1 has ONE unique product of prime factors',
    realWorldConnection:
      'Prime factorisation makes simplifying large fractions and finding HCF/LCM effortless without trial-and-error.',
    workedExamples: [
      {
        id: 'ex-5-5-a',
        title: 'Prime Factorisation of 60',
        problem: 'Write 60 completely as a product of prime numbers.',
        steps: [
          'Split 60 into 6 × 10.',
          'Split 6 into 2 × 3 (both prime) and split 10 into 2 × 5 (both prime).',
          'Collect all prime leaves in ascending order: 2 × 2 × 3 × 5.',
          'Multiply back to verify: 4 × 3 × 5 = 60.',
        ],
        finalAnswer: '2 × 2 × 3 × 5',
        keyInsight: 'Stop only when EVERY factor in your product is a prime number.',
      },
    ],
    quickCheckPrompt: 'What is the prime factorisation of 36?',
    quickCheckAnswer: '2 × 2 × 3 × 3 (check: 4 × 9 = 36).',
  },
  {
    id: '5.6',
    chapterId: 'ch-05',
    title: 'Divisibility Tests (2, 3, 4, 5, 8, 9, 10)',
    summary:
      'Test whether large numbers divide cleanly in seconds by inspecting ending digits or digit sums.',
    coreIdea:
      'Because our number system uses base 10, ending digits immediately tell divisibility by 2, 5, 10 (last digit), 4 (last two digits), and 8 (last three digits). Meanwhile, the sum of all digits reveals divisibility by 3 and 9!',
    keyRuleTitle: 'Fast Divisibility Rules',
    keyRuleFormula: '÷2,5,10: last digit  |  ÷4: last 2 digits  |  ÷3,9: sum of digits',
    realWorldConnection:
      'Cashiers, warehouse packers, and barcode check-digit systems rely on rapid divisibility checks to spot packaging and scanning errors.',
    workedExamples: [
      {
        id: 'ex-5-6-a',
        title: 'Completing a Missing Digit for Divisibility by 9',
        problem: 'Find the missing digit so that the 4-digit number 4,31_ is divisible by 9.',
        steps: [
          'A number is divisible by 9 when the sum of its digits is a multiple of 9.',
          'Add the known digits: 4 + 3 + 1 = 8.',
          'To reach the next multiple of 9 (which is 9), the missing digit must be 9 − 8 = 1.',
          'Verify: 4311 ÷ 9 = 479 with remainder 0!',
        ],
        finalAnswer: '1 (forming 4,311)',
        keyInsight: 'Test any number live in the Divisibility Rule Tester inside the Chapter 5 Lab.',
      },
    ],
    quickCheckPrompt: 'Is 7,524 divisible by 4?',
    quickCheckAnswer: 'Yes — its last two digits form 24, and 24 ÷ 4 = 6 with no remainder.',
  },
];

export const CHAPTER_5_CORE_QUIZ: AssessmentQuestion[] = [
  {
    id: 'ch05-q01',
    chapterId: 'ch-05',
    sectionId: '5.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which number is the ONLY even prime number?',
    options: ['0', '1', '2', '4'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '2',
    hint: 'Every even number greater than this one is divisible by 2 in addition to 1 and itself.',
    solutionSteps: [
      '2 has exactly two distinct factors: 1 and 2.',
      'All larger even numbers (4, 6, 8, …) have 2 as an extra factor, making them composite.',
    ],
    conceptSummary: '2 is the unique even prime number.',
    verificationRuleId: 'ch05-q01',
  },
  {
    id: 'ch05-q02',
    chapterId: 'ch-05',
    sectionId: '5.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Why is the number 1 classified as neither prime nor composite?',
    options: [
      'Because 1 is an odd number',
      'Because 1 has only one factor (itself), while primes need exactly two distinct factors',
      'Because 1 divides every number',
      'Because 1 is smaller than 2',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay:
      'Because 1 has only one factor (itself), while primes need exactly two distinct factors',
    hint: 'Count how many distinct factors the number 1 has.',
    solutionSteps: [
      'Prime numbers have exactly 2 distinct factors (1 and themselves).',
      'Composite numbers have 3 or more factors.',
      '1 has only 1 factor (just 1), so it belongs to neither group.',
    ],
    conceptSummary: '1 has only one factor, so it is neither prime nor composite.',
    verificationRuleId: 'ch05-q02',
  },
  {
    id: 'ch05-q03',
    chapterId: 'ch-05',
    sectionId: '5.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'How many prime numbers are there between 1 and 20?',
    verifiedNumericAnswer: 8,
    verifiedAnswerDisplay: '8',
    hint: 'List each prime starting from 2 (remember 1, 9, and 15 are NOT prime).',
    solutionSteps: [
      'The primes between 1 and 20 are: 2, 3, 5, 7, 11, 13, 17, 19.',
      'Counting them gives exactly 8 prime numbers.',
    ],
    conceptSummary: 'There are 8 primes below 20.',
    verificationRuleId: 'ch05-q03',
  },
  {
    id: 'ch05-q04',
    chapterId: 'ch-05',
    sectionId: '5.1',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Enter the smallest common multiple (LCM) of 6 and 8.',
    verifiedNumericAnswer: 24,
    verifiedAnswerDisplay: '24',
    hint: 'List multiples of 8 (8, 16, 24, …) and stop at the first one divisible by 6.',
    solutionSteps: [
      'Multiples of 6: 6, 12, 18, 24, 30, …',
      'Multiples of 8: 8, 16, 24, 32, …',
      'The smallest common multiple is 24.',
    ],
    conceptSummary: 'LCM(6, 8) = 24.',
    verificationRuleId: 'ch05-q04',
  },
  {
    id: 'ch05-q05',
    chapterId: 'ch-05',
    sectionId: '5.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which pair of numbers below is co-prime (shares ONLY 1 as a common factor)?',
    options: ['12 and 18', '15 and 25', '8 and 15', '14 and 21'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '8 and 15',
    hint: 'Check if any prime (like 2, 3, 5, or 7) divides both numbers in each pair.',
    solutionSteps: [
      '12 and 18 share 2, 3, and 6; 15 and 25 share 5; 14 and 21 share 7.',
      'Factors of 8 (1, 2, 4, 8) and 15 (1, 3, 5, 15) share only 1 — so 8 and 15 are co-prime.',
    ],
    conceptSummary: 'Co-prime numbers have HCF = 1.',
    verificationRuleId: 'ch05-q05',
  },
  {
    id: 'ch05-q06',
    chapterId: 'ch-05',
    sectionId: '5.5',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which expression shows the complete prime factorisation of 60?',
    options: ['2 × 2 × 15', '2 × 2 × 3 × 5', '4 × 3 × 5', '2 × 3 × 10'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '2 × 2 × 3 × 5',
    hint: 'Every single factor in a prime factorisation must be a prime number.',
    solutionSteps: [
      '15, 4, and 10 are composite numbers, so options containing them are incomplete.',
      'In 2 × 2 × 3 × 5, every factor is prime and 2 × 2 × 3 × 5 = 60.',
    ],
    conceptSummary: 'Prime factorisation expresses a number using prime factors only.',
    verificationRuleId: 'ch05-q06',
  },
  {
    id: 'ch05-q07',
    chapterId: 'ch-05',
    sectionId: '5.6',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Using divisibility rules, which of the following numbers is divisible by BOTH 3 and 5?',
    options: ['245', '315', '410', '522'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '315',
    hint: 'A number divisible by 5 ends in 0 or 5, and a number divisible by 3 has a digit sum divisible by 3.',
    solutionSteps: [
      '522 does not end in 0 or 5 (not divisible by 5).',
      'Check digit sums of the remaining choices: 2+4+5 = 11 (no), 4+1+0 = 5 (no), 3+1+5 = 9 (divisible by 3!).',
      '315 ends in 5 and has digit sum 9, so it is divisible by both 3 and 5 (315 = 15 × 21).',
    ],
    conceptSummary: 'Combining divisibility tests for 3 (digit sum) and 5 (last digit).',
    verificationRuleId: 'ch05-q07',
  },
  {
    id: 'ch05-q08',
    chapterId: 'ch-05',
    sectionId: '5.6',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In the 4-digit number 4,31_, enter the single missing digit that makes the entire number divisible by 9.',
    verifiedNumericAnswer: 1,
    verifiedAnswerDisplay: '1',
    hint: 'Add 4 + 3 + 1 and find what single digit brings the sum to a multiple of 9.',
    solutionSteps: [
      'Sum of known digits: 4 + 3 + 1 = 8.',
      'The next multiple of 9 is 9, and 9 − 8 = 1.',
      'Check: 4,311 ÷ 9 = 479 with remainder 0.',
    ],
    conceptSummary: 'Divisibility by 9 requires the digit sum to be a multiple of 9.',
    verificationRuleId: 'ch05-q08',
  },
];

export const CHAPTER_5_BONUS_VERIFIED: AssessmentQuestion[] = [
  {
    id: 'ch05-b01',
    chapterId: 'ch-05',
    sectionId: '5.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'How many factors does the number 12 have in total?',
    options: ['4', '5', '6', '8'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '6',
    hint: 'Pair factors cleanly: 1 × 12, 2 × 6, 3 × 4.',
    solutionSteps: [
      'List all factor pairs of 12: (1, 12), (2, 6), and (3, 4).',
      'Counting them gives 6 distinct factors: 1, 2, 3, 4, 6, 12.',
    ],
    conceptSummary: 'Factor pairing ensures no factor is missed.',
    verificationRuleId: 'ch05-b01',
  },
  {
    id: 'ch05-b02',
    chapterId: 'ch-05',
    sectionId: '5.6',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which of the following 4-digit numbers is divisible by 4?',
    options: ['7,518', '7,522', '7,524', '7,530'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '7,524',
    hint: 'Check only the number formed by the last two digits of each option.',
    solutionSteps: [
      'Last two digits: 18, 22, 24, 30.',
      'Only 24 divides cleanly by 4 (24 ÷ 4 = 6), so 7,524 is divisible by 4.',
    ],
    conceptSummary: 'Divisibility by 4 depends solely on the last two digits.',
    verificationRuleId: 'ch05-b02',
  },
];

export const CHAPTER_5_CONTENT: FullChapterContent = {
  summary: chapter5Summary,
  sections: CHAPTER_5_SECTIONS,
  coreQuizQuestions: CHAPTER_5_CORE_QUIZ,
  bonusVerifiedQuestions: CHAPTER_5_BONUS_VERIFIED,
  labId: 'ch-05-prime-time-lab',
};
