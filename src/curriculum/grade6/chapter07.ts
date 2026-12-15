import { GRADE_6_CHAPTERS } from './chaptersMeta';
import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';

const summary = GRADE_6_CHAPTERS.find((c) => c.id === 'ch-07')!;

const SECTIONS: LessonSection[] = [
  {
    id: '7.1',
    chapterId: 'ch-07',
    title: 'Fractional Units and Equal Sharing',
    summary:
      'A fraction describes equal parts of a whole or collection using a fractional unit like 1/4 or 1/5.',
    coreIdea:
      'In a fraction a/b, the bottom number (denominator b) tells how many equal parts make one whole, while the top number (numerator a) counts how many of those equal fractional units (1/b) you have.',
    keyRuleTitle: 'Fractional Unit Meaning',
    keyRuleFormula: 'a/b = a copies of the unit fraction (1/b), where parts are strictly equal',
    realWorldConnection:
      'Sharing rotis equally among friends, measuring 3/4 cup of milk in cooking, or reading quarter-hour intervals on a clock all rely on fractional units.',
    workedExamples: [
      {
        id: 'ex-7-1-a',
        title: 'Sharing Chikki Bars Equally',
        problem:
          'Three identical peanut chikki bars are shared equally among 5 friends. What fraction of a whole bar does each friend get?',
        steps: [
          'Divide each of the 3 bars into 5 equal pieces (each piece is 1/5 of a bar).',
          'Each friend receives 1 piece from each bar, giving 3 pieces of size 1/5.',
          'Write as a fraction: 3/5 of a bar.',
        ],
        finalAnswer: '3/5 of a bar',
        keyInsight: 'Equal sharing of a wholes among b people always gives the fraction a/b.',
      },
    ],
    quickCheckPrompt: 'How many fractional units of size 1/8 are inside 5/8?',
    quickCheckAnswer: '5 units of size 1/8.',
  },
  {
    id: '7.2',
    chapterId: 'ch-07',
    title: 'Fractions as Numbers on the Number Line',
    summary:
      'Fractions are not just pieces of pie—they are exact numbers with fixed positions between whole numbers on the number line.',
    coreIdea:
      'To locate a/b on the number line, divide every unit interval (from 0 to 1, 1 to 2, and so on) into b equal sub-intervals. Starting at 0, jump a steps to the right.',
    keyRuleTitle: 'Number-Line Partition Rule',
    keyRuleFormula: 'Denominator = equal steps per unit  |  Numerator = total jumps from 0',
    realWorldConnection:
      'Precision rulers marked in halves, quarters, and eighths—or millimetres as tenths of a centimetre—are fraction number lines.',
    workedExamples: [
      {
        id: 'ex-7-2-a',
        title: 'Locating 7/4 on the Number Line',
        problem: 'Between which two consecutive whole numbers does 7/4 lie?',
        steps: [
          'Since 1 whole = 4/4 and 2 wholes = 8/4, compare 7/4 with 4/4 and 8/4.',
          'Because 4/4 < 7/4 < 8/4, the fraction 7/4 lies between 1 and 2.',
          'Specifically, it is 3 quarter-steps past 1 (1 3/4).',
        ],
        finalAnswer: 'Between 1 and 2 (three-quarters past 1)',
        keyInsight: 'Whenever numerator > denominator, the fraction sits past 1 on the number line.',
      },
    ],
    quickCheckPrompt: 'On a number line divided into fifths, how many steps from 0 is the number 2?',
    quickCheckAnswer: '10 steps (because 2 = 10/5).',
  },
  {
    id: '7.3',
    chapterId: 'ch-07',
    title: 'Mixed Fractions and Improper Fractions',
    summary:
      'Numbers greater than 1 can be written either as a single improper fraction or as a whole number plus a proper fraction.',
    coreIdea:
      'To convert a mixed fraction w a/b into an improper fraction, turn the w wholes into w × b parts and add a: (w × b + a)/b. To convert back, divide numerator by denominator: quotient is the whole part and remainder is the new numerator.',
    keyRuleTitle: 'Mixed ↔ Improper Conversion',
    keyRuleFormula: 'w a/b = (w × b + a) / b',
    realWorldConnection:
      'Recipes write 2 1/2 cups of flour instead of 5/2 cups, while carpentry blueprints often convert mixed inches into improper quarters for quick calculation.',
    workedExamples: [
      {
        id: 'ex-7-3-a',
        title: 'Converting 17/5 to a Mixed Fraction',
        problem: 'Express the improper fraction 17/5 as a mixed fraction.',
        steps: [
          'Divide 17 by 5: 5 goes into 17 three full times (3 × 5 = 15) with remainder 2.',
          'Write the whole part (3) alongside the leftover fifths (2/5).',
        ],
        finalAnswer: '3 2/5',
        keyInsight: 'Check your work backwards: (3 × 5 + 2) / 5 = 17/5.',
      },
    ],
    quickCheckPrompt: 'Write the mixed fraction 4 2/3 as an improper fraction.',
    quickCheckAnswer: '14/3 (since 4 × 3 + 2 = 14).',
  },
  {
    id: '7.4',
    chapterId: 'ch-07',
    title: 'Equivalent Fractions and Simplest Form',
    summary:
      'Splitting each piece into smaller equal sub-pieces changes the numbers in a fraction without changing its value.',
    coreIdea:
      'Multiplying or dividing both numerator and denominator by the same non-zero number creates an equivalent fraction located at the exact same point on the number line. A fraction is in simplest (lowest) form when its numerator and denominator are co-prime (GCD = 1).',
    keyRuleTitle: 'Equivalence & Simplest Form',
    keyRuleFormula: 'a/b = (a × k)/(b × k)  |  Divide both by GCD(a, b) for simplest form',
    realWorldConnection:
      'Half an hour (1/2) is identical to 30/60 of an hour, and 50/100 of a rupee equals 1/2 of a rupee.',
    workedExamples: [
      {
        id: 'ex-7-4-a',
        title: 'Reducing 24/36 to Simplest Form',
        problem: 'Write 24/36 in its simplest form.',
        steps: [
          'Find the greatest common divisor (GCD) of 24 and 36, which is 12.',
          'Divide numerator and denominator by 12: 24 ÷ 12 = 2 and 36 ÷ 12 = 3.',
          'Since 2 and 3 share no common factor other than 1, 2/3 is the simplest form.',
        ],
        finalAnswer: '2/3',
        keyInsight: 'You can also divide in smaller steps (÷2, ÷2, ÷3) and you will always reach the same simplest form.',
      },
    ],
    quickCheckPrompt: 'Find the missing numerator: 3/5 = ?/20.',
    quickCheckAnswer: '12 (multiply both 3 and 5 by 4).',
  },
  {
    id: '7.5',
    chapterId: 'ch-07',
    title: 'Comparing and Ordering Fractions',
    summary:
      'Comparing fractions is effortless once they share either the same denominator or the same numerator.',
    coreIdea:
      'With the same denominator, the larger numerator is larger (5/8 > 3/8). With the same numerator, the smaller denominator means bigger pieces (1/3 > 1/5). For unlike fractions, rewrite both using equivalent fractions with a common denominator.',
    keyRuleTitle: 'Common-Unit Comparison',
    keyRuleFormula: 'Convert unlike fractions to a common denominator before comparing',
    realWorldConnection:
      'Comparing battery levels, sports win ratios, or wrench sizes in a workshop requires ordering unlike fractions accurately.',
    workedExamples: [
      {
        id: 'ex-7-5-a',
        title: 'Comparing 5/6 and 7/9',
        problem: 'Which fraction is larger: 5/6 or 7/9?',
        steps: [
          'Find the least common multiple of denominators 6 and 9: LCM(6, 9) = 18.',
          'Convert both to eighteenths: 5/6 = 15/18 and 7/9 = 14/18.',
          'Compare numerators: 15/18 > 14/18, so 5/6 > 7/9.',
        ],
        finalAnswer: '5/6 is larger',
        keyInsight: 'Never compare unlike fractions by looking only at the numerators or only at the denominators.',
      },
    ],
    quickCheckPrompt: 'Which is larger: 2/7 or 2/5?',
    quickCheckAnswer: '2/5 (same numerator 2, and fifths are larger pieces than sevenths).',
  },
  {
    id: '7.6',
    chapterId: 'ch-07',
    title: 'Addition and Subtraction (Brahmagupta’s Method)',
    summary:
      'Over 1,400 years ago, Indian mathematician Brahmagupta explained how to add and subtract fractions by expressing them in the same fractional unit.',
    coreIdea:
      'You can only add or subtract counts of the same fractional unit! First convert both fractions into equivalent fractions with a common denominator, then add or subtract their numerators while keeping the common denominator unchanged, and simplify the result.',
    keyRuleTitle: 'Brahmagupta’s Common-Unit Rule',
    keyRuleFormula: 'a/b ± c/d → convert to common denominator m, then add/subtract numerators',
    realWorldConnection:
      'Combining 1/2 km of jogging and 3/4 km of walking or subtracting 1/3 litre of juice poured from a 5/6 litre jug uses this exact method.',
    workedExamples: [
      {
        id: 'ex-7-6-a',
        title: 'Adding Unlike Fractions',
        problem: 'Compute 2/3 + 1/4 using Brahmagupta’s method.',
        steps: [
          'Choose a common denominator for 3 and 4: LCM(3, 4) = 12.',
          'Rewrite each fraction in twelfths: 2/3 = 8/12 and 1/4 = 3/12.',
          'Add the numerators: (8 + 3)/12 = 11/12.',
        ],
        finalAnswer: '11/12',
        keyInsight: 'Never add denominators together! 2/3 + 1/4 is NOT 3/7.',
      },
    ],
    quickCheckPrompt: 'Compute 5/6 − 1/3 in simplest form.',
    quickCheckAnswer: '1/2 (5/6 − 2/6 = 3/6 = 1/2).',
  },
];

const CORE_QUIZ_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch07-q01',
    chapterId: 'ch-07',
    sectionId: '7.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Look at the fraction strip below. Which fraction represents the shaded gold portion in simplest form?',
    diagram: { type: 'fraction-strip', numerator: 6, denominator: 8, label: '6 shaded of 8 equal parts' },
    options: ['2/3', '3/4', '4/5', '5/8'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '3/4',
    hint: 'Count the shaded parts (6 out of 8), then divide both numbers by 2.',
    solutionSteps: [
      'The strip shows 6 shaded parts out of 8 equal parts, which is 6/8.',
      'Divide numerator and denominator by their GCD (2): 6 ÷ 2 = 3 and 8 ÷ 2 = 4.',
      'In simplest form, 6/8 = 3/4.',
    ],
    conceptSummary: 'Reading and simplifying visual fractions',
    verificationRuleId: 'ch07-q01',
  },
  {
    id: 'ch07-q02',
    chapterId: 'ch-07',
    sectionId: '7.3',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Convert the mixed fraction 3 2/5 into an improper fraction.',
    options: ['11/5', '15/5', '17/5', '19/5'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '17/5',
    hint: 'Multiply the whole number (3) by the denominator (5), then add the numerator (2).',
    solutionSteps: [
      '3 wholes equal 3 × 5 = 15 fifths.',
      'Add the extra 2 fifths: 15 + 2 = 17 fifths.',
      'So 3 2/5 = 17/5.',
    ],
    conceptSummary: 'Mixed to improper fraction conversion',
    verificationRuleId: 'ch07-q02',
  },
  {
    id: 'ch07-q03',
    chapterId: 'ch-07',
    sectionId: '7.3',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which mixed fraction is equal to the improper fraction 23/4?',
    options: ['5 1/4', '5 3/4', '6 1/4', '4 3/4'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '5 3/4',
    hint: 'Divide 23 by 4 to find the whole number quotient and the remainder.',
    solutionSteps: [
      '23 ÷ 4 gives quotient 5 (since 5 × 4 = 20) and remainder 3.',
      'Write as whole number plus leftover fourths: 5 3/4.',
    ],
    conceptSummary: 'Improper to mixed fraction conversion',
    verificationRuleId: 'ch07-q03',
  },
  {
    id: 'ch07-q04',
    chapterId: 'ch-07',
    sectionId: '7.4',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Find the missing numerator that makes these two fractions equivalent: 4/7 = ?/28.',
    verifiedNumericAnswer: 16,
    verifiedAnswerDisplay: '16',
    hint: 'Notice what 7 was multiplied by to reach 28, then multiply 4 by the same number.',
    solutionSteps: [
      'The denominator increased from 7 to 28, which is a factor of 4 (7 × 4 = 28).',
      'Multiply the numerator by 4 as well: 4 × 4 = 16.',
      'So 4/7 = 16/28.',
    ],
    conceptSummary: 'Building equivalent fractions',
    verificationRuleId: 'ch07-q04',
  },
  {
    id: 'ch07-q05',
    chapterId: 'ch-07',
    sectionId: '7.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'What is the simplest (lowest) form of the fraction 18/24?',
    options: ['9/12', '3/4', '2/3', '6/8'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '3/4',
    hint: 'Divide both 18 and 24 by their greatest common divisor (6).',
    solutionSteps: [
      'The greatest common divisor of 18 and 24 is 6.',
      '18 ÷ 6 = 3 and 24 ÷ 6 = 4.',
      'Since 3 and 4 are co-prime, 3/4 is the simplest form.',
    ],
    conceptSummary: 'Reducing a fraction to simplest form',
    verificationRuleId: 'ch07-q05',
  },
  {
    id: 'ch07-q06',
    chapterId: 'ch-07',
    sectionId: '7.5',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which of the following fractions is the LARGEST?',
    options: ['3/5', '7/10', '2/3', '11/20'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '7/10',
    hint: 'Convert all four fractions to a common denominator of 60 and compare their numerators.',
    solutionSteps: [
      'Using common denominator 60: 3/5 = 36/60, 7/10 = 42/60, 2/3 = 40/60, and 11/20 = 33/60.',
      'The largest numerator is 42, which belongs to 7/10.',
    ],
    conceptSummary: 'Comparing unlike fractions',
    verificationRuleId: 'ch07-q06',
  },
  {
    id: 'ch07-q07',
    chapterId: 'ch-07',
    sectionId: '7.6',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Use Brahmagupta’s method to compute 2/3 + 1/6 and write the answer in simplest form.',
    options: ['3/9', '5/6', '4/6', '7/6'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '5/6',
    hint: 'Rewrite 2/3 as sixths (4/6) before adding 1/6.',
    solutionSteps: [
      'Convert 2/3 to sixths: 2/3 = 4/6.',
      'Add the numerators with common denominator 6: 4/6 + 1/6 = 5/6.',
      '5 and 6 share no common factor > 1, so 5/6 is already in simplest form.',
    ],
    conceptSummary: 'Adding unlike fractions',
    verificationRuleId: 'ch07-q07',
  },
  {
    id: 'ch07-q08',
    chapterId: 'ch-07',
    sectionId: '7.6',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'A water bottle held 5/6 litre of water. Aarav drank 1/4 litre after football practice. How much water remains in the bottle?',
    options: ['4/2 litre', '7/12 litre', '2/3 litre', '1/2 litre'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '7/12 litre',
    hint: 'Convert both 5/6 and 1/4 into twelfths (LCM of 6 and 4 is 12), then subtract.',
    solutionSteps: [
      'LCM(6, 4) = 12.',
      'Rewrite in twelfths: 5/6 = 10/12 and 1/4 = 3/12.',
      'Subtract numerators: 10/12 − 3/12 = 7/12 litre.',
      'Watch out: subtracting tops and bottoms separately gives (5 − 1)/(6 − 4) = 4/2 = 2 litres, more than the bottle ever held, so that method cannot be right.',
    ],
    conceptSummary: 'Subtracting unlike fractions in a word problem',
    verificationRuleId: 'ch07-q08',
  },
];

const BONUS_VERIFIED_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch07-b01',
    chapterId: 'ch-07',
    sectionId: '7.2',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'How many fractional units of size 1/6 together make the whole number 3?',
    verifiedNumericAnswer: 18,
    verifiedAnswerDisplay: '18',
    hint: '1 whole equals 6 sixths, so multiply 6 by 3.',
    solutionSteps: [
      'Each whole unit contains 6 sixths (6/6 = 1).',
      'Therefore, 3 wholes contain 3 × 6 = 18 sixths (18/6 = 3).',
    ],
    conceptSummary: 'Whole numbers as fractions',
    verificationRuleId: 'ch07-b01',
  },
  {
    id: 'ch07-b02',
    chapterId: 'ch-07',
    sectionId: '7.6',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Calculate 3/4 + 2/5 and express the sum as a mixed fraction.',
    options: ['1 3/20', '1 1/9', '1 5/20', '1 7/20'],
    correctOptionIndex: 0,
    verifiedAnswerDisplay: '1 3/20',
    hint: 'Use common denominator 20: 3/4 = 15/20 and 2/5 = 8/20.',
    solutionSteps: [
      'LCM(4, 5) = 20. Rewrite: 3/4 = 15/20 and 2/5 = 8/20.',
      'Add numerators: 15/20 + 8/20 = 23/20.',
      'Convert improper fraction to mixed fraction: 23 ÷ 20 = 1 remainder 3, giving 1 3/20.',
    ],
    conceptSummary: 'Adding fractions with mixed-number sum',
    verificationRuleId: 'ch07-b02',
  },
];

export const CHAPTER_7_CONTENT: FullChapterContent = {
  summary,
  sections: SECTIONS,
  coreQuizQuestions: CORE_QUIZ_QUESTIONS,
  bonusVerifiedQuestions: BONUS_VERIFIED_QUESTIONS,
  labId: 'ch-07-fractions-lab',
};
