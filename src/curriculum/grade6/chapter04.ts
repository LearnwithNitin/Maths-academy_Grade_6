import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';
import { GRADE_6_CHAPTERS } from './chaptersMeta';

const chapter4Summary = GRADE_6_CHAPTERS[3];

export const CHAPTER_4_SECTIONS: LessonSection[] = [
  {
    id: '4.1',
    chapterId: 'ch-04',
    title: 'Collecting and Organising Raw Data',
    summary:
      'Turn scattered survey answers into structured tables so patterns, totals, and comparisons stand out immediately.',
    coreIdea:
      'Raw data is simply a list of observations before they are sorted—like 30 students naming their favourite sport. Counting how many times each category appears gives its frequency, making questions easy to answer without recounting the whole list.',
    keyRuleTitle: 'Frequency Meaning',
    keyRuleFormula: 'Frequency = Number of times an item occurs in the dataset',
    realWorldConnection:
      'School librarians track how often each genre is borrowed so they know which shelves need more books next term.',
    workedExamples: [
      {
        id: 'ex-4-1-a',
        title: 'Checking Total Survey Responses',
        problem:
          'A class survey records favourite fruit counts: Mango = 12, Apple = 8, Banana = 6, Guava = 4. How many students took part?',
        steps: [
          'Add all individual category frequencies: 12 + 8 + 6 + 4.',
          'Group cleanly: (12 + 8) + (6 + 4) = 20 + 10 = 30 students.',
        ],
        finalAnswer: '30 students',
        keyInsight: 'The sum of all frequencies in a table must always match the total number of observations.',
      },
    ],
    quickCheckPrompt: 'If 3 students prefer Chess and 9 prefer Cricket, which sport has the higher frequency?',
    quickCheckAnswer: 'Cricket (frequency 9 vs. 3).',
  },
  {
    id: '4.2',
    chapterId: 'ch-04',
    title: 'Tally Marks and Frequency Tables',
    summary:
      'Record observations swiftly and accurately using 5-stroke tally bundles so counting large surveys never loses track.',
    coreIdea:
      'When counting live responses, draw four vertical strokes and slash across them on the fifth stroke to make a neat bundle of 5. At the end, skip-counting by 5s plus leftover single strokes turns tallies into exact frequencies in seconds.',
    keyRuleTitle: 'Tally Bundle Formula',
    keyRuleFormula: 'Total Frequency = (Complete 5-Bundles × 5) + Single Strokes',
    realWorldConnection:
      'Cricket scorers, wildlife counters, and classroom election volunteers use tally bundles to record events accurately in real time.',
    workedExamples: [
      {
        id: 'ex-4-2-a',
        title: 'Converting Tally Marks to Frequency',
        problem: 'A tally row shows 3 complete bundles of five plus 4 single strokes. What is the frequency?',
        steps: [
          'Multiply complete bundles by 5: 3 × 5 = 15.',
          'Add the 4 remaining single strokes: 15 + 4 = 19.',
        ],
        finalAnswer: '19',
        keyInsight: 'Grouping in fives cuts counting mistakes dramatically compared to long rows of single lines.',
      },
    ],
    quickCheckPrompt: 'How would you represent the number 13 using tally bundles?',
    quickCheckAnswer: '2 complete bundles of five (10) plus 3 single vertical strokes (10 + 3 = 13).',
  },
  {
    id: '4.3',
    chapterId: 'ch-04',
    title: 'Pictographs and Choosing Scale Keys',
    summary:
      'Represent larger numbers visually using repeated symbols paired with a clear scale key.',
    coreIdea:
      'Drawing 56 separate symbols is slow and cluttered. A pictograph solves this by declaring a key—for example, "1 symbol = 8 items"—so 56 items need just 7 crisp symbols. A half symbol represents exactly half the key value.',
    keyRuleTitle: 'Pictograph Calculation',
    keyRuleFormula: 'Quantity = (Full Symbols × Key) + (Half Symbol × Key ÷ 2)',
    realWorldConnection:
      'Infographics in newspapers and science posters use scaled icons so readers can compare hundreds or thousands of items at a glance.',
    workedExamples: [
      {
        id: 'ex-4-3-a',
        title: 'Reading a Half-Symbol Pictograph',
        problem: 'In a library pictograph where 1 book icon = 6 books, the Science row has 4 full icons and 1 half icon. How many Science books are there?',
        steps: [
          '4 full icons represent 4 × 6 = 24 books.',
          '1 half icon represents half of 6 = 3 books.',
          'Add them together: 24 + 3 = 27 books.',
        ],
        finalAnswer: '27 books',
        keyInsight: 'Always read the scale key first—never assume 1 picture equals 1 item!',
      },
    ],
    quickCheckPrompt: 'If 1 star = 10 points, how many stars represent 45 points?',
    quickCheckAnswer: '4 full stars (40) and 1 half star (5).',
  },
  {
    id: '4.4',
    chapterId: 'ch-04',
    title: 'Reading and Drawing Bar Graphs',
    summary:
      'Construct clean uniform-width bar graphs with sensible axis scales to compare quantities precisely.',
    coreIdea:
      'A bar graph displays categories along one axis and numbers along a uniformly scaled axis. Every bar MUST have the exact same width and equal spacing between bars so that height (or length) is the only thing communicating quantity.',
    keyRuleTitle: 'Bar Height & Scale',
    keyRuleFormula: 'Bar Height (in grid units) = Value ÷ Scale per Unit',
    realWorldConnection:
      'Monthly rainfall charts, exam score summaries, and electricity usage bills all rely on clean bar graphs.',
    workedExamples: [
      {
        id: 'ex-4-4-a',
        title: 'Choosing Bar Height on a Scaled Axis',
        problem: 'If a bar graph uses the vertical scale "1 unit = 5 students", how many units tall should a bar representing 35 students be?',
        steps: [
          'Divide the category value by the scale per unit: 35 ÷ 5 = 7.',
          'Draw the bar cleanly up to 7 grid units on the vertical axis.',
        ],
        finalAnswer: '7 units tall',
        keyInsight: 'Choose a scale (like 2, 5, or 10) that fits the largest value comfortably without squashing small bars.',
      },
    ],
    quickCheckPrompt: 'On a scale of 1 unit = 10 trees, what value does a bar 6 units tall represent?',
    quickCheckAnswer: '60 trees (6 × 10 = 60).',
  },
  {
    id: '4.5',
    chapterId: 'ch-04',
    title: 'Interpreting Trends and Comparisons',
    summary:
      'Go beyond reading single bars: compute totals, differences, highest/lowest values, and practical recommendations from charts.',
    coreIdea:
      'Graphs exist to answer real questions: Which option is most popular? By how much does the highest beat the lowest? What happens if one category increases next week? Careful chart reading turns numbers into smart decisions.',
    keyRuleTitle: 'Difference & Total Checks',
    keyRuleFormula: 'Difference = Larger Value − Smaller Value  |  Total = Sum of All Bars',
    realWorldConnection:
      'School clubs use attendance graphs to schedule larger rooms for high-demand activities and adjust timings for quieter days.',
    workedExamples: [
      {
        id: 'ex-4-5-a',
        title: 'Comparing Two Bars',
        problem: 'A sports bar graph shows Cricket = 18 students and Chess = 10 students. How many more students chose Cricket than Chess?',
        steps: [
          'Read both bars carefully: Cricket = 18, Chess = 10.',
          'Subtract to find the difference: 18 − 10 = 8 more students.',
        ],
        finalAnswer: '8 more students',
        keyInsight: '"How many more" always signals subtraction between the two category values.',
      },
    ],
    quickCheckPrompt: 'If Monday had 20 visitors and Tuesday had double that, how many visitors came across both days combined?',
    quickCheckAnswer: '60 visitors (20 + 40 = 60).',
  },
];

export const CHAPTER_4_CORE_QUIZ: AssessmentQuestion[] = [
  {
    id: 'ch04-q01',
    chapterId: 'ch-04',
    sectionId: '4.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'In a tally frequency table, a row has 3 complete bundles of five plus 4 single vertical strokes. What frequency does this show?',
    options: ['14', '17', '19', '23'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '19',
    hint: 'Each full tally bundle represents 5 observations.',
    solutionSteps: [
      '3 bundles of five equal 3 × 5 = 15.',
      'Add the 4 single strokes: 15 + 4 = 19.',
    ],
    conceptSummary: 'Tally count = (5 × bundles) + single strokes.',
    verificationRuleId: 'ch04-q01',
  },
  {
    id: 'ch04-q02',
    chapterId: 'ch-04',
    sectionId: '4.3',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In a library pictograph, 1 full book icon represents 6 books. If the Science shelf shows 4 full icons and 1 half icon, enter the total number of Science books.',
    verifiedNumericAnswer: 27,
    verifiedAnswerDisplay: '27',
    hint: 'Multiply 4 × 6 for the full icons, then add half of 6 for the half icon.',
    solutionSteps: [
      '4 full icons = 4 × 6 = 24 books.',
      '1 half icon = 6 ÷ 2 = 3 books.',
      'Total = 24 + 3 = 27 books.',
    ],
    conceptSummary: 'Half a pictograph symbol represents half the scale key.',
    verificationRuleId: 'ch04-q02',
  },
  {
    id: 'ch04-q03',
    chapterId: 'ch-04',
    sectionId: '4.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Look at the Grade 6 Sports Survey bar graph below. How many more students chose Cricket than Chess?',
    diagram: {
      type: 'bar-chart',
      title: 'Grade 6 Favourite Sport Survey',
      maxValue: 20,
      bars: [
        { label: 'Cricket', value: 18 },
        { label: 'Football', value: 14 },
        { label: 'Chess', value: 10 },
        { label: 'Athletics', value: 16 },
      ],
    },
    options: ['4', '6', '8', '10'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '8',
    hint: 'Read the values above Cricket and Chess, then find their difference.',
    solutionSteps: [
      'Cricket has 18 students and Chess has 10 students.',
      'Subtract: 18 − 10 = 8 more students.',
    ],
    conceptSummary: 'Comparing two bars by computing their difference.',
    verificationRuleId: 'ch04-q03',
  },
  {
    id: 'ch04-q04',
    chapterId: 'ch-04',
    sectionId: '4.4',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Using the same Grade 6 Sports Survey bar graph (Cricket: 18, Football: 14, Chess: 10, Athletics: 16), enter the total number of students surveyed.',
    diagram: {
      type: 'bar-chart',
      title: 'Grade 6 Favourite Sport Survey',
      maxValue: 20,
      bars: [
        { label: 'Cricket', value: 18 },
        { label: 'Football', value: 14 },
        { label: 'Chess', value: 10 },
        { label: 'Athletics', value: 16 },
      ],
    },
    verifiedNumericAnswer: 58,
    verifiedAnswerDisplay: '58',
    hint: 'Add all four bar heights together: 18 + 14 + 10 + 16.',
    solutionSteps: [
      'Group neatly: 14 + 16 = 30.',
      'Add the other two bars: 18 + 10 = 28.',
      'Total surveyed = 30 + 28 = 58 students.',
    ],
    conceptSummary: 'Total observations equal the sum of all bar values.',
    verificationRuleId: 'ch04-q04',
  },
  {
    id: 'ch04-q05',
    chapterId: 'ch-04',
    sectionId: '4.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A school eco-club draws a pictograph with the scale "1 leaf symbol = 8 saplings". How many full leaf symbols are needed to show 56 saplings?',
    verifiedNumericAnswer: 7,
    verifiedAnswerDisplay: '7',
    hint: 'Divide 56 saplings by 8 saplings per symbol.',
    solutionSteps: [
      'Each leaf symbol stands for 8 saplings.',
      'Divide: 56 ÷ 8 = 7 full leaf symbols.',
    ],
    conceptSummary: 'Number of symbols = total quantity ÷ scale key.',
    verificationRuleId: 'ch04-q05',
  },
  {
    id: 'ch04-q06',
    chapterId: 'ch-04',
    sectionId: '4.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'On a vertical bar graph with the scale "1 unit = 5 students", how many grid units tall should a bar representing 35 students be?',
    options: ['5 units', '6 units', '7 units', '8 units'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '7 units',
    hint: 'Divide 35 by 5.',
    solutionSteps: [
      'Each grid unit represents 5 students.',
      '35 ÷ 5 = 7 grid units tall.',
    ],
    conceptSummary: 'Divide category value by unit scale to find bar height.',
    verificationRuleId: 'ch04-q06',
  },
  {
    id: 'ch04-q07',
    chapterId: 'ch-04',
    sectionId: '4.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'In an organised table of quiz scores, what do we call the number of times a particular score appears in the dataset?',
    options: ['Scale key', 'Frequency', 'Axis width', 'Interval'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'Frequency',
    hint: 'This word literally means "how frequently" an observation occurs.',
    solutionSteps: [
      'Frequency counts how many times each distinct observation appears in collected data.',
      'Frequency tables pair each item with its tally marks and count.',
    ],
    conceptSummary: 'Frequency measures how often a value occurs in data.',
    verificationRuleId: 'ch04-q07',
  },
  {
    id: 'ch04-q08',
    chapterId: 'ch-04',
    sectionId: '4.5',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A school bookshop sold 24 notebooks on Monday, 30 on Tuesday, 18 on Wednesday, and 28 on Thursday. On Friday, it sold 12 more notebooks than on Wednesday. How many notebooks were sold on Friday?',
    verifiedNumericAnswer: 30,
    verifiedAnswerDisplay: '30',
    hint: 'Locate Wednesday’s count first, then add 12.',
    solutionSteps: [
      'Read Wednesday’s sales carefully: 18 notebooks.',
      'Add 12 for Friday: 18 + 12 = 30 notebooks.',
    ],
    conceptSummary: 'Extracting a specific entry and applying a comparative increase.',
    verificationRuleId: 'ch04-q08',
  },
];

export const CHAPTER_4_BONUS_VERIFIED: AssessmentQuestion[] = [
  {
    id: 'ch04-b01',
    chapterId: 'ch-04',
    sectionId: '4.2',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'How many complete 5-stroke tally bundles are used to represent the frequency 28?',
    options: ['4 bundles', '5 bundles', '6 bundles', '7 bundles'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '5 bundles',
    hint: 'Divide 28 by 5 and take the whole-number quotient.',
    solutionSteps: [
      '5 × 5 = 25, with 3 single strokes left over (25 + 3 = 28).',
      'Therefore there are exactly 5 complete bundles.',
    ],
    conceptSummary: 'Complete tally bundles equal floor(frequency ÷ 5).',
    verificationRuleId: 'ch04-b01',
  },
  {
    id: 'ch04-b02',
    chapterId: 'ch-04',
    sectionId: '4.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Why must all bars in a bar graph be drawn with equal width and equal spacing?',
    options: [
      'To use fewer colours on the page',
      'So that bar heights compare quantities fairly without visual distortion',
      'Because every bar must have the exact same height',
      'So that no vertical scale is needed',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'So that bar heights compare quantities fairly without visual distortion',
    hint: 'Think about what happens if one bar is twice as fat as another bar of the same height.',
    solutionSteps: [
      'Wider bars visually appear larger even if their heights are identical.',
      'Uniform bar width and spacing guarantee fair, honest visual comparisons.',
    ],
    conceptSummary: 'Uniform bar widths prevent misleading visual emphasis.',
    verificationRuleId: 'ch04-b02',
  },
];

export const CHAPTER_4_CONTENT: FullChapterContent = {
  summary: chapter4Summary,
  sections: CHAPTER_4_SECTIONS,
  coreQuizQuestions: CHAPTER_4_CORE_QUIZ,
  bonusVerifiedQuestions: CHAPTER_4_BONUS_VERIFIED,
  labId: 'ch-04-data-lab',
};
