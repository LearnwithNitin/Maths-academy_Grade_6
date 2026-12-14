import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';
import { GRADE_6_CHAPTERS } from './chaptersMeta';

const chapter1Summary = GRADE_6_CHAPTERS[0];

export const CHAPTER_1_SECTIONS: LessonSection[] = [
  {
    id: '1.1',
    chapterId: 'ch-01',
    title: 'What is Mathematics?',
    summary:
      'Mathematics is the study of patterns—spotting regularities in numbers, shapes, and nature, and explaining why they happen.',
    coreIdea:
      'Whenever you notice something repeating or growing in a predictable way—like ripples on a pond, petals on a flower, or tiles on a floor—you are thinking like a mathematician. Discovering a pattern lets us predict future steps without counting every single item one by one.',
    keyRuleTitle: 'The Pattern-Finder Habit',
    keyRuleFormula: 'Observe → Describe the Rule → Test → Predict',
    realWorldConnection:
      'Calendars repeat every 7 days, musical rhythms follow beat cycles, and architects use repeating geometric grids to design strong bridges and domes.',
    workedExamples: [
      {
        id: 'ex-1-1-a',
        title: 'Predicting a Festival Lamp Display',
        problem:
          'A courtyard arranges clay lamps in rows: Row 1 has 4 lamps, Row 2 has 7 lamps, Row 3 has 10 lamps. How many lamps will Row 6 have?',
        steps: [
          'Compare consecutive rows: 7 − 4 = 3 and 10 − 7 = 3. Each new row adds 3 lamps.',
          'Write the rule: Row n has 4 + 3 × (n − 1) lamps.',
          'Substitute n = 6: 4 + 3 × 5 = 4 + 15 = 19 lamps.',
        ],
        finalAnswer: '19 lamps',
        keyInsight: 'Finding a constant jump (+3) turns counting into a fast multiplication shortcut.',
      },
    ],
    quickCheckPrompt: 'If a bus arrives every 15 minutes starting at 8:00 AM, when is the 4th bus?',
    quickCheckAnswer: '8:45 AM (8:00, 8:15, 8:30, 8:45 — three 15-minute intervals after 8:00).',
  },
  {
    id: '1.2',
    chapterId: 'ch-01',
    title: 'Patterns in Numbers',
    summary:
      'Meet the famous families of number sequences—odd, even, triangular, square, cube, powers of 2, and Virahanka numbers.',
    coreIdea:
      'A number sequence is an ordered list governed by a clear rule. Some sequences grow by adding a fixed step (like odd numbers: +2), some grow by increasing steps (triangular numbers: +2, +3, +4...), and others grow by multiplying (powers of 2: ×2) or adding previous terms (Virahanka numbers: 1, 2, 3, 5, 8, 13...).',
    keyRuleTitle: 'Core Grade 6 Sequences',
    keyRuleFormula:
      'Odd: 2n − 1  |  Triangular: n(n+1)/2  |  Square: n²  |  Powers of 2: 2ⁿ⁻¹',
    realWorldConnection:
      'Indian scholar Virahanka studied the sequence 1, 2, 3, 5, 8, 13... centuries ago while counting rhythmic poetry beats; today the same sequence appears in sunflower spirals and pine cones.',
    workedExamples: [
      {
        id: 'ex-1-2-a',
        title: 'Extending the Virahanka–Fibonacci Sequence',
        problem:
          'In the sequence 1, 2, 3, 5, 8, 13, 21, ..., find the next two numbers.',
        steps: [
          'Check how each term is built: 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21.',
          'Add the last two terms to get the 8th term: 13 + 21 = 34.',
          'Add the new last two terms to get the 9th term: 21 + 34 = 55.',
        ],
        finalAnswer: '34 and 55',
        keyInsight: 'Not all patterns add a fixed number—some patterns build each term from earlier terms.',
      },
      {
        id: 'ex-1-2-b',
        title: 'Finding a Distant Term in Powers of 2',
        problem:
          'A paper-folding activity doubles the number of sections on each fold: 1, 2, 4, 8, 16, ... How many sections appear at the 7th term?',
        steps: [
          'Notice each term is double the previous term (×2).',
          'Continue cleanly: 5th = 16, 6th = 16 × 2 = 32, 7th = 32 × 2 = 64.',
          'Verify with powers: 2⁶ = 64.',
        ],
        finalAnswer: '64 sections',
        keyInsight: 'Doubling sequences grow much faster than sequences that add a constant number.',
      },
    ],
    quickCheckPrompt: 'What is the difference between consecutive square numbers: 1, 4, 9, 16, 25?',
    quickCheckAnswer: '3, 5, 7, 9 — the differences are consecutive odd numbers!',
  },
  {
    id: '1.3',
    chapterId: 'ch-01',
    title: 'Visualising Number Sequences',
    summary:
      'Numbers come alive when arranged as dots: triangles, squares, hexagons, and 3D cubes reveal why sequences have geometric names.',
    coreIdea:
      'Why do we call 1, 3, 6, 10 "triangular numbers" and 1, 4, 9, 16 "square numbers"? Because those exact counts of dots pack neatly into equilateral triangles and crisp squares! Drawing dot layouts lets your eyes verify numerical patterns instantly.',
    keyRuleTitle: 'Geometric Dot Totals',
    keyRuleFormula: 'Tₙ = 1 + 2 + … + n = n(n+1)/2   |   Square: n × n   |   Cube: n × n × n',
    realWorldConnection:
      'Bowling pins (10 pins = T₄) and billiard racks (15 balls = T₅) use triangular packing because each row sits snugly in the gaps of the row behind it.',
    workedExamples: [
      {
        id: 'ex-1-3-a',
        title: 'Building the 6th Triangular Number',
        problem:
          'A fruit seller stacks oranges in a flat triangle with 6 rows: 1 on top, then 2, 3, 4, 5, and 6 on the bottom row. How many oranges are there in total?',
        steps: [
          'Write the row-by-row sum: 1 + 2 + 3 + 4 + 5 + 6.',
          'Pair opposite ends cleanly: (1 + 6) + (2 + 5) + (3 + 4) = 7 + 7 + 7.',
          'Multiply: 3 × 7 = 21 oranges. Formula check: 6 × 7 ÷ 2 = 21.',
        ],
        finalAnswer: '21 oranges',
        keyInsight: 'Pairing first and last rows explains why the formula n(n + 1) ÷ 2 always works.',
      },
    ],
    quickCheckPrompt: 'How many unit cubes make a solid 4 × 4 × 4 cube?',
    quickCheckAnswer: '64 unit cubes (4 × 4 × 4 = 64).',
  },
  {
    id: '1.4',
    chapterId: 'ch-01',
    title: 'Relations Among Number Sequences',
    summary:
      'Different number families interlock like puzzle pieces: odd sums build squares, and two neighbouring triangles fuse into a square.',
    coreIdea:
      'One of the greatest joys in mathematics is discovering hidden bridges between two different sequences. Adding consecutive odd numbers from 1 always lands on a square number, and placing two consecutive triangular dot arrays back-to-back forms an exact n × n square grid.',
    keyRuleTitle: 'Three Landmark Identities',
    keyRuleFormula: '1 + 3 + … + (2n−1) = n²   |   Tₙ₋₁ + Tₙ = n²   |   1+2+…+n+…+1 = n²',
    realWorldConnection:
      'Floor tilers expand a square patio one border at a time: expanding a 3 × 3 square into a 4 × 4 square adds an L-shaped border of 7 tiles—the 4th odd number!',
    workedExamples: [
      {
        id: 'ex-1-4-a',
        title: 'Adding Odd Numbers Without Slow Addition',
        problem: 'Find the sum of the first 8 odd numbers: 1 + 3 + 5 + 7 + 9 + 11 + 13 + 15.',
        steps: [
          'Count how many consecutive odd numbers starting from 1 are listed: there are 8 odd numbers.',
          'Use the square-border identity: the sum of the first n odd numbers equals n².',
          'Compute 8² = 8 × 8 = 64.',
        ],
        finalAnswer: '64',
        keyInsight: 'Each odd number wraps around the previous square like an L-shaped frame.',
      },
      {
        id: 'ex-1-4-b',
        title: 'Combining Two Consecutive Triangular Numbers',
        problem: 'Add the 5th triangular number (15) and the 6th triangular number (21).',
        steps: [
          'Add directly: 15 + 21 = 36.',
          'Notice 36 = 6 × 6 = 6², which matches the larger triangle’s size (n = 6).',
          'Visually, flipping T₅ upside-down next to T₆ completes a 6 × 6 square.',
        ],
        finalAnswer: '36 (which is 6²)',
        keyInsight: 'Try the Sequence Relations Proof inside the Interactive Lab to see this fusion live.',
      },
    ],
    quickCheckPrompt: 'What is 1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1?',
    quickCheckAnswer: '25 (the peak is 5, and 5² = 25).',
  },
  {
    id: '1.5',
    chapterId: 'ch-01',
    title: 'Patterns in Shapes',
    summary:
      'Shapes also form ordered sequences—regular polygons gaining one side at a time, nested triangles, and repeating geometric lattices.',
    coreIdea:
      'Just as numbers grow by a rule, geometric figures can grow by adding sides, stacking identical copies, or subdividing edges. Observing what stays constant and what changes at each step helps us describe shape sequences clearly.',
    keyRuleTitle: 'Regular Polygon Progression',
    keyRuleFormula: 'Term 1: Triangle (3) → Term 2: Square (4) → Term n: (n + 2) sides',
    realWorldConnection:
      'Honeycombs use repeating hexagons to cover space without gaps, while textile weavers and temple stone carvers combine growing polygons into balanced friezes.',
    workedExamples: [
      {
        id: 'ex-1-5-a',
        title: 'Predicting a Regular Polygon’s Sides',
        problem:
          'Starting with an equilateral triangle as Shape 1, then a square as Shape 2, and a regular pentagon as Shape 3, how many sides and corners does Shape 7 have?',
        steps: [
          'Compare the shape number n with its side count: n = 1 → 3 sides, n = 2 → 4 sides, n = 3 → 5 sides.',
          'Notice the rule: sides = n + 2.',
          'For Shape 7: 7 + 2 = 9 sides (a regular nonagon) and 9 corners.',
        ],
        finalAnswer: '9 sides and 9 corners',
        keyInsight: 'Every regular polygon has the exact same number of corners (vertices) as sides.',
      },
    ],
    quickCheckPrompt: 'If Shape 1 is a triangle (3 sides), which shape number is a regular hexagon (6 sides)?',
    quickCheckAnswer: 'Shape 4 (since 4 + 2 = 6 sides).',
  },
  {
    id: '1.6',
    chapterId: 'ch-01',
    title: 'Relation to Number Sequences',
    summary:
      'Counting sides, small triangles, or matchsticks inside growing shapes uncovers the exact number sequences we studied earlier.',
    coreIdea:
      'Shape patterns and number patterns are two views of the same mathematical idea. When you count the small triangles inside a growing triangular mosaic, you get square numbers (1, 4, 9, 16...). When you build connected squares from straws, you get an add-3 sequence (4, 7, 10, 13...).',
    keyRuleTitle: 'Bridge from Geometry to Numbers',
    keyRuleFormula:
      'Stacked Triangles: n²   |   Connected Matchstick Squares: 3n + 1',
    realWorldConnection:
      'Engineers count trusses and struts in growing bridge spans using exact shape-to-number rules so they can order the right quantity of steel beams before construction begins.',
    workedExamples: [
      {
        id: 'ex-1-6-a',
        title: 'Counting Straws in Connected Squares',
        problem:
          'One square needs 4 straws. Two squares sharing a side need 7 straws. Three connected squares need 10 straws. How many straws are needed for 6 connected squares?',
        steps: [
          'Start with 1 left vertical straw, then notice each square adds a "C" shape of 3 straws (top, bottom, right).',
          'Write the rule for n squares: Total straws = 1 + 3 × n = 3n + 1.',
          'Check for n = 1, 2, 3: 4, 7, 10 — matches perfectly!',
          'Substitute n = 6: 3 × 6 + 1 = 18 + 1 = 19 straws.',
        ],
        finalAnswer: '19 straws',
        keyInsight: 'Breaking a visual pattern into a starting piece (+1) plus repeating units (+3 each) reveals the formula immediately.',
      },
    ],
    quickCheckPrompt: 'In a stacked mosaic of small triangles (1, 4, 9, 16, ...), how many small triangles are in Stage 6?',
    quickCheckAnswer: '36 small triangles (6² = 36).',
  },
];

/**
 * 12 Curated, Independently Verified Core Questions for Chapter 1 (2 per section 1.1–1.6).
 * Every single answer is verified programmatically in src/curriculum/mathVerifier.ts.
 */
export const CHAPTER_1_CORE_QUIZ: AssessmentQuestion[] = [
  {
    id: 'ch01-q01',
    chapterId: 'ch-01',
    sectionId: '1.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A staircase display places 4 lantern pots on Step 1, 7 pots on Step 2, and 10 pots on Step 3. If the pattern continues with the same increase each step, how many lantern pots are on Step 5?',
    options: ['13', '15', '16', '19'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '16',
    hint: 'Find how many pots are added from one step to the next, then extend to Step 4 and Step 5.',
    solutionSteps: [
      'Find the step difference: 7 − 4 = 3 and 10 − 7 = 3.',
      'Step 4 has 10 + 3 = 13 pots.',
      'Step 5 has 13 + 3 = 16 pots (check: 4 + 4 × 3 = 16).',
    ],
    conceptSummary: 'Constant-difference growth rule: add 3 each step.',
    verificationRuleId: 'ch01-q01',
  },
  {
    id: 'ch01-q02',
    chapterId: 'ch-01',
    sectionId: '1.1',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A school Maths Puzzle Corner opens every 4th day starting on Day 2 (Days 2, 6, 10, 14, ...). On which of the following days will the Puzzle Corner be open?',
    options: ['Day 22', 'Day 24', 'Day 25', 'Day 28'],
    correctOptionIndex: 0,
    verifiedAnswerDisplay: 'Day 22',
    hint: 'Subtract 2 from each choice and check which result divides evenly by 4.',
    solutionSteps: [
      'The open days follow the rule: 2 + 4 × k (where k = 0, 1, 2, ...).',
      'List the next terms after 14: 14 + 4 = 18, then 18 + 4 = 22, then 22 + 4 = 26.',
      'Among the choices, only Day 22 lies in the sequence.',
    ],
    conceptSummary: 'Repeating interval pattern starting from an offset.',
    verificationRuleId: 'ch01-q02',
  },
  {
    id: 'ch01-q03',
    chapterId: 'ch-01',
    sectionId: '1.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A digital tile canvas doubles its number of squares at every zoom level: 1, 2, 4, 8, 16, ... What is the 7th number in this sequence?',
    options: ['32', '48', '64', '128'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '64',
    hint: 'Multiply the 5th term (16) by 2 twice—once for the 6th term and once for the 7th term.',
    solutionSteps: [
      'Each term doubles the previous term (powers of 2: 2⁰, 2¹, 2², ...).',
      'The 6th term is 16 × 2 = 32.',
      'The 7th term is 32 × 2 = 64 (which equals 2⁶).',
    ],
    conceptSummary: 'Powers of 2 sequence doubles at every step.',
    verificationRuleId: 'ch01-q03',
  },
  {
    id: 'ch01-q04',
    chapterId: 'ch-01',
    sectionId: '1.2',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In the Virahanka sequence 1, 2, 3, 5, 8, 13, 21, ..., each number after the second is the sum of the two numbers before it. Enter the 9th number in this sequence.',
    verifiedNumericAnswer: 55,
    verifiedAnswerDisplay: '55',
    hint: 'First find the 8th number by adding 13 and 21, then add the 7th and 8th numbers.',
    solutionSteps: [
      'The 6th term is 13 and the 7th term is 21.',
      'The 8th term is 13 + 21 = 34.',
      'The 9th term is 21 + 34 = 55.',
    ],
    conceptSummary: 'Virahanka–Fibonacci recurrence adds the two preceding terms.',
    verificationRuleId: 'ch01-q04',
  },
  {
    id: 'ch01-q05',
    chapterId: 'ch-01',
    sectionId: '1.3',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Look at the growing triangular dot numbers below: Term 1 has 1 dot, Term 2 has 3 dots, Term 3 has 6 dots, and Term 4 has 10 dots. How many dots form the 6th triangular number?',
    diagram: { type: 'triangular-dots', terms: [1, 2, 3, 4] },
    options: ['15', '18', '21', '28'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '21',
    hint: 'Add 5 to get the 5th triangular number, then add 6 to get the 6th.',
    solutionSteps: [
      'Triangular numbers add the next counting number each time: T₄ = 10.',
      'T₅ = 10 + 5 = 15.',
      'T₆ = 15 + 6 = 21 (formula check: 6 × 7 ÷ 2 = 21).',
    ],
    conceptSummary: 'The nth triangular number is 1 + 2 + … + n = n(n + 1) ÷ 2.',
    verificationRuleId: 'ch01-q05',
  },
  {
    id: 'ch01-q06',
    chapterId: 'ch-01',
    sectionId: '1.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A puzzle maker builds solid wooden cubes of side lengths 1, 2, 3, and 4 units using 1, 8, 27, and 64 small unit blocks. How many unit blocks are needed to build the 5th solid cube?',
    verifiedNumericAnswer: 125,
    verifiedAnswerDisplay: '125',
    hint: 'A solid cube of side 5 has 5 layers, each containing a 5 × 5 square of blocks.',
    solutionSteps: [
      'A cube of side n contains n × n × n = n³ unit blocks.',
      'For the 5th cube (n = 5): 5 × 5 = 25 blocks per layer.',
      'Multiply across 5 layers: 25 × 5 = 125 unit blocks.',
    ],
    conceptSummary: 'Cube numbers count unit blocks in n × n × n 3D cubes.',
    verificationRuleId: 'ch01-q06',
  },
  {
    id: 'ch01-q07',
    chapterId: 'ch-01',
    sectionId: '1.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'What is the sum of the first 7 odd numbers (1 + 3 + 5 + 7 + 9 + 11 + 13)?',
    options: ['36', '42', '49', '56'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '49',
    hint: 'Remember the relation between consecutive odd numbers starting at 1 and square numbers.',
    solutionSteps: [
      'The sum of the first n odd numbers starting from 1 always equals n².',
      'Here n = 7, so the sum is 7² = 7 × 7 = 49.',
      'Direct check: 1 + 3 + 5 + 7 + 9 + 11 + 13 = 49.',
    ],
    conceptSummary: 'Sum of the first n odd numbers equals the nth square number.',
    verificationRuleId: 'ch01-q07',
  },
  {
    id: 'ch01-q08',
    chapterId: 'ch-01',
    sectionId: '1.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'When you combine the 4th triangular number (10) and the 5th triangular number (15), which square number do they form?',
    options: ['16 (4²)', '25 (5²)', '30 (not a square)', '36 (6²)'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '25 (5²)',
    hint: 'Add 10 and 15, then check which whole number multiplied by itself gives that total.',
    solutionSteps: [
      'Add the two consecutive triangular numbers: 10 + 15 = 25.',
      'Recognise 25 = 5 × 5 = 5².',
      'In general, Tₙ₋₁ + Tₙ = n², so T₄ + T₅ = 5² = 25.',
    ],
    conceptSummary: 'Two consecutive triangular numbers always combine into a square number.',
    verificationRuleId: 'ch01-q08',
  },
  {
    id: 'ch01-q09',
    chapterId: 'ch-01',
    sectionId: '1.4',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Look at the up-and-down sums: 1 + 2 + 1 = 4, 1 + 2 + 3 + 2 + 1 = 9, and 1 + 2 + 3 + 4 + 3 + 2 + 1 = 16. Enter the exact value of 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1.',
    verifiedNumericAnswer: 36,
    verifiedAnswerDisplay: '36',
    hint: 'Notice how each total relates to the peak (middle) number in the sum.',
    solutionSteps: [
      'When counting up to a peak number n and back down to 1, the total equals n².',
      'Here the peak number is 6, so the total is 6² = 36.',
      'Direct check: (1 + 2 + 3 + 4 + 5) × 2 + 6 = 15 × 2 + 6 = 36.',
    ],
    conceptSummary: 'Symmetric up-and-down sums up to peak n equal n².',
    verificationRuleId: 'ch01-q09',
  },
  {
    id: 'ch01-q10',
    chapterId: 'ch-01',
    sectionId: '1.5',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'In the regular polygon sequence shown (Shape 1: Triangle, Shape 2: Square, Shape 3: Pentagon, Shape 4: Hexagon, ...), how many sides does Shape 6 have?',
    diagram: { type: 'polygon-sequence', sideCounts: [3, 4, 5, 6] },
    options: ['6', '7', '8', '9'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '8',
    hint: 'Compare each shape number with its number of sides: 1 → 3, 2 → 4, 3 → 5...',
    solutionSteps: [
      'Each step adds 1 side: Shape n has n + 2 sides.',
      'Shape 5 has 7 sides (heptagon).',
      'Shape 6 has 6 + 2 = 8 sides (octagon).',
    ],
    conceptSummary: 'Regular polygon sequence grows by +1 side per stage: sides = n + 2.',
    verificationRuleId: 'ch01-q10',
  },
  {
    id: 'ch01-q11',
    chapterId: 'ch-01',
    sectionId: '1.6',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A triangular tile mosaic grows in stages: Stage 1 uses 1 small triangle, Stage 2 uses 4 small triangles, and Stage 3 uses 9 small triangles. How many small triangles are in Stage 5?',
    diagram: { type: 'stacked-triangles', stages: [1, 2, 3] },
    options: ['15', '16', '20', '25'],
    correctOptionIndex: 3,
    verifiedAnswerDisplay: '25',
    hint: 'Look at the numbers 1, 4, 9 — which famous number sequence is hiding inside this shape?',
    solutionSteps: [
      'Count small triangles per stage: 1 = 1², 4 = 2², 9 = 3².',
      'Each new bottom row adds the next odd number of small triangles (1, 3, 5, 7, 9).',
      'Therefore Stage 5 has 5² = 25 small triangles.',
    ],
    conceptSummary: 'Stacked triangle mosaics follow the square-number sequence (n²).',
    verificationRuleId: 'ch01-q11',
  },
  {
    id: 'ch01-q12',
    chapterId: 'ch-01',
    sectionId: '1.6',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Connected squares are built in a single row using straws: 1 square uses 4 straws, 2 squares use 7 straws, and 3 squares use 10 straws. How many straws are needed to build 8 connected squares?',
    diagram: { type: 'matchstick-squares', counts: [1, 2, 3] },
    verifiedNumericAnswer: 25,
    verifiedAnswerDisplay: '25',
    hint: 'The first square needs 4 straws, and every additional connected square adds 3 more straws.',
    solutionSteps: [
      'Notice the pattern: 1 square → 4, 2 squares → 7, 3 squares → 10.',
      'Each square adds 3 straws to the initial 1 left vertical straw: Straws = 3n + 1.',
      'For n = 8 connected squares: 3 × 8 + 1 = 24 + 1 = 25 straws.',
    ],
    conceptSummary: 'Connected square row formula: 3n + 1 straws.',
    verificationRuleId: 'ch01-q12',
  },
];

/**
 * Curated Verified Bonus Pool (used when students request extra practice and need guaranteed verified backup).
 */
export const CHAPTER_1_BONUS_VERIFIED: AssessmentQuestion[] = [
  {
    id: 'ch01-b01',
    chapterId: 'ch-01',
    sectionId: '1.3',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'What is the 8th triangular number?',
    options: ['28', '32', '36', '45'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '36',
    hint: 'Use the triangular number rule Tₙ = n × (n + 1) ÷ 2 with n = 8.',
    solutionSteps: [
      'Substitute n = 8 into n × (n + 1) ÷ 2.',
      'Compute 8 × 9 = 72.',
      'Divide by 2: 72 ÷ 2 = 36.',
    ],
    conceptSummary: 'Triangular number formula T₈ = 36.',
    verificationRuleId: 'ch01-b01',
  },
  {
    id: 'ch01-b02',
    chapterId: 'ch-01',
    sectionId: '1.4',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Two consecutive triangular numbers add up to 64. Which two triangular numbers are they?',
    options: ['21 and 43', '28 and 36', '25 and 39', '15 and 49'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '28 and 36',
    hint: 'Since 64 = 8², look for the 7th and 8th triangular numbers.',
    solutionSteps: [
      'Recognise 64 = 8², so we need T₇ + T₈.',
      'T₇ = 7 × 8 ÷ 2 = 28 and T₈ = 8 × 9 ÷ 2 = 36.',
      'Verify: 28 + 36 = 64.',
    ],
    conceptSummary: 'Consecutive triangular numbers summing to n² are Tₙ₋₁ and Tₙ.',
    verificationRuleId: 'ch01-b02',
  },
  {
    id: 'ch01-b03',
    chapterId: 'ch-01',
    sectionId: '1.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'How many consecutive odd numbers starting from 1 must be added together to get 81?',
    options: ['7', '8', '9', '10'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '9',
    hint: 'Which number multiplied by itself equals 81?',
    solutionSteps: [
      'The sum of the first n odd numbers equals n².',
      'Find n such that n² = 81.',
      'Since 9 × 9 = 81, we add the first 9 odd numbers (1 + 3 + … + 17 = 81).',
    ],
    conceptSummary: 'Inverse square relation for sums of odd numbers.',
    verificationRuleId: 'ch01-b03',
  },
  {
    id: 'ch01-b04',
    chapterId: 'ch-01',
    sectionId: '1.6',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A row of connected equilateral triangles made of craft sticks uses 3 sticks for 1 triangle, 5 sticks for 2 triangles, and 7 sticks for 3 triangles. How many sticks are needed for 10 connected triangles?',
    options: ['19', '20', '21', '23'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '21',
    hint: 'Each new connected triangle adds 2 sticks to the first stick: rule = 2n + 1.',
    solutionSteps: [
      'Check the pattern: 1 → 3, 2 → 5, 3 → 7 (each additional triangle adds 2 sticks).',
      'General rule for n triangles: 2n + 1 sticks.',
      'For n = 10: 2 × 10 + 1 = 21 sticks.',
    ],
    conceptSummary: 'Connected triangle chain formula: 2n + 1 sticks.',
    verificationRuleId: 'ch01-b04',
  },
];

export const CHAPTER_1_CONTENT: FullChapterContent = {
  summary: chapter1Summary,
  sections: CHAPTER_1_SECTIONS,
  coreQuizQuestions: CHAPTER_1_CORE_QUIZ,
  bonusVerifiedQuestions: CHAPTER_1_BONUS_VERIFIED,
  labId: 'ch-01-patterns-lab',
};
