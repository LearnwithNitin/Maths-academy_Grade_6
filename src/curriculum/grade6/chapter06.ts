import { GRADE_6_CHAPTERS } from './chaptersMeta';
import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';

const summary = GRADE_6_CHAPTERS.find((c) => c.id === 'ch-06')!;

const SECTIONS: LessonSection[] = [
  {
    id: '6.1',
    chapterId: 'ch-06',
    title: 'Perimeter of Closed Polygons',
    summary:
      'Perimeter is the total distance you walk when tracing once completely around the outer boundary of a closed flat figure.',
    coreIdea:
      'For any closed polygon—whether regular or irregular—its perimeter equals the sum of the lengths of all its outer sides. Interior lines or diagonals do not count toward the perimeter.',
    keyRuleTitle: 'Boundary Sum Principle',
    keyRuleFormula: 'Perimeter = sum of all outer side lengths (measured in cm, m, or km)',
    realWorldConnection:
      'Farmers buy fencing wire for fields, tailors measure lace for tablecloths, and carpenters order wooden framing strips using perimeter.',
    workedExamples: [
      {
        id: 'ex-6-1-a',
        title: 'Irregular Garden Fence',
        problem:
          'A triangular vegetable patch has sides measuring 7 m, 9 m, and 11 m. How much fencing is needed to enclose it once?',
        steps: [
          'List all three boundary lengths: 7 m, 9 m, and 11 m.',
          'Add them together: 7 + 9 + 11 = 27.',
          'Attach the unit of length: 27 m.',
        ],
        finalAnswer: '27 m',
        keyInsight: 'Always check that every side uses the same unit before adding.',
      },
    ],
    quickCheckPrompt: 'What is the perimeter of a four-sided plot with sides 5 m, 8 m, 6 m, and 9 m?',
    quickCheckAnswer: '28 m (5 + 8 + 6 + 9 = 28).',
  },
  {
    id: '6.2',
    chapterId: 'ch-06',
    title: 'Perimeter of Rectangles, Squares, and Regular Shapes',
    summary:
      'When sides repeat in predictable ways, shortcuts turn long additions into clean multiplication formulas.',
    coreIdea:
      'A rectangle has two equal lengths and two equal breadths, so its perimeter is 2 × (length + breadth). A regular polygon with n equal sides of length s has perimeter n × s—meaning a square has perimeter 4 × s and an equilateral triangle has perimeter 3 × s.',
    keyRuleTitle: 'Shortcut Perimeter Formulas',
    keyRuleFormula: 'Rectangle: 2 × (l + b)  |  Square: 4 × s  |  Regular n-gon: n × s',
    realWorldConnection:
      'Running tracks around rectangular school grounds and decorative borders on square floor tiles use these shortcuts daily.',
    workedExamples: [
      {
        id: 'ex-6-2-a',
        title: 'Two Laps Around a Rectangular Park',
        problem:
          'A rectangular park is 35 m long and 20 m wide. How far does Meera walk if she completes 2 full rounds along its boundary?',
        steps: [
          'Find one round (perimeter): 2 × (35 + 20) = 2 × 55 = 110 m.',
          'Multiply by 2 for two rounds: 2 × 110 = 220 m.',
        ],
        finalAnswer: '220 m',
        keyInsight: 'Adding length and breadth first, then doubling, is faster and less error-prone than adding four separate numbers.',
      },
    ],
    quickCheckPrompt: 'A regular hexagon has perimeter 42 cm. What is the length of one side?',
    quickCheckAnswer: '7 cm (since 42 ÷ 6 = 7).',
  },
  {
    id: '6.3',
    chapterId: 'ch-06',
    title: 'Area by Counting Unit Squares on Grids',
    summary:
      'Area measures the amount of flat surface enclosed inside a closed boundary, counted in square units like cm² or m².',
    coreIdea:
      'On unit square paper, every full square inside a figure contributes 1 sq unit. Remarkably, two shapes can have the exact same perimeter yet completely different areas—for example, a 1 × 5 rectangle and a 3 × 3 square both have perimeter 12, but their areas are 5 and 9 sq units!',
    keyRuleTitle: 'Perimeter vs. Area Distinction',
    keyRuleFormula: 'Perimeter = boundary length (units)  |  Area = surface covered (sq units)',
    realWorldConnection:
      'Floor tilers, wall painters, and solar-panel installers measure surface area in square metres rather than boundary length.',
    workedExamples: [
      {
        id: 'ex-6-3-a',
        title: 'Same Perimeter, Different Area',
        problem:
          'Compare a rectangle of 6 cm × 2 cm with a square of side 4 cm. Which has the larger area?',
        steps: [
          'Check perimeters: Rectangle = 2 × (6 + 2) = 16 cm; Square = 4 × 4 = 16 cm (same perimeter!).',
          'Check areas: Rectangle = 6 × 2 = 12 sq cm; Square = 4 × 4 = 16 sq cm.',
          'The 4 cm × 4 cm square encloses 4 sq cm more surface.',
        ],
        finalAnswer: 'The 4 cm square (16 sq cm vs 12 sq cm)',
        keyInsight: 'Among all rectangles with a fixed perimeter, the square encloses the largest possible area.',
      },
    ],
    quickCheckPrompt: 'If a figure covers 11 full unit squares and 4 exact half squares on a grid, what is its area?',
    quickCheckAnswer: '13 sq units (11 + 4 × 0.5 = 13).',
  },
  {
    id: '6.4',
    chapterId: 'ch-06',
    title: 'Area of Rectangles and Squares',
    summary:
      'Unit squares inside a rectangle line up into neat rows and columns, giving an instant multiplication rule.',
    coreIdea:
      'A rectangle with length l units and breadth b units holds b rows of l unit squares, so Area = l × b. If you know the area and one side, divide to find the missing side: breadth = Area ÷ length.',
    keyRuleTitle: 'Rectangle & Square Area Formulas',
    keyRuleFormula: 'Area of Rectangle = l × b  |  Area of Square = side × side (s²)',
    realWorldConnection:
      'Calculating carpet size for a bedroom, checking how many square tiles fit a courtyard, or sizing a poster board all rely on l × b.',
    workedExamples: [
      {
        id: 'ex-6-4-a',
        title: 'Finding Missing Breadth',
        problem:
          'A rectangular chalkboard has an area of 72 sq m and a length of 9 m. Find its breadth and perimeter.',
        steps: [
          'Use breadth = Area ÷ length: 72 ÷ 9 = 8 m.',
          'Compute perimeter: 2 × (9 + 8) = 2 × 17 = 34 m.',
        ],
        finalAnswer: 'Breadth = 8 m, Perimeter = 34 m',
        keyInsight: 'Keep units sharp: area is in sq m (m²), while length, breadth, and perimeter are in m.',
      },
    ],
    quickCheckPrompt: 'How many 1 m × 1 m square tiles are needed to cover a hallway 12 m long and 4 m wide?',
    quickCheckAnswer: '48 tiles (12 × 4 = 48 sq m).',
  },
  {
    id: '6.5',
    chapterId: 'ch-06',
    title: 'Area of Right-Angled Triangles via Halving',
    summary:
      'Every diagonal of a rectangle slices it into two identical right-angled triangles—revealing the triangle area rule visually.',
    coreIdea:
      'Since a rectangle of base b and height h has area b × h, cutting it along its diagonal creates two congruent right-angled triangles, each with exact area equal to half of the rectangle: ½ × b × h.',
    keyRuleTitle: 'Diagonal Halving Rule',
    keyRuleFormula: 'Area of Right-Angled Triangle = (base × height) ÷ 2',
    realWorldConnection:
      'Triangular roof gables, folded paper flags, and diagonal garden beds are measured directly by halving their enclosing rectangles.',
    workedExamples: [
      {
        id: 'ex-6-5-a',
        title: 'Triangular Craft Pennant',
        problem:
          'A rectangular sheet of chart paper is 10 cm wide and 6 cm tall. It is cut cleanly along one diagonal into two right-angled triangles. What is the area of one triangle?',
        steps: [
          'Find the area of the full rectangle: 10 × 6 = 60 sq cm.',
          'Divide by 2 because the diagonal splits the rectangle into two equal halves: 60 ÷ 2 = 30 sq cm.',
        ],
        finalAnswer: '30 sq cm',
        keyInsight: 'You can even find areas of complex polygons by splitting them into rectangles and right-angled triangles.',
      },
    ],
    quickCheckPrompt: 'What is the area of a right-angled triangle with base 8 cm and height 5 cm?',
    quickCheckAnswer: '20 sq cm ((8 × 5) ÷ 2 = 20).',
  },
];

const CORE_QUIZ_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch06-q01',
    chapterId: 'ch-06',
    sectionId: '6.1',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A four-sided courtyard has boundary sides measuring 12 m, 9 m, 15 m, and 10 m. What is its perimeter in metres?',
    verifiedNumericAnswer: 46,
    verifiedAnswerDisplay: '46',
    hint: 'Add all four outer side lengths together.',
    solutionSteps: [
      'Perimeter of any polygon is the sum of all its outer sides.',
      '12 + 9 = 21; 21 + 15 = 36; 36 + 10 = 46.',
      'Therefore, the perimeter is 46 m.',
    ],
    conceptSummary: 'Perimeter of an irregular polygon',
    verificationRuleId: 'ch06-q01',
  },
  {
    id: 'ch06-q02',
    chapterId: 'ch-06',
    sectionId: '6.2',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Look at the blueprint rectangle below (length 9 cm, breadth 5 cm). What is its perimeter in centimetres?',
    diagram: { type: 'rectangle-grid', width: 9, height: 5, unit: 'cm' },
    verifiedNumericAnswer: 28,
    verifiedAnswerDisplay: '28',
    hint: 'Use the rectangle perimeter shortcut: 2 × (length + breadth).',
    solutionSteps: [
      'Add length and breadth: 9 + 5 = 14 cm.',
      'Double the sum to account for all four sides: 2 × 14 = 28 cm.',
    ],
    conceptSummary: 'Perimeter of a rectangle',
    verificationRuleId: 'ch06-q02',
  },
  {
    id: 'ch06-q03',
    chapterId: 'ch-06',
    sectionId: '6.2',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A regular pentagon (5 equal sides) has a total perimeter of 65 cm. What is the length of one side in centimetres?',
    verifiedNumericAnswer: 13,
    verifiedAnswerDisplay: '13',
    hint: 'Divide the total perimeter equally among the 5 sides.',
    solutionSteps: [
      'For a regular pentagon, Perimeter = 5 × side.',
      'Solve for one side: 65 ÷ 5 = 13 cm.',
    ],
    conceptSummary: 'Side length of a regular polygon',
    verificationRuleId: 'ch06-q03',
  },
  {
    id: 'ch06-q04',
    chapterId: 'ch-06',
    sectionId: '6.4',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A classroom noticeboard is 14 cm long and 8 cm wide. What is its area in square centimetres?',
    verifiedNumericAnswer: 112,
    verifiedAnswerDisplay: '112',
    hint: 'Multiply length by breadth.',
    solutionSteps: [
      'Area of a rectangle = length × breadth.',
      '14 × 8 = (10 × 8) + (4 × 8) = 80 + 32 = 112 sq cm.',
    ],
    conceptSummary: 'Area of a rectangle',
    verificationRuleId: 'ch06-q04',
  },
  {
    id: 'ch06-q05',
    chapterId: 'ch-06',
    sectionId: '6.4',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A square tiled plaza has a perimeter of 36 m. What is the area of this square plaza in square metres?',
    verifiedNumericAnswer: 81,
    verifiedAnswerDisplay: '81',
    hint: 'First divide the perimeter by 4 to get the side length, then multiply side × side.',
    solutionSteps: [
      'Find one side of the square: side = 36 ÷ 4 = 9 m.',
      'Calculate area = side × side = 9 × 9 = 81 sq m.',
    ],
    conceptSummary: 'Connecting perimeter and area of a square',
    verificationRuleId: 'ch06-q05',
  },
  {
    id: 'ch06-q06',
    chapterId: 'ch-06',
    sectionId: '6.4',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A rectangular flowerbed has an area of 96 sq m and a length of 12 m. What is its breadth in metres?',
    verifiedNumericAnswer: 8,
    verifiedAnswerDisplay: '8',
    hint: 'Breadth = Area ÷ Length.',
    solutionSteps: [
      'Since Area = length × breadth, we have 96 = 12 × breadth.',
      'Divide 96 by 12: 96 ÷ 12 = 8 m.',
    ],
    conceptSummary: 'Finding missing dimension from area',
    verificationRuleId: 'ch06-q06',
  },
  {
    id: 'ch06-q07',
    chapterId: 'ch-06',
    sectionId: '6.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'The 8 cm × 5 cm rectangle below is sliced along its diagonal to form the shaded right-angled triangle. What is the area of the shaded triangle in sq cm?',
    diagram: { type: 'rectangle-grid', width: 8, height: 5, unit: 'cm', showDiagonal: true },
    verifiedNumericAnswer: 20,
    verifiedAnswerDisplay: '20',
    hint: 'Find the full rectangle area (8 × 5) and take exactly half.',
    solutionSteps: [
      'Full rectangle area = 8 × 5 = 40 sq cm.',
      'The diagonal divides the rectangle into two identical right-angled triangles.',
      'Area of one triangle = 40 ÷ 2 = 20 sq cm.',
    ],
    conceptSummary: 'Area of right-angled triangle by halving',
    verificationRuleId: 'ch06-q07',
  },
  {
    id: 'ch06-q08',
    chapterId: 'ch-06',
    sectionId: '6.3',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Two rectangles each have a perimeter of 20 cm: Rectangle A is 8 cm × 2 cm and Rectangle B is 6 cm × 4 cm. Which statement is mathematically true?',
    options: [
      'Both have the same area because their perimeters are equal',
      'Rectangle B has 8 sq cm more area than Rectangle A',
      'Rectangle A has a larger area than Rectangle B',
      'Rectangle B has a smaller perimeter than Rectangle A',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'Rectangle B has 8 sq cm more area than Rectangle A',
    hint: 'Calculate both areas separately (8 × 2 and 6 × 4) and compare them.',
    solutionSteps: [
      'Area of Rectangle A = 8 × 2 = 16 sq cm.',
      'Area of Rectangle B = 6 × 4 = 24 sq cm.',
      'Difference = 24 − 16 = 8 sq cm, so Rectangle B encloses 8 sq cm more area.',
    ],
    conceptSummary: 'Comparing areas of equal-perimeter shapes',
    verificationRuleId: 'ch06-q08',
  },
];

const BONUS_VERIFIED_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch06-b01',
    chapterId: 'ch-06',
    sectionId: '6.2',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A rectangular sports court is 24 m long and 16 m wide. If a runner jogs 3 complete laps around its boundary, how many metres do they cover in total?',
    verifiedNumericAnswer: 240,
    verifiedAnswerDisplay: '240',
    hint: 'Find 1 lap using 2 × (24 + 16), then multiply by 3.',
    solutionSteps: [
      'One lap (perimeter) = 2 × (24 + 16) = 2 × 40 = 80 m.',
      'Three complete laps = 3 × 80 = 240 m.',
    ],
    conceptSummary: 'Multi-lap perimeter calculation',
    verificationRuleId: 'ch06-b01',
  },
  {
    id: 'ch06-b02',
    chapterId: 'ch-06',
    sectionId: '6.4',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A rectangular hall is 10 m long and 6 m wide. How many square floor tiles of side 2 m are needed to cover the hall completely with no gaps?',
    verifiedNumericAnswer: 15,
    verifiedAnswerDisplay: '15',
    hint: 'Divide the hall’s area (10 × 6) by the area of one 2 m × 2 m tile.',
    solutionSteps: [
      'Area of the hall = 10 × 6 = 60 sq m.',
      'Area of one square tile = 2 × 2 = 4 sq m.',
      'Number of tiles needed = 60 ÷ 4 = 15 tiles.',
    ],
    conceptSummary: 'Tiling using area division',
    verificationRuleId: 'ch06-b02',
  },
];

export const CHAPTER_6_CONTENT: FullChapterContent = {
  summary,
  sections: SECTIONS,
  coreQuizQuestions: CORE_QUIZ_QUESTIONS,
  bonusVerifiedQuestions: BONUS_VERIFIED_QUESTIONS,
  labId: 'ch-06-perimeter-area-lab',
};
