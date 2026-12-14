import type { AssessmentQuestion, FullChapterContent, LessonSection } from '../types';
import { GRADE_6_CHAPTERS } from './chaptersMeta';

const chapter2Summary = GRADE_6_CHAPTERS[1];

export const CHAPTER_2_SECTIONS: LessonSection[] = [
  {
    id: '2.1',
    chapterId: 'ch-02',
    title: 'Points, Line Segments, Lines, and Rays',
    summary:
      'Learn the four foundational building blocks of geometry and how endpoints distinguish a segment, a ray, and an infinite line.',
    coreIdea:
      'A point marks an exact position with no size. Connecting two fixed points creates a line segment with a measurable length. Extending a segment endlessly in one direction forms a ray (like a beam of sunlight), while extending endlessly in both directions creates a line.',
    keyRuleTitle: 'Endpoints Quick Reference',
    keyRuleFormula: 'Segment: 2 endpoints  |  Ray: 1 endpoint  |  Line: 0 endpoints',
    realWorldConnection:
      'A taut skipping rope between two hands models a line segment, a torch beam models a ray, and straight railway tracks stretching toward the horizon model parallel lines.',
    workedExamples: [
      {
        id: 'ex-2-1-a',
        title: 'Naming a Ray Correctly',
        problem:
          'A ray starts at point P and passes through point Q. Is ray PQ the same as ray QP?',
        steps: [
          'In ray notation, the first letter always names the fixed starting endpoint.',
          'Ray PQ starts at P and continues endlessly past Q.',
          'Ray QP starts at Q and continues endlessly past P—pointing the opposite way.',
        ],
        finalAnswer: 'No — ray PQ and ray QP point in opposite directions',
        keyInsight: 'Order of letters matters for rays, though segment PQ and segment QP are identical.',
      },
    ],
    quickCheckPrompt: 'How many different lines can pass through two distinct points A and B?',
    quickCheckAnswer: 'Exactly one unique line passes through two distinct points.',
  },
  {
    id: '2.2',
    chapterId: 'ch-02',
    title: 'Understanding Angles as Turns',
    summary:
      'An angle measures the amount of turn between two rays meeting at a shared corner called the vertex.',
    coreIdea:
      'Think of opening a door or watching the hands of a clock sweep around the dial. The size of an angle depends ONLY on how wide the turn is—not on how long you draw the arms (rays) of the angle.',
    keyRuleTitle: 'Turns and Degrees',
    keyRuleFormula: '1 full turn = 360°  |  ½ turn = 180°  |  ¼ turn = 90°',
    realWorldConnection:
      'Compass bearings, roof pitches, bicycle frame geometry, and clock dials all describe rotation using degrees out of a 360° circle.',
    workedExamples: [
      {
        id: 'ex-2-2-a',
        title: 'Finding Clock Hand Angles',
        problem: 'What is the smaller angle between the hour and minute hands of a clock at 4:00?',
        steps: [
          'A full circle of 360° is divided equally into 12 hour marks: 360° ÷ 12 = 30° per hour space.',
          'At 4:00, the minute hand points to 12 and the hour hand points to 4 (4 hour spaces apart).',
          'Multiply: 4 × 30° = 120°.',
        ],
        finalAnswer: '120°',
        keyInsight: 'Every hour mark on a clock dial represents a neat 30° turn.',
      },
    ],
    quickCheckPrompt: 'Does extending the arms of a 45° angle make the angle larger?',
    quickCheckAnswer: 'No — angle size depends only on the amount of turn between the arms, still 45°.',
  },
  {
    id: '2.3',
    chapterId: 'ch-02',
    title: 'Comparing Angles Visually and Directly',
    summary:
      'Compare angles accurately by overlaying vertices and one arm, or by benchmarking against a familiar square corner (90°).',
    coreIdea:
      'Before reaching for a protractor, strong mathematicians estimate angles by comparing them to a right angle (a crisp square book corner = 90°) and a straight line (180°). This habit prevents misreading protractor scales later.',
    keyRuleTitle: 'Benchmark Strategy',
    keyRuleFormula: 'Smaller than a square corner (< 90°)  vs.  Wider than a square corner (> 90°)',
    realWorldConnection:
      'Carpenters carry a steel try-square to check whether cabinet corners are truly 90° before gluing joints.',
    workedExamples: [
      {
        id: 'ex-2-3-a',
        title: 'Estimating Before Measuring',
        problem:
          'An angle opens slightly wider than a right angle (90°) but is far smaller than a straight line (180°). Which estimate is most sensible: 35°, 110°, or 175°?',
        steps: [
          '35° is smaller than a right angle (90°), so rule it out.',
          '175° is almost completely flat like a straight line (180°), so rule it out.',
          '110° sits neatly just past 90°—matching the visual opening.',
        ],
        finalAnswer: '110°',
        keyInsight: 'Always ask "Is it sharper or wider than 90°?" before choosing a number.',
      },
    ],
    quickCheckPrompt: 'Half of a right angle measures how many degrees?',
    quickCheckAnswer: '45° (since 90° ÷ 2 = 45°).',
  },
  {
    id: '2.4',
    chapterId: 'ch-02',
    title: 'Right, Acute, Obtuse, Straight, and Reflex Angles',
    summary:
      'Classify every angle cleanly by its degree range from 0° all the way to a full 360° rotation.',
    coreIdea:
      'Angles are grouped into clear families: Acute (between 0° and 90°), Right (exactly 90°), Obtuse (between 90° and 180°), Straight (exactly 180°), Reflex (between 180° and 360°), and Complete (360°). Every non-straight angle also has a partner reflex angle on the outside totaling 360°.',
    keyRuleTitle: 'Complete Angle Classification',
    keyRuleFormula:
      'Acute (0°–90°) · Right (90°) · Obtuse (90°–180°) · Straight (180°) · Reflex (180°–360°)',
    realWorldConnection:
      'Scissors open through acute and obtuse angles, an open laptop screen sits at an obtuse angle (~115°), and a fully folded-back tablet hinge passes into a reflex angle.',
    workedExamples: [
      {
        id: 'ex-2-4-a',
        title: 'Finding a Matching Reflex Angle',
        problem: 'If the interior angle between two rays is 72°, what is the reflex angle going around the outside?',
        steps: [
          'A complete turn around the vertex equals 360°.',
          'Subtract the interior angle from 360°: 360° − 72° = 288°.',
          'Verify: 288° lies between 180° and 360°, confirming it is a reflex angle.',
        ],
        finalAnswer: '288°',
        keyInsight: 'Interior angle + matching reflex angle always add up to 360°.',
      },
    ],
    quickCheckPrompt: 'What type of angle is 91°?',
    quickCheckAnswer: 'Obtuse — even 1° past 90° makes it strictly greater than a right angle.',
  },
  {
    id: '2.5',
    chapterId: 'ch-02',
    title: 'Measuring and Drawing Angles with a Protractor',
    summary:
      'Master inner and outer protractor scales without confusion by aligning the centre mark and zero baseline cleanly.',
    coreIdea:
      'A semicircular protractor has two scales (0° to 180° going left-to-right and right-to-left). Always place the centre point directly on the vertex, align one ray along a 0° baseline, and read the scale that STARTS at 0° on that aligned ray.',
    keyRuleTitle: 'The Zero-Scale Golden Rule',
    keyRuleFormula: 'Align Vertex → Match 0° Baseline → Count Up From 0°',
    realWorldConnection:
      'Surveyors, pilots, and architects rely on angle instruments (theodolites and protractors) to map land boundaries and align roads accurately.',
    workedExamples: [
      {
        id: 'ex-2-5-a',
        title: 'Angles on a Straight Line',
        problem:
          'A straight line (180°) is divided by a ray into two neighbouring angles. One angle measures 65°. Find the other angle.',
        steps: [
          'A straight line always forms a 180° straight angle.',
          'Subtract the known angle from 180°: 180° − 65° = 115°.',
          'Check: 65° + 115° = 180°.',
        ],
        finalAnswer: '115°',
        keyInsight: 'Two angles forming a straight line always sum to 180°.',
      },
    ],
    quickCheckPrompt: 'If one ray points to 20° and the other to 95° on the same protractor scale, what is the angle between them?',
    quickCheckAnswer: '75° (subtract the two readings on the same scale: 95° − 20° = 75°).',
  },
];

export const CHAPTER_2_CORE_QUIZ: AssessmentQuestion[] = [
  {
    id: 'ch02-q01',
    chapterId: 'ch-02',
    sectionId: '2.1',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'Which geometric figure has exactly one fixed starting endpoint and extends endlessly in one direction?',
    options: ['Line segment', 'Ray', 'Line', 'Polygon'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: 'Ray',
    hint: 'Think of a beam of light starting at a torch bulb and travelling forward forever.',
    solutionSteps: [
      'A line segment has 2 endpoints and a finite length.',
      'A line has 0 endpoints and extends endlessly in both directions.',
      'A ray has exactly 1 fixed endpoint and extends endlessly in one direction.',
    ],
    conceptSummary: 'A ray has 1 fixed endpoint and extends infinitely one way.',
    verificationRuleId: 'ch02-q01',
  },
  {
    id: 'ch02-q02',
    chapterId: 'ch-02',
    sectionId: '2.2',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'A full turn measures 360°. How many degrees are in a quarter turn (one right angle)?',
    options: ['45°', '60°', '90°', '180°'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '90°',
    hint: 'Divide a full 360° turn into 4 equal quarters.',
    solutionSteps: [
      'One full turn equals 360°.',
      'Divide by 4 to find a quarter turn: 360° ÷ 4 = 90°.',
      'A 90° turn is called a right angle.',
    ],
    conceptSummary: 'One quarter of a full 360° turn is a 90° right angle.',
    verificationRuleId: 'ch02-q02',
  },
  {
    id: 'ch02-q03',
    chapterId: 'ch-02',
    sectionId: '2.3',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Two rays meet at a vertex to form an angle of 135°. How is this angle classified?',
    diagram: { type: 'angle-measure', degrees: 135, label: '135°' },
    options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Reflex angle'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'Obtuse angle',
    hint: 'Check whether 135° falls between 0°–90°, 90°–180°, or 180°–360°.',
    solutionSteps: [
      'Compare 135° with 90° and 180°: 90° < 135° < 180°.',
      'Any angle strictly greater than 90° and strictly less than 180° is an obtuse angle.',
    ],
    conceptSummary: 'Angles between 90° and 180° are obtuse angles.',
    verificationRuleId: 'ch02-q03',
  },
  {
    id: 'ch02-q04',
    chapterId: 'ch-02',
    sectionId: '2.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'An angle opens wider than a straight line and measures 210°. What type of angle is it?',
    diagram: { type: 'angle-measure', degrees: 210, label: '210°' },
    options: ['Obtuse angle', 'Straight angle', 'Reflex angle', 'Complete angle'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'Reflex angle',
    hint: 'Angles strictly larger than 180° and smaller than 360° have a special name.',
    solutionSteps: [
      'A straight angle is 180° and a complete turn is 360°.',
      'Because 180° < 210° < 360°, 210° is a reflex angle.',
    ],
    conceptSummary: 'Angles strictly between 180° and 360° are reflex angles.',
    verificationRuleId: 'ch02-q04',
  },
  {
    id: 'ch02-q05',
    chapterId: 'ch-02',
    sectionId: '2.2',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'On an analog clock showing exactly 4:00, what is the smaller angle (in degrees) between the hour hand and the minute hand?',
    verifiedNumericAnswer: 120,
    verifiedAnswerDisplay: '120',
    hint: 'Each hour space on a clock face is 360° ÷ 12 = 30°. Count how many spaces separate 12 and 4.',
    solutionSteps: [
      'A 12-hour clock divides 360° into 12 equal parts of 30° each.',
      'At 4:00, the hands are 4 hour spaces apart.',
      'Multiply: 4 × 30° = 120°.',
    ],
    conceptSummary: 'Clock dial spacing equals 30° per hour mark.',
    verificationRuleId: 'ch02-q05',
  },
  {
    id: 'ch02-q06',
    chapterId: 'ch-02',
    sectionId: '2.5',
    difficulty: 'Application',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'A straight angle (180°) is split into two neighbouring angles at a vertex. If one angle measures 65°, enter the measure (in degrees) of the other angle.',
    verifiedNumericAnswer: 115,
    verifiedAnswerDisplay: '115',
    hint: 'The two angles together make a straight line (180°). Subtract 65° from 180°.',
    solutionSteps: [
      'Angles along a straight line always total 180°.',
      'Subtract: 180 − 65 = 115.',
      'Verify: 65° + 115° = 180°.',
    ],
    conceptSummary: 'Two angles forming a straight line sum to 180°.',
    verificationRuleId: 'ch02-q06',
  },
  {
    id: 'ch02-q07',
    chapterId: 'ch-02',
    sectionId: '2.5',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt:
      'A student aligns one ray of an angle with 0° on the inner protractor scale. The second ray points to 55° on the inner scale and 125° on the outer scale. Visually, the angle is clearly narrower than a right angle. What is its true measure?',
    diagram: { type: 'angle-measure', degrees: 55, label: '?' },
    options: ['35°', '55°', '125°', '145°'],
    correctOptionIndex: 1,
    verifiedAnswerDisplay: '55°',
    hint: 'Always read the same scale that starts at 0° on your baseline—and check that your answer is less than 90°.',
    solutionSteps: [
      'The baseline starts at 0° on the inner scale, so read the inner scale.',
      'The inner scale shows 55°, which also matches the visual benchmark (narrower than 90°).',
    ],
    conceptSummary: 'Read the protractor scale starting at 0° and cross-check with a 90° benchmark.',
    verificationRuleId: 'ch02-q07',
  },
  {
    id: 'ch02-q08',
    chapterId: 'ch-02',
    sectionId: '2.4',
    difficulty: 'Challenge',
    format: 'numeric',
    origin: 'curated-verified',
    prompt:
      'An acute angle between two rays measures 72°. Enter the measure (in degrees) of its matching reflex angle going the long way around the vertex.',
    verifiedNumericAnswer: 288,
    verifiedAnswerDisplay: '288',
    hint: 'Both angles together complete a full 360° circle around the vertex.',
    solutionSteps: [
      'A full turn around a point is 360°.',
      'Subtract the acute angle: 360 − 72 = 288.',
      'Check: 72° + 288° = 360°.',
    ],
    conceptSummary: 'An angle and its reflex partner always sum to 360°.',
    verificationRuleId: 'ch02-q08',
  },
];

export const CHAPTER_2_BONUS_VERIFIED: AssessmentQuestion[] = [
  {
    id: 'ch02-b01',
    chapterId: 'ch-02',
    sectionId: '2.2',
    difficulty: 'Application',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'At exactly 5:00 on an analog clock, what is the smaller angle between the hour and minute hands?',
    options: ['120°', '135°', '150°', '165°'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: '150°',
    hint: 'Multiply 5 hour spaces by 30° per hour space.',
    solutionSteps: [
      'Each hour space on a clock face equals 30°.',
      'At 5:00, there are 5 spaces between 12 and 5.',
      '5 × 30° = 150°.',
    ],
    conceptSummary: 'At 5:00 the clock hands form a 150° obtuse angle.',
    verificationRuleId: 'ch02-b01',
  },
  {
    id: 'ch02-b02',
    chapterId: 'ch-02',
    sectionId: '2.4',
    difficulty: 'Foundational',
    format: 'mcq',
    origin: 'curated-verified',
    prompt: 'Two right angles placed side by side at a shared vertex form which type of angle?',
    options: ['Acute angle (45°)', 'Obtuse angle (120°)', 'Straight angle (180°)', 'Complete angle (360°)'],
    correctOptionIndex: 2,
    verifiedAnswerDisplay: 'Straight angle (180°)',
    hint: 'Add 90° + 90°.',
    solutionSteps: [
      'One right angle equals 90°.',
      'Two right angles sum to 90° + 90° = 180°.',
      'An angle of exactly 180° is a straight angle.',
    ],
    conceptSummary: 'Two right angles equal one straight angle (180°).',
    verificationRuleId: 'ch02-b02',
  },
];

export const CHAPTER_2_CONTENT: FullChapterContent = {
  summary: chapter2Summary,
  sections: CHAPTER_2_SECTIONS,
  coreQuizQuestions: CHAPTER_2_CORE_QUIZ,
  bonusVerifiedQuestions: CHAPTER_2_BONUS_VERIFIED,
  labId: 'ch-02-angles-lab',
};
