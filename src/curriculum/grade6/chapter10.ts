import { GRADE_6_CHAPTERS } from './chaptersMeta';
import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';

const summary = GRADE_6_CHAPTERS.find((c) => c.id === 'ch-10')!;

const SECTIONS: LessonSection[] = [
  {
    id: '10.1',
    chapterId: 'ch-10',
    title: 'Why We Need Numbers Below Zero',
    summary:
      'Whole numbers stop at 0—but real life goes below ground, below freezing, and below sea level, requiring negative numbers.',
    coreIdea:
      'When we extend the whole numbers (0, 1, 2, 3, …) to the opposite side of zero, we obtain negative numbers (−1, −2, −3, …). Together, negative numbers, zero, and positive numbers form the set of Integers. Zero itself is neither positive nor negative.',
    keyRuleTitle: 'The Complete Set of Integers',
    keyRuleFormula: '… −4, −3, −2, −1, 0, +1, +2, +3, +4 …  (0 is the neutral reference)',
    realWorldConnection:
      'Winter temperatures in Ladakh (−12°C), underground metro parking floors (−2), ocean depths below sea level (−300 m), and bank debits all use negative numbers.',
    workedExamples: [
      {
        id: 'ex-10-1-a',
        title: 'Representing Opposite Directions',
        problem:
          'If sea level is 0 m, write integers for (a) a mountain peak 450 m above sea level and (b) a coral reef 25 m below sea level.',
        steps: [
          'Above sea level is positive: +450 m.',
          'Below sea level is negative: −25 m.',
        ],
        finalAnswer: '+450 m and −25 m',
        keyInsight: 'Every positive integer +n has an exact opposite (additive inverse) −n such that (+n) + (−n) = 0.',
      },
    ],
    quickCheckPrompt: 'What is the opposite (additive inverse) of −17?',
    quickCheckAnswer: '+17 (because −17 + 17 = 0).',
  },
  {
    id: '10.2',
    chapterId: 'ch-10',
    title: 'Zero as a Reference Point (Elevator Model)',
    summary:
      'A multi-storey building with above-ground floors and underground basement levels turns integer addition into effortless lift rides.',
    coreIdea:
      'Set the Ground Floor as 0. Pressing a positive button (+k) sends the lift k floors UP; pressing a negative button (−k) sends it k floors DOWN. The Target Floor is simply: Starting Floor + Button Press.',
    keyRuleTitle: 'Elevator Movement Equation',
    keyRuleFormula: 'Target Floor = Starting Floor + Movement (+ for UP, − for DOWN)',
    realWorldConnection:
      'Building elevators mark basement parking levels as B1 (−1), B2 (−2) and upper floors as +1, +2, +3.',
    workedExamples: [
      {
        id: 'ex-10-2-a',
        title: 'Crossing Zero in an Elevator',
        problem:
          'You enter the lift on Floor +3 and press (−5) to go down 5 floors. Which floor do you reach?',
        steps: [
          'Going down 3 floors from +3 brings you to Ground Floor 0.',
          'You still have 2 more floors to go down below 0: 0 → −1 → −2.',
          'So (+3) + (−5) = −2 (Basement Level 2).',
        ],
        finalAnswer: 'Floor −2',
        keyInsight: 'Zero acts like a stepping stone—split your move into reaching 0 first, then continuing past 0!',
      },
    ],
    quickCheckPrompt: 'If the lift starts at Basement −4 and moves up by +6 floors, which floor does it reach?',
    quickCheckAnswer: 'Floor +2 (4 floors up to reach 0, then 2 more floors up to +2).',
  },
  {
    id: '10.3',
    chapterId: 'ch-10',
    title: 'Positive and Negative Tokens (Zero Pairs)',
    summary:
      'Pairing one positive token (+1) with one negative token (−1) cancels both out to zero—making integer arithmetic concrete and visual.',
    coreIdea:
      'Since (+1) + (−1) = 0, any matched pair of one positive token and one negative token forms a Zero Pair that can be removed (or added!) without changing the total value. Whatever unmatched tokens remain give the exact sum.',
    keyRuleTitle: 'Zero-Pair Cancellation Rule',
    keyRuleFormula: 'One (+1) token + One (−1) token = 0 (Zero Pair)',
    realWorldConnection:
      'Earned reward points (+1) cancelling penalty deductions (−1), or positive and negative electric charges balancing to neutral zero.',
    workedExamples: [
      {
        id: 'ex-10-3-a',
        title: 'Cancelling Tokens for (+4) + (−7)',
        problem: 'Use positive and negative tokens to evaluate (+4) + (−7).',
        steps: [
          'Place 4 positive tokens (+ + + +) and 7 negative tokens (− − − − − − −).',
          'Match 4 positive tokens with 4 negative tokens to cancel 4 zero pairs.',
          'Count what remains: 3 unmatched negative tokens, which equals −3.',
        ],
        finalAnswer: '−3',
        keyInsight: 'Adding zero pairs never changes a value, which is also the secret behind subtracting negative numbers!',
      },
    ],
    quickCheckPrompt: 'You have 8 positive tokens and 5 negative tokens. After cancelling all zero pairs, what value remains?',
    quickCheckAnswer: '+3 (3 positive tokens left over).',
  },
  {
    id: '10.4',
    chapterId: 'ch-10',
    title: 'Ordering and Comparing Integers on the Number Line',
    summary:
      'On a standard horizontal number line, numbers ALWAYS grow larger as you move right—even on the negative side!',
    coreIdea:
      'Every positive number is greater than 0, and 0 is greater than every negative number. Between two negative numbers, the one closer to 0 (further to the right) is GREATER: for example, −2 > −9, just as −2°C is warmer than −9°C.',
    keyRuleTitle: 'Right-Is-Greater Rule',
    keyRuleFormula: 'On the number line: left < right  (so −9 < −2 < 0 < +2 < +9)',
    realWorldConnection:
      'Weather reports comparing −3°C in Shimla vs −15°C in Drass show clearly why −3 is higher (warmer) than −15.',
    workedExamples: [
      {
        id: 'ex-10-4-a',
        title: 'Ordering Mixed Integers',
        problem: 'Arrange the integers −6, +4, −1, 0, −10 from smallest to largest.',
        steps: [
          'Start with the leftmost negative numbers: −10 is farthest left, then −6, then −1.',
          'Next comes 0, followed by positive +4.',
          'Ascending order: −10 < −6 < −1 < 0 < +4.',
        ],
        finalAnswer: '−10, −6, −1, 0, +4',
        keyInsight: 'For negative numbers, a larger digit value after the minus sign means a SMALLER number.',
      },
    ],
    quickCheckPrompt: 'Which is greater: −12 or −4?',
    quickCheckAnswer: '−4 (it lies to the right of −12 on the number line).',
  },
  {
    id: '10.5',
    chapterId: 'ch-10',
    title: 'Adding and Subtracting Integers Intuitively',
    summary:
      'Subtracting an integer means finding the movement needed to travel from the second number to the first—or adding its opposite!',
    coreIdea:
      'To compute a − b, ask: "What movement takes you from floor b to floor a?" Equivalently, subtracting any integer is identical to adding its opposite: a − b = a + (−b). That is why subtracting a negative turns into moving UP (adding a positive): a − (−k) = a + k!',
    keyRuleTitle: 'Subtraction as Adding the Opposite',
    keyRuleFormula: 'a − b = a + (−b)  |  a − (−k) = a + k',
    realWorldConnection:
      'Finding the temperature rise from −5°C to +4°C is (+4) − (−5) = +9°C—a climb of 9 degrees!',
    workedExamples: [
      {
        id: 'ex-10-5-a',
        title: 'Subtracting a Negative Integer',
        problem: 'Evaluate (−3) − (−8) using both the elevator model and the opposite rule.',
        steps: [
          'Elevator question: What move takes you from Floor −8 to Floor −3? Moving UP 5 floors (+5)!',
          'Opposite rule check: (−3) − (−8) = (−3) + (+8) = +5.',
        ],
        finalAnswer: '+5',
        keyInsight: 'Removing negative debt tokens (−) makes your total value go UP!',
      },
    ],
    quickCheckPrompt: 'What is (−6) + (−5)?',
    quickCheckAnswer: '−11 (starting at −6 and stepping 5 more units left).',
  },
];

const CORE_QUIZ_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch10-q01',
    chapterId: 'ch-10',
    sectionId: '10.2',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Look at the number line below. An elevator starts at Floor +2 and moves DOWN by 5 floors. Which floor number does it reach? (Type a negative sign like -3 if below zero.)',
    diagram: { type: 'integer-line', min: -6, max: 6, highlights: [2, 0] },
    verifiedNumericAnswer: -3,
    verifiedAnswerDisplay: '-3',
    hint: 'Start at +2 and count 5 steps to the left across 0.',
    solutionSteps: [
      'Moving down 2 floors from +2 brings the elevator to Ground Floor 0.',
      'Moving down the remaining 3 floors reaches −3.',
      'So (+2) + (−5) = −3.',
    ],
    conceptSummary: 'Crossing zero on the elevator/number line',
    verificationRuleId: 'ch10-q01',
  },
  {
    id: 'ch10-q02',
    chapterId: 'ch-10',
    sectionId: '10.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Compare the two negative integers −8 and −3. Which statement is mathematically correct?',
    options: [
      '-8 is greater because 8 is larger than 3',
      '-3 is greater because it lies to the right of -8 on the number line',
      '-8 and -3 are equal in value',
      'Negative numbers cannot be compared',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '-3 is greater because it lies to the right of -8 on the number line',
    hint: 'On a horizontal number line, numbers always increase as you move toward the right.',
    solutionSteps: [
      'Moving rightward along the number line: −8, −7, −6, −5, −4, −3, −2, −1, 0.',
      'Because −3 sits to the right of −8 (closer to 0), we have −3 > −8.',
    ],
    conceptSummary: 'Comparing negative integers',
    verificationRuleId: 'ch10-q02',
  },
  {
    id: 'ch10-q03',
    chapterId: 'ch-10',
    sectionId: '10.3',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A tray holds 5 positive tokens (+1 each) and 9 negative tokens (−1 each). After cancelling all zero pairs, what integer value remains?',
    verifiedNumericAnswer: -4,
    verifiedAnswerDisplay: '-4',
    hint: 'Cancel 5 positive tokens with 5 negative tokens; count how many negative tokens remain.',
    solutionSteps: [
      '5 positive tokens cancel 5 negative tokens into 5 zero pairs (value 0).',
      'That leaves 9 − 5 = 4 unmatched negative tokens.',
      'Therefore, the remaining value is −4.',
    ],
    conceptSummary: 'Token zero-pair cancellation',
    verificationRuleId: 'ch10-q03',
  },
  {
    id: 'ch10-q04',
    chapterId: 'ch-10',
    sectionId: '10.1',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'At dawn in Leh, the temperature was −6°C. By afternoon, the temperature rose by 11°C. What was the afternoon temperature in °C?',
    verifiedNumericAnswer: 5,
    verifiedAnswerDisplay: '5',
    hint: 'Add +11 to −6: first rise 6 degrees to reach 0°C, then rise the remaining 5 degrees.',
    solutionSteps: [
      'Start at −6°C and add +11°C.',
      'Rising 6°C brings the temperature to 0°C; rising the remaining 5°C brings it to +5°C.',
      'So (−6) + (+11) = 5°C.',
    ],
    conceptSummary: 'Real-world temperature change across zero',
    verificationRuleId: 'ch10-q04',
  },
  {
    id: 'ch10-q05',
    chapterId: 'ch-10',
    sectionId: '10.5',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Evaluate: (−7) + (+12).',
    verifiedNumericAnswer: 5,
    verifiedAnswerDisplay: '5',
    hint: 'Cancel 7 zero pairs from 12 positive and 7 negative tokens.',
    solutionSteps: [
      'Start at −7 on the number line and jump 12 units to the right.',
      '7 units right reaches 0; 5 more units right lands on +5.',
    ],
    conceptSummary: 'Adding a positive integer to a negative integer',
    verificationRuleId: 'ch10-q05',
  },
  {
    id: 'ch10-q06',
    chapterId: 'ch-10',
    sectionId: '10.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Evaluate: (−4) + (−9).',
    verifiedNumericAnswer: -13,
    verifiedAnswerDisplay: '-13',
    hint: 'Combine 4 negative tokens with 9 more negative tokens—nothing cancels!',
    solutionSteps: [
      'Both integers are negative, so we combine 4 negative tokens and 9 negative tokens.',
      '4 + 9 = 13 negative tokens in total, giving −13.',
    ],
    conceptSummary: 'Adding two negative integers',
    verificationRuleId: 'ch10-q06',
  },
  {
    id: 'ch10-q07',
    chapterId: 'ch-10',
    sectionId: '10.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Evaluate: 3 − 10.',
    verifiedNumericAnswer: -7,
    verifiedAnswerDisplay: '-7',
    hint: 'Rewrite 3 − 10 as (+3) + (−10), or start at +3 and step 10 units left.',
    solutionSteps: [
      'Start at +3 and move 10 units to the left.',
      '3 units left reaches 0; the remaining 7 units left reach −7.',
    ],
    conceptSummary: 'Subtracting a larger integer from a smaller one',
    verificationRuleId: 'ch10-q07',
  },
  {
    id: 'ch10-q08',
    chapterId: 'ch-10',
    sectionId: '10.5',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'Evaluate: (−5) − (−8).',
    verifiedNumericAnswer: 3,
    verifiedAnswerDisplay: '3',
    hint: 'Subtracting (−8) is the same as adding its opposite (+8).',
    solutionSteps: [
      'Use the opposite rule: subtracting (−8) equals adding (+8).',
      '(−5) − (−8) = (−5) + (+8) = +3.',
      'Elevator check: going from Floor −8 to Floor −5 requires moving UP 3 floors (+3).',
    ],
    conceptSummary: 'Subtracting a negative integer',
    verificationRuleId: 'ch10-q08',
  },
];

const BONUS_VERIFIED_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch10-b01',
    chapterId: 'ch-10',
    sectionId: '10.4',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'What is the ONLY integer that lies strictly between −2 and 0 on the number line?',
    verifiedNumericAnswer: -1,
    verifiedAnswerDisplay: '-1',
    hint: 'List consecutive integers moving right from −2 toward 0.',
    solutionSteps: [
      'Moving one unit right from −2 lands on −1.',
      'Moving one more unit right lands on 0, so −1 is the only integer strictly between −2 and 0.',
    ],
    conceptSummary: 'Consecutive integers near zero',
    verificationRuleId: 'ch10-b01',
  },
  {
    id: 'ch10-b02',
    chapterId: 'ch-10',
    sectionId: '10.1',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A research submarine cruises at an elevation of −180 m (180 m below sea level). It then ascends 65 m toward the surface. What is its new elevation in metres?',
    verifiedNumericAnswer: -115,
    verifiedAnswerDisplay: '-115',
    hint: 'Ascending means adding +65 to −180.',
    solutionSteps: [
      'Compute (−180) + (+65).',
      'Since 180 − 65 = 115 and the submarine is still below sea level, the new elevation is −115 m.',
    ],
    conceptSummary: 'Elevation changes below sea level',
    verificationRuleId: 'ch10-b02',
  },
];

export const CHAPTER_10_CONTENT: FullChapterContent = {
  summary,
  sections: SECTIONS,
  coreQuizQuestions: CORE_QUIZ_QUESTIONS,
  bonusVerifiedQuestions: BONUS_VERIFIED_QUESTIONS,
  labId: 'ch-10-integers-lab',
};
