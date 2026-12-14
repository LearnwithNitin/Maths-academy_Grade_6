import { GRADE_6_CHAPTERS } from './chaptersMeta';
import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';

const summary = GRADE_6_CHAPTERS.find((c) => c.id === 'ch-09')!;

const SECTIONS: LessonSection[] = [
  {
    id: '9.1',
    chapterId: 'ch-09',
    title: 'Line (Reflectional) Symmetry Around Us',
    summary:
      'A figure has line symmetry if folding it along a straight crease makes both halves match point for point.',
    coreIdea:
      'That crease line is called a line of symmetry (or mirror axis). Every point on one side of the axis has an exact twin at the same perpendicular distance on the opposite side.',
    keyRuleTitle: 'Mirror-Fold Test',
    keyRuleFormula: 'Fold along axis ⇒ both halves overlap completely with zero overhang',
    realWorldConnection:
      'Butterfly wings, Taj Mahal facades, maple leaves, and eyeglasses display striking reflectional balance.',
    workedExamples: [
      {
        id: 'ex-9-1-a',
        title: 'Testing a Diagonal Fold on a Rectangle',
        problem:
          'Is the diagonal of a non-square rectangle (say 8 cm × 4 cm) a line of symmetry?',
        steps: [
          'Picture folding an 8 cm × 4 cm paper rectangle along its diagonal.',
          'The two corners do NOT land on top of each other—they stick out asymmetrically!',
          'Therefore, the diagonal of a non-square rectangle is NOT a line of symmetry.',
        ],
        finalAnswer: 'No (only the vertical and horizontal midlines are lines of symmetry)',
        keyInsight: 'Two congruent halves do not automatically guarantee line symmetry—the halves must mirror each other across the fold!',
      },
    ],
    quickCheckPrompt: 'How many lines of symmetry does an isosceles triangle (two equal sides, one different base) have?',
    quickCheckAnswer: 'Exactly 1 line of symmetry (from the top vertex straight down to the midpoint of the base).',
  },
  {
    id: '9.2',
    chapterId: 'ch-09',
    title: 'Shapes with Multiple Lines of Symmetry',
    summary:
      'Regular polygons hold rich reflectional balance: a regular n-sided polygon always has exactly n lines of symmetry.',
    coreIdea:
      'An equilateral triangle has 3 lines of symmetry, a square has 4 (2 midlines + 2 diagonals), a regular pentagon has 5, and a regular hexagon has 6. A circle has infinitely many lines of symmetry—every single diameter is a mirror axis!',
    keyRuleTitle: 'Regular Polygon Symmetry Rule',
    keyRuleFormula: 'Regular n-gon ⇒ n lines of symmetry  |  Circle ⇒ infinitely many',
    realWorldConnection:
      'Snowflakes (hexagonal 6-fold symmetry), bicycle spokes, and geometric floor tiles rely on multi-axis symmetry.',
    workedExamples: [
      {
        id: 'ex-9-2-a',
        title: 'Square vs. Rectangle vs. Rhombus',
        problem: 'Compare the number of lines of symmetry in a non-square rectangle, a non-square rhombus, and a square.',
        steps: [
          'Non-square rectangle: 2 lines of symmetry (horizontal and vertical midlines).',
          'Non-square rhombus: 2 lines of symmetry (along its two diagonals).',
          'Square (both a rectangle AND a rhombus): combines all 4 lines of symmetry!',
        ],
        finalAnswer: 'Rectangle: 2, Rhombus: 2, Square: 4',
        keyInsight: 'Because a square inherits properties of both rectangles and rhombuses, it gains both pairs of mirror axes.',
      },
    ],
    quickCheckPrompt: 'How many lines of symmetry does a regular octagon (8 equal sides and angles) have?',
    quickCheckAnswer: '8 lines of symmetry.',
  },
  {
    id: '9.3',
    chapterId: 'ch-09',
    title: 'Completing Symmetric Figures on Dot Grids',
    summary:
      'Reflection works cleanly coordinate by coordinate: move perpendicularly to the mirror line, then step the exact same distance past it.',
    coreIdea:
      'If a point P lies d units away from a mirror line, its reflected image P′ lies d units on the opposite side along the perpendicular line—making the total distance between P and P′ equal to 2d.',
    keyRuleTitle: 'Equal Perpendicular Distance',
    keyRuleFormula: 'Distance(P, mirror) = Distance(P′, mirror) = d  ⇒  Distance(P, P′) = 2d',
    realWorldConnection:
      'CAD architects, digital artists, and kaleidoscope makers mirror half-drawings across axes to generate symmetric blueprints instantaneously.',
    workedExamples: [
      {
        id: 'ex-9-3-a',
        title: 'Distance Between a Point and Its Reflection',
        problem:
          'On square grid paper, point A sits 4 grid units to the left of a vertical mirror line. How far apart are A and its mirror image A′?',
        steps: [
          'Point A is 4 units to the left of the mirror line.',
          'Its reflection A′ sits 4 units to the right of the mirror line.',
          'Total distance between A and A′ = 4 + 4 = 8 grid units.',
        ],
        finalAnswer: '8 grid units',
        keyInsight: 'Points lying directly ON the mirror line stay fixed (distance 0 from themselves).',
      },
    ],
    quickCheckPrompt: 'If a dot is 3 units above a horizontal mirror line, where is its reflected image?',
    quickCheckAnswer: '3 units directly below the mirror line (6 units away from the original dot).',
  },
  {
    id: '9.4',
    chapterId: 'ch-09',
    title: 'Rotational Symmetry, Centre, and Angle of Rotation',
    summary:
      'Some shapes match themselves again when spun around a fixed centre point before completing a full 360° turn.',
    coreIdea:
      'The fixed turning point is the centre of rotation. The smallest positive angle θ (< 360°) that brings the shape onto itself is the angle of rotation. The number of times the shape matches itself during one complete 360° turn is its order of rotational symmetry: Order = 360° ÷ θ.',
    keyRuleTitle: 'Rotational Order Formula',
    keyRuleFormula: 'Order of Rotational Symmetry = 360° ÷ (Smallest Angle of Rotation)',
    realWorldConnection:
      'Ceiling fan blades (order 3), pinwheels (order 4), recycling arrows (order 3), and car wheel rims showcase rotational symmetry.',
    workedExamples: [
      {
        id: 'ex-9-4-a',
        title: 'Three-Blade Ceiling Fan',
        problem:
          'A symmetrical 3-blade ceiling fan matches its exact starting outline every time it turns by 120°. What is its order of rotational symmetry?',
        steps: [
          'Identify the smallest angle of symmetry: 120°.',
          'Divide a full 360° turn by 120°: 360 ÷ 120 = 3.',
          'The fan matches its original silhouette at 120°, 240°, and 360°—so its order is 3.',
        ],
        finalAnswer: 'Order 3',
        keyInsight: 'Every angle of rotational symmetry must divide 360° evenly (such as 180°, 120°, 90°, 72°, 60°, 45°).',
      },
    ],
    quickCheckPrompt: 'If a regular pentagon has rotational symmetry of order 5, what is its smallest angle of rotation?',
    quickCheckAnswer: '72° (since 360° ÷ 5 = 72°).',
  },
  {
    id: '9.5',
    chapterId: 'ch-09',
    title: 'Comparing Reflectional and Rotational Symmetry',
    summary:
      'Reflectional (mirror) symmetry and rotational (spin) symmetry are independent—a shape can have both, only one, or neither!',
    coreIdea:
      'A square has both (4 mirror lines, rotational order 4). A pinwheel or general parallelogram has rotational symmetry WITHOUT any line of symmetry! Meanwhile, an isosceles triangle or capital letter A has 1 line of symmetry but NO rotational symmetry (only matches at 360°).',
    keyRuleTitle: 'Symmetry Independence',
    keyRuleFormula: 'Line Symmetry ≠ Rotational Symmetry (test each property separately)',
    realWorldConnection:
      'Logo designers intentionally choose rotational-only emblems (like swirling turbines) to convey motion, and mirror-symmetric emblems to convey stability.',
    workedExamples: [
      {
        id: 'ex-9-5-a',
        title: 'Classifying Capital Letters',
        problem: 'Compare the symmetry of capital letters A, Z, and H.',
        steps: [
          'Letter A: 1 vertical line of symmetry, rotational order 1 (no rotational symmetry < 360°).',
          'Letter Z: 0 lines of symmetry, rotational order 2 (matches after a 180° half-turn!).',
          'Letter H: 2 lines of symmetry (vertical + horizontal) AND rotational order 2 (180°).',
        ],
        finalAnswer: 'A = line only; Z = rotational only; H = both',
        keyInsight: 'Never assume a shape with rotational symmetry automatically folds symmetrically!',
      },
    ],
    quickCheckPrompt: 'Name one common quadrilateral that has rotational symmetry of order 2 but 0 lines of symmetry.',
    quickCheckAnswer: 'A general (non-rectangular, non-rhombus) parallelogram.',
  },
];

const CORE_QUIZ_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch09-q01',
    chapterId: 'ch-09',
    sectionId: '9.1',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'How many lines of symmetry does a non-square rectangle (for example, 10 cm × 6 cm) have?',
    verifiedNumericAnswer: 2,
    verifiedAnswerDisplay: '2',
    hint: 'Remember: the diagonals of a non-square rectangle do NOT fold cleanly onto each other.',
    solutionSteps: [
      'A non-square rectangle folds symmetrically across its vertical midline and its horizontal midline.',
      'Its diagonals do not match opposite corners when folded.',
      'Therefore, it has exactly 2 lines of symmetry.',
    ],
    conceptSummary: 'Lines of symmetry of a rectangle',
    verificationRuleId: 'ch09-q01',
  },
  {
    id: 'ch09-q02',
    chapterId: 'ch-09',
    sectionId: '9.2',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'How many lines of symmetry does a square have in total?',
    verifiedNumericAnswer: 4,
    verifiedAnswerDisplay: '4',
    hint: 'Count both the midlines (vertical & horizontal) and the two diagonals.',
    solutionSteps: [
      'A square has 2 lines of symmetry joining opposite side midpoints.',
      'It also has 2 lines of symmetry along its two diagonals.',
      'Total = 2 + 2 = 4 lines of symmetry.',
    ],
    conceptSummary: 'Lines of symmetry of a square',
    verificationRuleId: 'ch09-q02',
  },
  {
    id: 'ch09-q03',
    chapterId: 'ch-09',
    sectionId: '9.2',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt: 'How many lines of symmetry does a regular hexagon (6 equal sides and 6 equal angles) have?',
    verifiedNumericAnswer: 6,
    verifiedAnswerDisplay: '6',
    hint: 'Every regular n-sided polygon has n lines of symmetry.',
    solutionSteps: [
      'A regular hexagon has 3 lines of symmetry joining opposite vertices.',
      'It also has 3 lines of symmetry joining midpoints of opposite sides.',
      'Total = 3 + 3 = 6 lines of symmetry.',
    ],
    conceptSummary: 'Lines of symmetry of a regular polygon',
    verificationRuleId: 'ch09-q03',
  },
  {
    id: 'ch09-q04',
    chapterId: 'ch-09',
    sectionId: '9.2',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which of the following quadrilaterals has ZERO lines of symmetry?',
    options: [
      'A square',
      'A kite',
      'A non-rectangular parallelogram',
      'A rhombus',
    ],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'A non-rectangular parallelogram',
    hint: 'Try folding a slanted parallelogram across its midlines or diagonals—do the corners align?',
    solutionSteps: [
      'A square has 4 mirror lines, a rhombus has 2, and a kite has 1.',
      'A general non-rectangular parallelogram (with unequal adjacent sides) has 0 lines of symmetry.',
    ],
    conceptSummary: 'Identifying asymmetric quadrilaterals',
    verificationRuleId: 'ch09-q04',
  },
  {
    id: 'ch09-q05',
    chapterId: 'ch-09',
    sectionId: '9.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'On a dot grid, point P is located 5 units to the left of a vertical mirror line. What is the straight distance (in grid units) between point P and its mirror image P′?',
    verifiedNumericAnswer: 10,
    verifiedAnswerDisplay: '10',
    hint: 'The mirror image lies the exact same distance (5 units) on the right side of the mirror line.',
    solutionSteps: [
      'Distance from P to the mirror line = 5 units.',
      'Distance from the mirror line to image P′ = 5 units on the opposite side.',
      'Total distance from P to P′ = 5 + 5 = 10 grid units.',
    ],
    conceptSummary: 'Distance under mirror reflection',
    verificationRuleId: 'ch09-q05',
  },
  {
    id: 'ch09-q06',
    chapterId: 'ch-09',
    sectionId: '9.4',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'What is the smallest angle of rotational symmetry (in degrees) of an equilateral triangle?',
    verifiedNumericAnswer: 120,
    verifiedAnswerDisplay: '120',
    hint: 'An equilateral triangle has 3 equal corners, so divide 360° by 3.',
    solutionSteps: [
      'An equilateral triangle coincides with itself 3 times in a full 360° turn (order 3).',
      'Smallest angle of rotation = 360° ÷ 3 = 120°.',
    ],
    conceptSummary: 'Smallest angle of rotational symmetry',
    verificationRuleId: 'ch09-q06',
  },
  {
    id: 'ch09-q07',
    chapterId: 'ch-09',
    sectionId: '9.4',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A square maps onto itself every time it is rotated by 90° around its centre. What is its order of rotational symmetry?',
    verifiedNumericAnswer: 4,
    verifiedAnswerDisplay: '4',
    hint: 'Divide a full 360° turn by 90°.',
    solutionSteps: [
      'Order of rotational symmetry = 360° ÷ 90° = 4.',
      'It matches its outline at 90°, 180°, 270°, and 360°.',
    ],
    conceptSummary: 'Order of rotational symmetry of a square',
    verificationRuleId: 'ch09-q07',
  },
  {
    id: 'ch09-q08',
    chapterId: 'ch-09',
    sectionId: '9.4',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A symmetrical star emblem has a smallest angle of rotational symmetry of 72°. What is its order of rotational symmetry?',
    verifiedNumericAnswer: 5,
    verifiedAnswerDisplay: '5',
    hint: 'Divide 360° by 72°.',
    solutionSteps: [
      'Use Order = 360° ÷ (smallest angle of rotation).',
      '360 ÷ 72 = 5, so the emblem has rotational symmetry of order 5.',
    ],
    conceptSummary: 'Computing rotational order from angle',
    verificationRuleId: 'ch09-q08',
  },
];

const BONUS_VERIFIED_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch09-b01',
    chapterId: 'ch-09',
    sectionId: '9.5',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Which block capital letter has BOTH a vertical line of symmetry AND a horizontal line of symmetry?',
    options: ['A', 'E', 'H', 'S'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'H',
    hint: 'Test folding each letter top-to-bottom AND left-to-right.',
    solutionSteps: [
      'A has only a vertical mirror line; E has only a horizontal mirror line; S has 0 mirror lines.',
      'H folds symmetrically both left-to-right (vertical axis) and top-to-bottom (horizontal axis).',
    ],
    conceptSummary: 'Symmetry in alphabet letters',
    verificationRuleId: 'ch09-b01',
  },
  {
    id: 'ch09-b02',
    chapterId: 'ch-09',
    sectionId: '9.5',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Which figure has rotational symmetry of order 2 (looks identical after a 180° turn), yet has NO line of symmetry?',
    options: [
      'An equilateral triangle',
      'A rectangle',
      'A general parallelogram (with unequal adjacent sides and no 90° angles)',
      'An isosceles triangle',
    ],
    correctOptionIndex: 2,
    verifiedAnswerDisplay:
      'A general parallelogram (with unequal adjacent sides and no 90° angles)',
    hint: 'Rotating a slanted parallelogram by 180° maps each side onto its equal opposite side.',
    solutionSteps: [
      'Equilateral triangles, rectangles, and isosceles triangles all have at least 1 line of symmetry.',
      'A general parallelogram has 0 lines of symmetry, yet a 180° turn around its centre maps it cleanly onto itself (order 2).',
    ],
    conceptSummary: 'Rotational symmetry without line symmetry',
    verificationRuleId: 'ch09-b02',
  },
];

export const CHAPTER_9_CONTENT: FullChapterContent = {
  summary,
  sections: SECTIONS,
  coreQuizQuestions: CORE_QUIZ_QUESTIONS,
  bonusVerifiedQuestions: BONUS_VERIFIED_QUESTIONS,
  labId: 'ch-09-symmetry-lab',
};
