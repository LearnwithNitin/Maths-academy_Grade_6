import type { ChapterSummary } from '../types';

/**
 * Official NCERT Grade 6 Mathematics (Ganita Prakash, NEP 2020 / NCF-SE aligned)
 * Complete 10-chapter topic map using 100% original descriptions and learning outcomes.
 */
export const GRADE_6_CHAPTERS: ChapterSummary[] = [
  {
    id: 'ch-01',
    gradeId: 'grade-6',
    chapterNumber: 1,
    title: 'Patterns in Mathematics',
    strand: 'Numbers & Patterns',
    shortDescription:
      'Discover how number sequences, dot lattices, and growing geometric shapes follow hidden mathematical rules.',
    estimatedMinutes: 35,
    availability: 'available',
    topics: [
      '1.1 What is Mathematics?',
      '1.2 Patterns in Numbers',
      '1.3 Visualising Number Sequences',
      '1.4 Relations Among Number Sequences',
      '1.5 Patterns in Shapes',
      '1.6 Relation to Number Sequences',
    ],
    learningOutcomes: [
      'Identify and extend classic number sequences including triangular, square, cube, powers of 2, and Virahanka numbers.',
      'Visualise numerical growth using geometric dot arrays and prove relationships between sequences.',
      'Translate growing geometric shapes into structured numerical tables and general rules.',
    ],
    plannedLabTitle: 'Dot-Pattern, Sequence & Shape-Growth Lab',
    plannedLabSummary:
      'Manipulate dot arrays, prove how odd sums and triangular pairs form squares, and track growing shape sequences live.',
  },
  {
    id: 'ch-02',
    gradeId: 'grade-6',
    chapterNumber: 2,
    title: 'Lines and Angles',
    strand: 'Geometry',
    shortDescription:
      'Explore points, segments, rays, and angles as measures of turn using geometric reasoning and protractor measurement.',
    estimatedMinutes: 40,
    availability: 'available',
    topics: [
      '2.1 Points, Line Segments, Lines, and Rays',
      '2.2 Understanding Angles as Turns',
      '2.3 Comparing Angles Visually and Directly',
      '2.4 Right, Acute, Obtuse, Straight, and Reflex Angles',
      '2.5 Measuring and Drawing Angles with a Protractor',
    ],
    learningOutcomes: [
      'Distinguish clearly between points, line segments, rays, and infinite lines.',
      'Classify angles by degree measure and estimate turns before measuring.',
      'Read inner and outer protractor scales accurately to construct angles.',
    ],
    plannedLabTitle: 'Interactive Protractor & Angle Turn Studio',
    plannedLabSummary:
      'Rotate rays around a vertex with live degree readouts and real-time classification across all angle types.',
  },
  {
    id: 'ch-03',
    gradeId: 'grade-6',
    chapterNumber: 3,
    title: 'Number Play',
    strand: 'Numbers & Patterns',
    shortDescription:
      'Build deep number sense through supercells, palindromes, Kaprekar’s 6174 routine, estimation, and number-line puzzles.',
    estimatedMinutes: 35,
    availability: 'available',
    topics: [
      '3.1 Numbers Tell Us Things & Supercells',
      '3.2 Patterns on the Number Line',
      '3.3 Palindromic Numbers and Digit Reversals',
      '3.4 The Magic Number of Kaprekar (6174)',
      '3.5 Clock, Calendar, and Mental Estimation Puzzles',
      '3.6 The Collatz Conjecture Exploration',
    ],
    learningOutcomes: [
      'Analyse grid neighbours to identify supercells and construct valid number grids.',
      'Execute Kaprekar’s iterative subtraction routine and recognise palindromic symmetry.',
      'Use sensible mental rounding and estimation strategies in everyday scenarios.',
    ],
    plannedLabTitle: 'Kaprekar 6174 & Supercell Explorer',
    plannedLabSummary:
      'Test any 4-digit number to watch iterative convergence to 6174 and build custom supercell tables.',
  },
  {
    id: 'ch-04',
    gradeId: 'grade-6',
    chapterNumber: 4,
    title: 'Data Handling and Presentation',
    strand: 'Data & Measurement',
    shortDescription:
      'Collect raw observations, organise them into tally frequency tables, and present clear insights with pictographs and bar graphs.',
    estimatedMinutes: 30,
    availability: 'available',
    topics: [
      '4.1 Collecting and Organising Raw Data',
      '4.2 Tally Marks and Frequency Tables',
      '4.3 Pictographs and Choosing Scale Keys',
      '4.4 Reading and Drawing Bar Graphs',
      '4.5 Interpreting Trends and Comparisons',
    ],
    learningOutcomes: [
      'Convert raw survey entries into error-free tally frequency tables.',
      'Select an appropriate unit scale when representing large frequencies in pictographs or bar graphs.',
      'Draw accurate comparative conclusions from visual data charts.',
    ],
    plannedLabTitle: 'Live Bar Graph & Scale Studio',
    plannedLabSummary:
      'Adjust category counts and vertical axis scales to observe how chart presentation shapes data clarity.',
  },
  {
    id: 'ch-05',
    gradeId: 'grade-6',
    chapterNumber: 5,
    title: 'Prime Time',
    strand: 'Numbers & Patterns',
    shortDescription:
      'Investigate factors, multiples, prime numbers, the Sieve of Eratosthenes, co-primes, prime factorisation, and divisibility rules.',
    estimatedMinutes: 45,
    availability: 'available',
    topics: [
      '5.1 Factors, Multiples, and Common Multiples',
      '5.2 Prime and Composite Numbers',
      '5.3 The Sieve of Eratosthenes (1 to 100)',
      '5.4 Co-Prime Numbers and Factor Trees',
      '5.5 Prime Factorisation',
      '5.6 Divisibility Tests (2, 3, 4, 5, 8, 9, 10)',
    ],
    learningOutcomes: [
      'Separate prime and composite numbers systematically using the Sieve of Eratosthenes.',
      'Decompose any composite number into its unique prime factorisation.',
      'Apply fast divisibility rules to check factors without long division.',
    ],
    plannedLabTitle: 'Interactive Sieve of Eratosthenes & Factor Tree',
    plannedLabSummary:
      'Filter multiples across a 1–100 grid to uncover primes and split composite numbers into animated factor trees.',
  },
  {
    id: 'ch-06',
    gradeId: 'grade-6',
    chapterNumber: 6,
    title: 'Perimeter and Area',
    strand: 'Data & Measurement',
    shortDescription:
      'Distinguish boundary length from enclosed surface area using unit grids, rectangles, squares, and triangular decompositions.',
    estimatedMinutes: 40,
    availability: 'available',
    topics: [
      '6.1 Perimeter of Closed Polygons',
      '6.2 Perimeter of Rectangles, Squares, and Regular Shapes',
      '6.3 Area by Counting Unit Squares on Grids',
      '6.4 Area of Rectangles and Squares',
      '6.5 Area of Right-Angled Triangles via Halving',
    ],
    learningOutcomes: [
      'Explain why two shapes with identical perimeters can enclose very different areas.',
      'Calculate perimeters and areas of rectangles, squares, and composite grid shapes accurately.',
      'Derive triangle area intuitively by splitting rectangles along diagonals.',
    ],
    plannedLabTitle: 'Blueprint Grid Area & Perimeter Canvas',
    plannedLabSummary:
      'Toggle unit tiles on blueprint graph paper to compare live perimeter and area side by side.',
  },
  {
    id: 'ch-07',
    gradeId: 'grade-6',
    chapterNumber: 7,
    title: 'Fractions',
    strand: 'Numbers & Patterns',
    shortDescription:
      'Understand fractional units as precise numbers on the number line, build equivalent fractions, and add/subtract via Brahmagupta’s method.',
    estimatedMinutes: 45,
    availability: 'available',
    topics: [
      '7.1 Fractional Units and Equal Sharing',
      '7.2 Fractions as Numbers on the Number Line',
      '7.3 Mixed Fractions and Improper Fractions',
      '7.4 Equivalent Fractions and Simplest Form',
      '7.5 Comparing and Ordering Fractions',
      '7.6 Addition and Subtraction (Brahmagupta’s Method)',
    ],
    learningOutcomes: [
      'Locate proper, improper, and mixed fractions accurately on a scaled number line.',
      'Generate equivalent fractions and reduce fractions to simplest form.',
      'Add and subtract unlike fractions cleanly using common fractional units.',
    ],
    plannedLabTitle: 'Fraction Strip & Number-Line Equivalence Lab',
    plannedLabSummary:
      'Align dynamic fraction strips to see equivalence visually and step through common-denominator addition.',
  },
  {
    id: 'ch-08',
    gradeId: 'grade-6',
    chapterNumber: 8,
    title: 'Playing with Constructions',
    strand: 'Geometry',
    shortDescription:
      'Use compass and straightedge logic to draw exact circles, squares, rectangles, diagonals, and equidistant geometric arcs.',
    estimatedMinutes: 35,
    availability: 'available',
    topics: [
      '8.1 Circles, Radii, and Compass Precision',
      '8.2 Constructing Squares and Rectangles',
      '8.3 Exploring Diagonals of Quadrilaterals',
      '8.4 Finding Points Equidistant from Two Given Points',
      '8.5 Creative Compass Artwork and Geometric Curves',
    ],
    learningOutcomes: [
      'Use constant compass radius to transfer lengths and locate equidistant points.',
      'Follow logical step-by-step construction sequences for rectangles and squares.',
      'Verify diagonal equality and right-angle properties in constructed figures.',
    ],
    plannedLabTitle: 'Guided Compass & Straightedge Stage',
    plannedLabSummary:
      'Step through clean geometric constructions showing compass arcs, radii, and intersection anchors.',
  },
  {
    id: 'ch-09',
    gradeId: 'grade-6',
    chapterNumber: 9,
    title: 'Symmetry',
    strand: 'Geometry',
    shortDescription:
      'Recognise balanced structure in nature and polygons through reflectional lines of symmetry and rotational symmetry order.',
    estimatedMinutes: 35,
    availability: 'available',
    topics: [
      '9.1 Line (Reflectional) Symmetry Around Us',
      '9.2 Shapes with Multiple Lines of Symmetry',
      '9.3 Completing Symmetric Figures on Dot Grids',
      '9.4 Rotational Symmetry, Centre, and Angle of Rotation',
      '9.5 Comparing Reflectional and Rotational Symmetry',
    ],
    learningOutcomes: [
      'Count all lines of symmetry in regular and irregular 2D polygons.',
      'Reflect points accurately across vertical, horizontal, and diagonal mirror axes.',
      'Determine the smallest angle of rotation and order of rotational symmetry.',
    ],
    plannedLabTitle: 'Mirror Axis & Rotational Symmetry Lab',
    plannedLabSummary:
      'Flip shapes across movable mirror lines and rotate polygons smoothly to test rotational order.',
  },
  {
    id: 'ch-10',
    gradeId: 'grade-6',
    chapterNumber: 10,
    title: 'The Other Side of Zero',
    strand: 'Numbers & Patterns',
    shortDescription:
      'Extend numbers below zero using floors, temperatures, positive/negative tokens, and the complete integer number line.',
    estimatedMinutes: 40,
    availability: 'available',
    topics: [
      '10.1 Why We Need Numbers Below Zero',
      '10.2 Zero as a Reference Point (Elevator Model)',
      '10.3 Positive and Negative Tokens (Zero Pairs)',
      '10.4 Ordering and Comparing Integers on the Number Line',
      '10.5 Adding and Subtracting Integers Intuitively',
    ],
    learningOutcomes: [
      'Interpret negative numbers meaningfully in elevation, temperature, and credit/debit contexts.',
      'Compare positive and negative integers accurately using number-line position.',
      'Add and subtract integers using both lift movement and cancelling zero-pair tokens.',
    ],
    plannedLabTitle: 'Elevator Floor & Token Integer Simulator',
    plannedLabSummary:
      'Move across positive, zero, and basement levels while watching zero-pair tokens cancel in real time.',
  },
];
