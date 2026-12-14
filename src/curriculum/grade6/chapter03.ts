import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';
import { GRADE_6_CHAPTERS } from './chaptersMeta';

const chapter3Summary = GRADE_6_CHAPTERS[2];

export const CHAPTER_3_SECTIONS: LessonSection[] = [
  {
    id: '3.1',
    chapterId: 'ch-03',
    title: 'Numbers Tell Us Things & Supercells',
    summary:
      'Compare neighbouring numbers inside tables to spot supercells—entries strictly larger than every cell directly touching them.',
    coreIdea:
      'In a row or grid of numbers, a cell is called a supercell if its value is strictly greater than all of its immediate neighbours (left/right in a row, or up/down/left/right in a 2D table). Two touching cells can never both be supercells at the same time.',
    keyRuleTitle: 'Supercell Rule',
    keyRuleFormula: 'Cell > Every Direct Neighbour  ⇒  Supercell',
    realWorldConnection:
      'Weather maps highlight local peak temperatures and topographic maps mark mountain summits using the exact same "higher than every neighbour" idea.',
    workedExamples: [
      {
        id: 'ex-3-1-a',
        title: 'Spotting Supercells in a Row',
        problem: 'Identify all supercells in the row: [ 140 | 320 | 290 | 410 | 380 ].',
        steps: [
          'Check 140: its neighbour 320 is larger → not a supercell.',
          'Check 320: larger than 140 and 290 → Supercell!',
          'Check 290: smaller than both 320 and 410 → not a supercell.',
          'Check 410: larger than 290 and 380 → Supercell! Check 380: smaller than 410 → not a supercell.',
        ],
        finalAnswer: '2 supercells (320 and 410)',
        keyInsight: 'Always check both left and right neighbours (or only the one neighbour for end cells).',
      },
    ],
    quickCheckPrompt: 'Can two side-by-side cells in a row both be supercells?',
    quickCheckAnswer: 'No — if Cell A > Cell B, then Cell B cannot also be greater than Cell A.',
  },
  {
    id: '3.2',
    chapterId: 'ch-03',
    title: 'Patterns on the Number Line',
    summary:
      'Locate numbers precisely along scaled number lines by checking interval spacing and finding exact midpoints.',
    coreIdea:
      'A number line turns abstract numbers into distances. To read an unmarked tick cleanly, find the total gap between two labeled landmarks and divide by the number of equal steps between them.',
    keyRuleTitle: 'Midpoint Shortcut',
    keyRuleFormula: 'Midpoint of a and b = (a + b) ÷ 2',
    realWorldConnection:
      'Thermometers, measuring tapes, and highway kilometre markers all rely on reading equal intervals along a number line.',
    workedExamples: [
      {
        id: 'ex-3-2-a',
        title: 'Finding a Midpoint on a Scaled Line',
        problem: 'What number lies exactly halfway between 420 and 500?',
        steps: [
          'Find the total gap: 500 − 420 = 80.',
          'Half the gap is 80 ÷ 2 = 40.',
          'Add 40 to the lower landmark: 420 + 40 = 460 (check: (420 + 500) ÷ 2 = 460).',
        ],
        finalAnswer: '460',
        keyInsight: 'Verify your midpoint by checking that the distance to both ends is identical (40 each way).',
      },
    ],
    quickCheckPrompt: 'If 4 equal steps separate 200 and 240, how big is each step?',
    quickCheckAnswer: '10 units per step (40 ÷ 4 = 10).',
  },
  {
    id: '3.3',
    chapterId: 'ch-03',
    title: 'Palindromic Numbers and Digit Reversals',
    summary:
      'Discover mirror-symmetric numbers like 121 and 4774, and explore how reversing and adding digits builds palindromes.',
    coreIdea:
      'A palindromic number reads identically forwards and backwards (such as 88, 353, or 4774). Surprisingly, if you take almost any number, reverse its digits, and add the two numbers together, repeating this step soon lands on a palindrome.',
    keyRuleTitle: 'Reverse-and-Add Rule',
    keyRuleFormula: 'Number + Reversed Digits → Repeat until Symmetric',
    realWorldConnection:
      'Palindromic sequences appear in car odometer milestones (e.g., 12,321 km), digital clock times (12:21), and DNA base-pair symmetry in biology.',
    workedExamples: [
      {
        id: 'ex-3-3-a',
        title: 'Creating a Palindrome from 47',
        problem: 'Reverse the digits of 47 and add the result to 47. Is the sum a palindrome?',
        steps: [
          'Reverse the digits of 47 to obtain 74.',
          'Add: 47 + 74 = 121.',
          'Read 121 backwards: it is still 121 — a 3-digit palindrome!',
        ],
        finalAnswer: '121 (Yes, it is a palindrome)',
        keyInsight: 'Some numbers take 1 step, while others like 87 take several steps before turning palindromic.',
      },
    ],
    quickCheckPrompt: 'What is the smallest 3-digit palindromic number?',
    quickCheckAnswer: '101.',
  },
  {
    id: '3.4',
    chapterId: 'ch-03',
    title: 'The Magic Number of Kaprekar (6174)',
    summary:
      'Explore Indian mathematician D. R. Kaprekar’s famous 4-digit routine that always converges to 6174.',
    coreIdea:
      'Pick any 4-digit number where not all four digits are identical. Arrange its digits from largest to smallest (A) and smallest to largest (B), then compute A − B. Repeating this routine ALWAYS reaches 6174 in at most 7 steps—and once you hit 6174, 7641 − 1467 = 6174 forever!',
    keyRuleTitle: 'Kaprekar’s Routine',
    keyRuleFormula: 'Largest Arrangement − Smallest Arrangement  →  6174 (≤ 7 steps)',
    realWorldConnection:
      'Dattatreya Ramchandra Kaprekar (1905–1986), a schoolteacher in Devlali, Maharashtra, discovered this captivating constant in 1949 through joyful arithmetic exploration.',
    workedExamples: [
      {
        id: 'ex-3-4-a',
        title: 'Two Steps from 2514 to 6174',
        problem: 'Apply Kaprekar’s routine starting from 2514.',
        steps: [
          'Step 1: Largest = 5421, Smallest = 1245. Subtract: 5421 − 1245 = 4176.',
          'Step 2: Rearrange digits of 4176 → Largest = 7641, Smallest = 1467.',
          'Subtract: 7641 − 1467 = 6174 — Kaprekar’s constant reached in just 2 steps!',
        ],
        finalAnswer: '4176 → 6174',
        keyInsight: 'Try any 4-digit number in the Chapter 3 Interactive Lab to test Kaprekar’s routine live.',
      },
    ],
    quickCheckPrompt: 'What happens if you apply Kaprekar’s step to 6174 itself?',
    quickCheckAnswer: '7641 − 1467 = 6174 — it stays locked on 6174!',
  },
  {
    id: '3.5',
    chapterId: 'ch-03',
    title: 'Mental Estimation and Digit Puzzles',
    summary:
      'Use smart rounding to sanity-check calculations rapidly and solve place-value digit arrangement puzzles.',
    coreIdea:
      'Before doing a long calculation, rounding each number to a clean nearby ten or hundred tells you roughly what size your answer should be. Good estimation catches careless place-value slips immediately.',
    keyRuleTitle: 'Smart Estimation Check',
    keyRuleFormula: 'Round to Friendly Tens/Hundreds → Compute Mentally → Sanity Check',
    realWorldConnection:
      'When buying groceries or booking seats for a school trip, quick mental rounding tells you in seconds whether a bill looks reasonable.',
    workedExamples: [
      {
        id: 'ex-3-5-a',
        title: 'Estimating Auditorium Capacity',
        problem: 'An auditorium has 28 rows with 19 seats per row. Estimate total seats by rounding both numbers to the nearest ten.',
        steps: [
          'Round 28 to the nearest ten → 30.',
          'Round 19 to the nearest ten → 20.',
          'Multiply mentally: 30 × 20 = 600 seats (exact count is 532, close and slightly below 600 since both were rounded up).',
        ],
        finalAnswer: '600 seats (estimated)',
        keyInsight: 'Noticing whether you rounded up or down tells you whether the exact answer is slightly smaller or larger.',
      },
    ],
    quickCheckPrompt: 'Estimate 498 + 305 mentally by rounding to the nearest hundred.',
    quickCheckAnswer: '500 + 300 = 800 (exact sum is 803).',
  },
  {
    id: '3.6',
    chapterId: 'ch-03',
    title: 'The Collatz Conjecture Exploration',
    summary:
      'Investigate one of mathematics’ most famous unsolved puzzles using just two simple arithmetic rules.',
    coreIdea:
      'Start with any positive whole number. If it is even, divide it by 2. If it is odd, multiply by 3 and add 1. Repeat the rule on each new number. Every number ever tested by mathematicians eventually drops down to 1—yet nobody has proven why it works for ALL numbers!',
    keyRuleTitle: 'The Two Collatz Rules',
    keyRuleFormula: 'Even n → n ÷ 2   |   Odd n → 3n + 1',
    realWorldConnection:
      'The Collatz puzzle reminds students that mathematics is alive with open mysteries waiting for curious young thinkers to solve.',
    workedExamples: [
      {
        id: 'ex-3-6-a',
        title: 'Tracing the Collatz Path from 6',
        problem: 'Follow the Collatz rules starting from 6 until you reach 1.',
        steps: [
          '6 is even → 6 ÷ 2 = 3.',
          '3 is odd → 3 × 3 + 1 = 10.',
          '10 is even → 5; 5 is odd → 3 × 5 + 1 = 16.',
          'Now powers of 2 cascade down: 16 → 8 → 4 → 2 → 1!',
        ],
        finalAnswer: '6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1 (8 steps)',
        keyInsight: 'Once a Collatz sequence hits any power of 2 (like 16), it halves cleanly all the way to 1.',
      },
    ],
    quickCheckPrompt: 'What is the very next number after 7 in the Collatz sequence?',
    quickCheckAnswer: '22 (since 7 is odd: 3 × 7 + 1 = 22).',
  },
];

export const CHAPTER_3_CORE_QUIZ: AssessmentQuestion[] = [
  {
    id: 'ch03-q01',
    chapterId: 'ch-03',
    sectionId: '3.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A cell in a row is a supercell if its number is strictly larger than all neighbouring cells touching it. How many supercells are in the row below?',
    diagram: { type: 'supercell-row', values: [140, 320, 290, 410, 380] },
    options: ['1', '2', '3', '4'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '2',
    hint: 'Check each box one by one against the boxes directly to its left and right.',
    solutionSteps: [
      '320 is larger than both 140 and 290 → Supercell #1.',
      '410 is larger than both 290 and 380 → Supercell #2.',
      '140, 290, and 380 each have a larger neighbour, so there are exactly 2 supercells.',
    ],
    conceptSummary: 'Supercells strictly exceed every adjacent cell.',
    verificationRuleId: 'ch03-q01',
  },
  {
    id: 'ch03-q02',
    chapterId: 'ch-03',
    sectionId: '3.2',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'On a scaled number line, enter the number that lies exactly halfway between 420 and 500.',
    verifiedNumericAnswer: 460,
    verifiedAnswerDisplay: '460',
    hint: 'Find half the distance between 420 and 500, then add it to 420.',
    solutionSteps: [
      'Add the two endpoints: 420 + 500 = 920.',
      'Divide by 2 to find the exact midpoint: 920 ÷ 2 = 460.',
    ],
    conceptSummary: 'Midpoint formula on a number line: (a + b) ÷ 2.',
    verificationRuleId: 'ch03-q02',
  },
  {
    id: 'ch03-q03',
    chapterId: 'ch-03',
    sectionId: '3.3',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which of these 4-digit numbers is a palindrome?',
    options: ['4747', '4774', '4477', '7474'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '4774',
    hint: 'Read each number backwards from right to left and check which one stays unchanged.',
    solutionSteps: [
      '4747 reversed is 7474 (different).',
      '4774 reversed is 4774 (identical — a palindrome!).',
      '4477 reversed is 7744 and 7474 reversed is 4747.',
    ],
    conceptSummary: 'Palindromic numbers read identically forwards and backwards.',
    verificationRuleId: 'ch03-q03',
  },
  {
    id: 'ch03-q04',
    chapterId: 'ch-03',
    sectionId: '3.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Take the number 47, reverse its digits to form 74, and add the two numbers together. Enter the resulting palindrome.',
    verifiedNumericAnswer: 121,
    verifiedAnswerDisplay: '121',
    hint: 'Add 47 + 74 carefully, checking both ones and tens places.',
    solutionSteps: [
      'Reverse 47 to get 74.',
      'Add: 47 + 74 = 121.',
      '121 reads the same forwards and backwards.',
    ],
    conceptSummary: 'Reverse-and-add creates palindromic sums.',
    verificationRuleId: 'ch03-q04',
  },
  {
    id: 'ch03-q05',
    chapterId: 'ch-03',
    sectionId: '3.4',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In the first step of Kaprekar’s routine starting from 2514, subtract the smallest arrangement (1245) from the largest arrangement (5421). Enter the result of 5421 − 1245.',
    verifiedNumericAnswer: 4176,
    verifiedAnswerDisplay: '4176',
    hint: 'Subtract column by column from right to left, borrowing cleanly in the ones and tens places.',
    solutionSteps: [
      'Arrange digits of 2514: largest = 5421, smallest = 1245.',
      'Compute 5421 − 1245 = 4176.',
      'Verify by adding back: 4176 + 1245 = 5421.',
    ],
    conceptSummary: 'First subtraction step of Kaprekar’s 4-digit routine.',
    verificationRuleId: 'ch03-q05',
  },
  {
    id: 'ch03-q06',
    chapterId: 'ch-03',
    sectionId: '3.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Starting with any 4-digit number whose digits are not all the same, Kaprekar’s routine always settles at which famous constant?',
    options: ['1729', '4950', '6174', '9801'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '6174',
    hint: 'Rearrange the digits of this constant into 7641 − 1467 and see what returns itself.',
    solutionSteps: [
      'D. R. Kaprekar proved that every valid 4-digit starting number reaches 6174 in at most 7 steps.',
      'Check: 7641 − 1467 = 6174.',
    ],
    conceptSummary: '6174 is Kaprekar’s constant for 4-digit numbers.',
    verificationRuleId: 'ch03-q06',
  },
  {
    id: 'ch03-q07',
    chapterId: 'ch-03',
    sectionId: '3.5',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A school hall has 28 rows with 19 chairs in each row. Rounding both numbers to the nearest ten (30 × 20), what is the quick mental estimate of the total chairs?',
    options: ['400', '500', '600', '700'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '600',
    hint: 'Multiply 3 × 2 and attach the two zeros.',
    solutionSteps: [
      '28 rounds to 30 and 19 rounds to 20.',
      'Multiply: 30 × 20 = 600 chairs.',
    ],
    conceptSummary: 'Rounding factors to nearest tens gives a fast product estimate.',
    verificationRuleId: 'ch03-q07',
  },
  {
    id: 'ch03-q08',
    chapterId: 'ch-03',
    sectionId: '3.6',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In the Collatz sequence (even → divide by 2; odd → multiply by 3 and add 1), we trace 6 → 3 → 10 → 5 → ?. Enter the next number right after 5.',
    verifiedNumericAnswer: 16,
    verifiedAnswerDisplay: '16',
    hint: 'Since 5 is odd, apply the odd rule: 3 × 5 + 1.',
    solutionSteps: [
      'Check parity: 5 is an odd number.',
      'Apply the odd Collatz rule: 3 × 5 + 1 = 15 + 1 = 16.',
    ],
    conceptSummary: 'Collatz odd-number step computes 3n + 1.',
    verificationRuleId: 'ch03-q08',
  },
];

export const CHAPTER_3_BONUS_VERIFIED: AssessmentQuestion[] = [
  {
    id: 'ch03-b01',
    chapterId: 'ch-03',
    sectionId: '3.3',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'What is the smallest 3-digit palindromic number?',
    options: ['100', '101', '111', '121'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '101',
    hint: 'The first and last digits must match and be at least 1, while the middle digit can be 0.',
    solutionSteps: [
      '100 is not a palindrome because reversing it gives 001.',
      '101 reads 101 forwards and backwards, and no smaller 3-digit number does.',
    ],
    conceptSummary: '101 is the smallest 3-digit palindrome.',
    verificationRuleId: 'ch03-b01',
  },
  {
    id: 'ch03-b02',
    chapterId: 'ch-03',
    sectionId: '3.5',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'What is the largest 4-digit number that can be formed using the digits 3, 0, 8, and 5 each exactly once?',
    options: ['8503', '8530', '8350', '8053'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '8530',
    hint: 'Place the digits in strictly descending order from the thousands place to the ones place.',
    solutionSteps: [
      'Sort the digits from largest to smallest: 8, 5, 3, 0.',
      'Putting them in place-value order gives 8530.',
    ],
    conceptSummary: 'Descending digit order maximizes place value.',
    verificationRuleId: 'ch03-b02',
  },
];

export const CHAPTER_3_CONTENT: FullChapterContent = {
  summary: chapter3Summary,
  sections: CHAPTER_3_SECTIONS,
  coreQuizQuestions: CHAPTER_3_CORE_QUIZ,
  bonusVerifiedQuestions: CHAPTER_3_BONUS_VERIFIED,
  labId: 'ch-03-number-play-lab',
};
