import { Chapter1PatternsLab } from './Chapter1PatternsLab';
import { Chapter2AnglesLab } from './Chapter2AnglesLab';
import { Chapter3NumberPlayLab } from './Chapter3NumberPlayLab';
import { Chapter4DataLab } from './Chapter4DataLab';
import { Chapter5PrimeTimeLab } from './Chapter5PrimeTimeLab';
import { Chapter6PerimeterAreaLab } from './Chapter6PerimeterAreaLab';
import { Chapter7FractionsLab } from './Chapter7FractionsLab';
import { Chapter8ConstructionsLab } from './Chapter8ConstructionsLab';
import { Chapter9SymmetryLab } from './Chapter9SymmetryLab';
import { Chapter10IntegersLab } from './Chapter10IntegersLab';

interface LabRegistryProps {
  labId: string;
  onModeExplored: (mode: string) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

/**
 * Pluggable Interactive Maths Lab registry decoupled from ChapterWorkspace.
 * All 10 NCERT Grade 6 (Ganita Prakash) interactive labs are registered here.
 */
export function LabRegistry({
  labId,
  onModeExplored,
  onAskTutorWithContext,
}: LabRegistryProps) {
  switch (labId) {
    case 'ch-01-patterns-lab':
      return (
        <Chapter1PatternsLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-02-angles-lab':
      return (
        <Chapter2AnglesLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-03-number-play-lab':
      return (
        <Chapter3NumberPlayLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-04-data-lab':
      return (
        <Chapter4DataLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-05-prime-time-lab':
      return (
        <Chapter5PrimeTimeLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-06-perimeter-area-lab':
      return (
        <Chapter6PerimeterAreaLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-07-fractions-lab':
      return (
        <Chapter7FractionsLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-08-constructions-lab':
      return (
        <Chapter8ConstructionsLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-09-symmetry-lab':
      return (
        <Chapter9SymmetryLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    case 'ch-10-integers-lab':
      return (
        <Chapter10IntegersLab
          onModeExplored={onModeExplored}
          onAskTutorWithContext={onAskTutorWithContext}
        />
      );
    default:
      return (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          Interactive Maths Lab coming soon for this chapter.
        </div>
      );
  }
}
