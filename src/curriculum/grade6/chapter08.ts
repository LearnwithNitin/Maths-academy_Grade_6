import { GRADE_6_CHAPTERS } from './chaptersMeta';
import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';

const summary = GRADE_6_CHAPTERS.find((c) => c.id === 'ch-08')!;

const SECTIONS: LessonSection[] = [
  {
    id: '8.1',
    chapterId: 'ch-08',
    title: 'Circles, Radii, and Compass Precision',
    summary:
      'A compass draws the set of all points at an exact fixed distance (the radius) from one central anchor point.',
    coreIdea:
      'Every point lying on a circle has the exact same distance from its centre O. This constant distance is the radius (r). A line segment passing through the centre from one edge of the circle to the opposite edge is the diameter (d = 2r).',
    keyRuleTitle: 'Constant Radius Principle',
    keyRuleFormula: 'Every point on a circle is at distance r from centre O  |  Diameter = 2 × r',
    realWorldConnection:
      'Bicycle wheels, architectural arches, gears, and pottery wheels depend on a perfectly constant radius to rotate smoothly.',
    workedExamples: [
      {
        id: 'ex-8-1-a',
        title: 'Opening a Compass for a Target Diameter',
        problem:
          'You want to draw a circle whose diameter is 9 cm. How wide should you open the compass between its metal tip and pencil tip?',
        steps: [
          'Remember that the compass opening sets the radius, not the diameter.',
          'Divide the diameter by 2: radius = 9 ÷ 2 = 4.5 cm.',
          'Place the compass tip at 0 cm and pencil tip at 4.5 cm on a ruler.',
        ],
        finalAnswer: '4.5 cm',
        keyInsight: 'Always halve the required diameter before setting your compass width on a ruler.',
      },
    ],
    quickCheckPrompt: 'If a circle has radius 6.5 cm, what is its diameter?',
    quickCheckAnswer: '13 cm (2 × 6.5 = 13).',
  },
  {
    id: '8.2',
    chapterId: 'ch-08',
    title: 'Constructing Squares and Rectangles',
    summary:
      'A true geometric construction uses right angles and compass arcs so every corner is exactly 90° and opposite sides match without guesswork.',
    coreIdea:
      'A rectangle has four 90° corners and equal opposite sides. A square is a special rectangle where all four sides have equal length. Using a ruler, protractor (or set square), and compass guarantees exact vertices.',
    keyRuleTitle: 'Rectangle & Square Conditions',
    keyRuleFormula: '4 right angles (90°) + opposite sides equal (all 4 equal for a square)',
    realWorldConnection:
      'Draftsmen, carpenters, and chip designers rely on perpendicular lines and exact transferred lengths to keep frames perfectly square.',
    workedExamples: [
      {
        id: 'ex-8-2-a',
        title: 'Constructing a 6 cm × 4 cm Rectangle',
        problem: 'Outline the logical sequence to construct rectangle ABCD with AB = 6 cm and BC = 4 cm.',
        steps: [
          'Draw base segment AB = 6 cm with a ruler.',
          'At A and B, draw perpendicular rays (90°) pointing upward.',
          'Set the compass to 4 cm and mark D on the ray from A and C on the ray from B.',
          'Join C and D with a straightedge; verify CD = 6 cm and all four corners are 90°.',
        ],
        finalAnswer: 'Base → 90° perpendiculars → compass arcs of 4 cm → join top edge',
        keyInsight: 'Rotating a rectangle on paper changes its tilt, not its identity—it is still a rectangle as long as all four angles are 90°.',
      },
    ],
    quickCheckPrompt: 'Is every square also a rectangle? Explain briefly.',
    quickCheckAnswer: 'Yes, because a square has 4 right angles and equal opposite sides.',
  },
  {
    id: '8.3',
    chapterId: 'ch-08',
    title: 'Exploring Diagonals of Quadrilaterals',
    summary:
      'Joining opposite corners of a rectangle or square reveals powerful diagonal properties used in construction and engineering.',
    coreIdea:
      'In every rectangle and square, the two diagonals have equal length and bisect (cut in half) each other at their meeting point. In a square, the diagonals ALSO meet at 90° and divide each 90° corner into two exact 45° angles!',
    keyRuleTitle: 'Diagonal Symmetry Rules',
    keyRuleFormula: 'Rectangle: equal diagonals bisect each other  |  Square: also perpendicular (90°)',
    realWorldConnection:
      'Builders check if a rectangular doorframe or foundation is perfectly square by measuring both diagonals—if they are equal, the corners are true 90°!',
    workedExamples: [
      {
        id: 'ex-8-3-a',
        title: 'Verifying a Tabletop with Diagonals',
        problem:
          'A wooden rectangle has diagonals AC and BD meeting at O. If half-diagonal OA measures 7.5 cm, what is the full length of diagonal BD?',
        steps: [
          'Because diagonals of a rectangle bisect each other, full diagonal AC = 2 × 7.5 = 15 cm.',
          'Because both diagonals of a rectangle are equal in length, BD = AC = 15 cm.',
        ],
        finalAnswer: '15 cm',
        keyInsight: 'In a rectangle, the intersection point O is equidistant from all four corners—so a circle centred at O passes through A, B, C, and D!',
      },
    ],
    quickCheckPrompt: 'At what angle do the two diagonals of a square intersect?',
    quickCheckAnswer: '90° (a right angle).',
  },
  {
    id: '8.4',
    chapterId: 'ch-08',
    title: 'Finding Points Equidistant from Two Given Points',
    summary:
      'Two overlapping compass arcs of the same radius instantly pinpoint locations at the exact same distance from two anchor points.',
    coreIdea:
      'To find a point P that is equidistant from points A and B (meaning PA = PB), open your compass to any radius greater than half of AB. Draw an arc centred at A and an arc of the SAME radius centred at B. Wherever the arcs cross, PA = PB!',
    keyRuleTitle: 'Equal-Radius Arc Intersection',
    keyRuleFormula: 'Radius r > AB/2  ⇒  Arc(A, r) ∩ Arc(B, r) gives exact equidistant points',
    realWorldConnection:
      'Placing a community water tank or Wi-Fi router at equal distance from two classrooms uses this exact geometric idea.',
    workedExamples: [
      {
        id: 'ex-8-4-a',
        title: 'Minimum Radius for Intersecting Arcs',
        problem:
          'Points A and B are 10 cm apart. You want to draw equal-radius arcs from A and B that cross each other at two points above and below AB. Will a compass radius of 4 cm work?',
        steps: [
          'Calculate half the distance between A and B: 10 ÷ 2 = 5 cm.',
          'With radius 4 cm, the two circles only reach 4 + 4 = 8 cm, leaving a 2 cm gap between them!',
          'You must pick a radius strictly greater than 5 cm (for example, 6 cm or 7 cm).',
        ],
        finalAnswer: 'No—radius must be strictly greater than 5 cm',
        keyInsight: 'If r = AB/2 exactly, the two circles only kiss at the midpoint; for two crossing points, choose r > AB/2.',
      },
    ],
    quickCheckPrompt: 'If A and B are 8 cm apart, can arcs of radius 6 cm from A and B intersect at two points?',
    quickCheckAnswer: 'Yes, because 6 cm is greater than half of 8 cm (4 cm).',
  },
  {
    id: '8.5',
    chapterId: 'ch-08',
    title: 'Creative Compass Artwork and Geometric Curves',
    summary:
      'Repeating compass arcs along straight lines or around circles creates waves, floral rosettes, and temple mandalas with mathematical precision.',
    coreIdea:
      'By stepping a fixed compass radius along a straight line, you can draw smooth alternating semicircles (a wave). By placing the compass tip on points around a circle using the same radius, you divide the circle into 6 exact petals—forming a regular hexagon inside!',
    keyRuleTitle: 'Six-Petal Circle Property',
    keyRuleFormula: 'Stepping radius r around a circle of radius r completes exactly 6 equal chords',
    realWorldConnection:
      'Traditional Indian rangoli/kolam art, Gothic stained-glass windows, and decorative jali screens are constructed from intersecting compass arcs.',
    workedExamples: [
      {
        id: 'ex-8-5-a',
        title: 'Span of a Wavy Semicircle Pattern',
        problem:
          'A wave design is drawn along a straight line using 5 connected semicircles, each with a radius of 3 cm. What is the total straight-line length of the wave?',
        steps: [
          'Each semicircle spans one full diameter along the base line: diameter = 2 × 3 = 6 cm.',
          'Multiply by 5 connected semicircles: 5 × 6 = 30 cm.',
        ],
        finalAnswer: '30 cm',
        keyInsight: 'Every semicircle’s straight base equals twice its compass radius (its diameter).',
      },
    ],
    quickCheckPrompt: 'If you step a compass of radius 4 cm around a circle of radius 4 cm, how many steps return you to your starting point?',
    quickCheckAnswer: '6 steps (forming a 6-petal rosette / regular hexagon).',
  },
];

const CORE_QUIZ_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch08-q01',
    chapterId: 'ch-08',
    sectionId: '8.1',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'You open a compass to 5.5 cm between its needle and pencil tip and draw a full circle. What is the diameter of the circle in centimetres?',
    verifiedNumericAnswer: 11,
    verifiedAnswerDisplay: '11',
    hint: 'Diameter is always twice the compass radius.',
    solutionSteps: [
      'The compass width equals the radius: r = 5.5 cm.',
      'Diameter = 2 × r = 2 × 5.5 = 11 cm.',
    ],
    conceptSummary: 'Radius and diameter relationship',
    verificationRuleId: 'ch08-q01',
  },
  {
    id: 'ch08-q02',
    chapterId: 'ch-08',
    sectionId: '8.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Points P, Q, and R all lie on the boundary of a circle with centre O. If OP = 6 cm, what must be true about OQ and OR?',
    options: [
      'OQ and OR can have any lengths less than 12 cm',
      'Both OQ and OR must also measure exactly 6 cm',
      'OQ = 6 cm, but OR must be 12 cm',
      'OQ + OR must equal 6 cm',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'Both OQ and OR must also measure exactly 6 cm',
    hint: 'By definition, every point on a circle is at the exact same distance (the radius) from its centre.',
    solutionSteps: [
      'A circle is the collection of all points at a fixed distance r from centre O.',
      'Since OP = 6 cm is a radius, every other radius OQ and OR equals 6 cm.',
    ],
    conceptSummary: 'Definition of a circle via constant radius',
    verificationRuleId: 'ch08-q02',
  },
  {
    id: 'ch08-q03',
    chapterId: 'ch-08',
    sectionId: '8.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A square drawn on paper is tilted by 45° so it looks like a diamond. Which geometric statement is correct?',
    options: [
      'It is no longer a square once tilted',
      'It is still a square because all 4 sides remain equal and all 4 angles remain 90°',
      'Its corners become 45° angles when tilted',
      'Its opposite sides are no longer equal',
    ],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'It is still a square because all 4 sides remain equal and all 4 angles remain 90°',
    hint: 'Turning a shape does not change its side lengths or interior corner angles.',
    solutionSteps: [
      'Rotating a figure preserves all side lengths and interior angles.',
      'Since the figure still has 4 equal sides and four 90° angles, it remains a square.',
    ],
    conceptSummary: 'Orientation invariance of squares',
    verificationRuleId: 'ch08-q03',
  },
  {
    id: 'ch08-q04',
    chapterId: 'ch-08',
    sectionId: '8.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'In rectangle PQRS, the two diagonals PR and QS intersect at point M. If PM = 6 cm, what is the full length of diagonal QS in centimetres?',
    verifiedNumericAnswer: 12,
    verifiedAnswerDisplay: '12',
    hint: 'Diagonals of a rectangle are equal and cut each other exactly in half.',
    solutionSteps: [
      'Since M is the midpoint of diagonal PR, full length PR = 2 × 6 = 12 cm.',
      'Because both diagonals of a rectangle are equal in length, QS = PR = 12 cm.',
    ],
    conceptSummary: 'Equal bisecting diagonals in a rectangle',
    verificationRuleId: 'ch08-q04',
  },
  {
    id: 'ch08-q05',
    chapterId: 'ch-08',
    sectionId: '8.3',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A diagonal is drawn across a square from one corner to the opposite corner. What angle (in degrees) does this diagonal make with one of the square’s sides?',
    verifiedNumericAnswer: 45,
    verifiedAnswerDisplay: '45',
    hint: 'Each corner of a square is 90°, and the diagonal splits it into two equal angles.',
    solutionSteps: [
      'Each interior corner angle of a square measures 90°.',
      'By symmetry, the diagonal bisects the corner angle: 90° ÷ 2 = 45°.',
    ],
    conceptSummary: 'Diagonal angle in a square',
    verificationRuleId: 'ch08-q05',
  },
  {
    id: 'ch08-q06',
    chapterId: 'ch-08',
    sectionId: '8.4',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Points A and B are 12 cm apart. You want to draw equal-radius compass arcs from A and B that intersect at two points equidistant from A and B. Which compass radius will work?',
    options: ['4 cm', '5 cm', '6 cm', '8 cm'],
    correctOptionIndex: 3,
    verifiedAnswerDisplay: '8 cm',
    hint: 'For two arcs to cross at two distinct points, the radius must be strictly greater than half of AB.',
    solutionSteps: [
      'Half of AB is 12 ÷ 2 = 6 cm.',
      'Radii of 4 cm and 5 cm do not touch; 6 cm touches at only 1 point (the midpoint).',
      'Only 8 cm is strictly greater than 6 cm, so the arcs intersect at two equidistant points.',
    ],
    conceptSummary: 'Intersecting arcs for equidistant points',
    verificationRuleId: 'ch08-q06',
  },
  {
    id: 'ch08-q07',
    chapterId: 'ch-08',
    sectionId: '8.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A wave pattern along a straight line is made of 4 connected semicircles, each drawn with a compass radius of 4 cm. What is the total straight-line span of the wave in centimetres?',
    verifiedNumericAnswer: 32,
    verifiedAnswerDisplay: '32',
    hint: 'Each semicircle covers one diameter (2 × 4 cm) along the line.',
    solutionSteps: [
      'Diameter of each semicircle = 2 × 4 = 8 cm.',
      'Total span of 4 connected semicircles = 4 × 8 = 32 cm.',
    ],
    conceptSummary: 'Compass semicircle wave construction',
    verificationRuleId: 'ch08-q07',
  },
  {
    id: 'ch08-q08',
    chapterId: 'ch-08',
    sectionId: '8.3',
    difficulty: 'Challenge',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Which diagonal property is true for EVERY square, but NOT always true for a non-square rectangle?',
    options: [
      'The two diagonals have equal lengths',
      'The two diagonals bisect each other',
      'The two diagonals intersect at a 90° right angle',
      'The two diagonals lie inside the shape',
    ],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'The two diagonals intersect at a 90° right angle',
    hint: 'Think of a very long, thin rectangle—do its diagonals cross at a right angle?',
    solutionSteps: [
      'In both squares and rectangles, diagonals are equal, bisect each other, and stay inside.',
      'Only when all four sides are equal (a square or rhombus) do the diagonals meet perpendicularly at 90°.',
    ],
    conceptSummary: 'Distinguishing square vs rectangle diagonals',
    verificationRuleId: 'ch08-q08',
  },
];

const BONUS_VERIFIED_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'ch08-b01',
    chapterId: 'ch-08',
    sectionId: '8.1',
    difficulty: 'Foundational',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'Two circles touch each other at one outer point. Circle A has radius 5 cm and Circle B has radius 3 cm. What is the distance between their centres in centimetres?',
    verifiedNumericAnswer: 8,
    verifiedAnswerDisplay: '8',
    hint: 'The straight path from centre A to centre B passes right through the touching point.',
    solutionSteps: [
      'From centre A to the touching point is 5 cm.',
      'From the touching point to centre B is 3 cm.',
      'Total centre-to-centre distance = 5 + 3 = 8 cm.',
    ],
    conceptSummary: 'Externally tangent circles',
    verificationRuleId: 'ch08-b01',
  },
  {
    id: 'ch08-b02',
    chapterId: 'ch-08',
    sectionId: '8.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'If you draw a circle of radius 5 cm and step the exact same 5 cm compass opening repeatedly around its circumference, how many equal chords complete one full loop?',
    verifiedNumericAnswer: 6,
    verifiedAnswerDisplay: '6',
    hint: 'Each chord of length r forms an equilateral triangle (60° central angle) with two radii.',
    solutionSteps: [
      'Joining the centre to the ends of a chord of length r forms an equilateral triangle with a 60° angle at the centre.',
      'A full circle is 360°, so 360° ÷ 60° = 6 equal chords fit exactly around the circle.',
    ],
    conceptSummary: 'Six-petal compass rosette',
    verificationRuleId: 'ch08-b02',
  },
];

export const CHAPTER_8_CONTENT: FullChapterContent = {
  summary,
  sections: SECTIONS,
  coreQuizQuestions: CORE_QUIZ_QUESTIONS,
  bonusVerifiedQuestions: BONUS_VERIFIED_QUESTIONS,
  labId: 'ch-08-constructions-lab',
};
