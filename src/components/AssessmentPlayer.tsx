import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { AssessmentQuestion, LessonSection, QuestionDifficulty } from '../curriculum/types';
import type { QuizAttemptRecord } from '../storage/progressStorage';
import { QuestionDiagram } from './QuestionDiagram';
import { CertificateBox } from './CertificateBox';

interface AssessmentPlayerProps {
  chapterId: string;
  chapterTitle: string;
  aiAvailable: boolean;
  coreQuestions: AssessmentQuestion[];
  bonusVerifiedQuestions: AssessmentQuestion[];
  sections: LessonSection[];
  onAttemptCompleted: (attempt: QuizAttemptRecord) => void;
  onAskTutorWithContext: (sectionTitle: string, promptContext: string) => void;
}

/**
 * Returns a copy of each multiple-choice question with its options in a fresh random order,
 * remapping correctOptionIndex so the right answer is no longer always in the same slot.
 */
function shuffleQuestionOptions(list: AssessmentQuestion[]): AssessmentQuestion[] {
  return list.map((q) => {
    if (q.format !== 'mcq' || !q.options || q.correctOptionIndex === undefined) return q;
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return {
      ...q,
      options: order.map((i) => q.options![i]),
      correctOptionIndex: order.indexOf(q.correctOptionIndex),
    };
  });
}

/** Accepts typographic minus signs (−, –, —) that some phone keyboards insert. */
export function parseStudentNumber(raw: string): number {
  const cleaned = raw.trim().replace(/,/g, '').replace(/[\u2212\u2013\u2014]/g, '-').replace(/\s+/g, '');
  return cleaned.length === 0 ? NaN : Number(cleaned);
}

interface CheckedAnswerState {
  isCorrect: boolean;
  submittedDisplay: string;
}

export function AssessmentPlayer({
  chapterId,
  chapterTitle,
  aiAvailable,
  coreQuestions,
  bonusVerifiedQuestions,
  sections,
  onAttemptCompleted,
  onAskTutorWithContext,
}: AssessmentPlayerProps) {
  const [quizMode, setQuizMode] = useState<'core-quiz' | 'ai-practice'>('core-quiz');
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(() =>
    shuffleQuestionOptions(coreQuestions)
  );
  const [currentIdx, setCurrentIdx] = useState<number>(0);

  // Per-question draft inputs
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [numericInputs, setNumericInputs] = useState<Record<string, string>>({});
  const [checkedStates, setCheckedStates] = useState<Record<string, CheckedAnswerState>>({});
  const [curatedHintsShown, setCuratedHintsShown] = useState<Record<string, boolean>>({});
  const [aiHints, setAiHints] = useState<Record<string, { text: string; concept: string }>>({});
  const [aiHintLoading, setAiHintLoading] = useState<boolean>(false);
  const [aiHintError, setAiHintError] = useState<string | null>(null);
  const [hintsUsedCount, setHintsUsedCount] = useState<number>(0);

  // Quiz completion state
  const [finished, setFinished] = useState<boolean>(false);

  // Extra practice generation state
  const [practiceSectionId, setPracticeSectionId] = useState<string>(sections[0]?.id ?? '');
  const [practiceDifficulty, setPracticeDifficulty] = useState<QuestionDifficulty>('Application');
  const [generatingPractice, setGeneratingPractice] = useState<boolean>(false);
  const [practiceStatusMessage, setPracticeStatusMessage] = useState<string | null>(null);

  const currentQ = questions[currentIdx];
  const checked = currentQ ? checkedStates[currentQ.id] : undefined;
  const sectionObj = sections.find((s) => s.id === currentQ?.sectionId);

  const resetRunner = (
    nextQuestions: AssessmentQuestion[],
    nextMode: 'core-quiz' | 'ai-practice'
  ) => {
    setQuestions(shuffleQuestionOptions(nextQuestions));
    setQuizMode(nextMode);
    setCurrentIdx(0);
    setSelectedOptions({});
    setNumericInputs({});
    setCheckedStates({});
    setCuratedHintsShown({});
    setAiHints({});
    setAiHintError(null);
    setHintsUsedCount(0);
    setFinished(false);
  };

  const handleCheckAnswer = () => {
    if (!currentQ || checked) return;

    if (currentQ.format === 'mcq') {
      const chosenIdx = selectedOptions[currentQ.id];
      if (chosenIdx === undefined) return;
      const isCorrect = chosenIdx === currentQ.correctOptionIndex;
      setCheckedStates((prev) => ({
        ...prev,
        [currentQ.id]: {
          isCorrect,
          submittedDisplay: currentQ.options?.[chosenIdx] ?? '',
        },
      }));
    } else {
      const raw = (numericInputs[currentQ.id] ?? '').trim();
      if (!raw) return;
      const parsed = parseStudentNumber(raw);
      const isCorrect =
        Number.isFinite(parsed) &&
        currentQ.verifiedNumericAnswer !== undefined &&
        Math.abs(parsed - currentQ.verifiedNumericAnswer) < 1e-6;
      setCheckedStates((prev) => ({
        ...prev,
        [currentQ.id]: {
          isCorrect,
          submittedDisplay: raw,
        },
      }));
    }
  };

  const handleShowCuratedHint = () => {
    if (!currentQ) return;
    if (!curatedHintsShown[currentQ.id]) {
      setCuratedHintsShown((prev) => ({ ...prev, [currentQ.id]: true }));
      setHintsUsedCount((c) => c + 1);
    }
  };

  const handleRequestAiHint = async () => {
    if (!currentQ || aiHintLoading) return;
    if (!aiAvailable) {
      handleShowCuratedHint();
      return;
    }

    setAiHintLoading(true);
    setAiHintError(null);

    try {
      const studentAttempt =
        currentQ.format === 'mcq' && selectedOptions[currentQ.id] !== undefined
          ? currentQ.options?.[selectedOptions[currentQ.id]]
          : numericInputs[currentQ.id];

      const res = await fetch('/api/ai/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionPrompt: currentQ.prompt,
          sectionTitle: sectionObj
            ? `${chapterTitle} · Section ${sectionObj.id}: ${sectionObj.title}`
            : chapterTitle,
          hintLevel: curatedHintsShown[currentQ.id] ? 2 : 1,
          studentAttempt,
          // Lets the hint coach make sure its nudge points towards the verified answer (never revealed)
          verifiedAnswer: currentQ.verifiedAnswerDisplay,
        }),
      });

      const data = (await res.json()) as {
        hintText?: string;
        focusConcept?: string;
        error?: string;
      };

      if (!res.ok || data.error) {
        setAiHintError(data.error || 'Could not load AI hint right now.');
        return;
      }

      setAiHints((prev) => ({
        ...prev,
        [currentQ.id]: {
          text: data.hintText || currentQ.hint,
          concept: data.focusConcept || 'Key Concept',
        },
      }));
      setHintsUsedCount((c) => c + 1);
    } catch {
      setAiHintError('Live AI hint unavailable right now. Use the verified hint above.');
    } finally {
      setAiHintLoading(false);
    }
  };

  const handleNextOrFinish = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setAiHintError(null);
      return;
    }

    const total = questions.length;
    const correctCount = questions.filter((q) => checkedStates[q.id]?.isCorrect).length;
    const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const weakSet = new Set<string>();
    for (const q of questions) {
      if (!checkedStates[q.id]?.isCorrect) {
        weakSet.add(q.sectionId);
      }
    }

    const record: QuizAttemptRecord = {
      id: `att-${Date.now()}`,
      chapterId,
      mode: quizMode,
      scorePercent,
      correctCount,
      totalQuestions: total,
      hintsUsed: hintsUsedCount,
      weakSections: Array.from(weakSet),
      completedAt: new Date().toISOString(),
    };

    onAttemptCompleted(record);
    setFinished(true);
  };

  const handleLoadCuratedBonus = () => {
    const fallbackSet = bonusVerifiedQuestions.slice(0, 4);
    if (fallbackSet.length === 0) return;
    setPracticeStatusMessage(
      `Loaded ${fallbackSet.length} curated verified bonus question${fallbackSet.length === 1 ? '' : 's'} for extra practice.`
    );
    resetRunner(fallbackSet, 'ai-practice');
  };

  const handleGenerateExtraPractice = async () => {
    if (generatingPractice) return;
    if (!aiAvailable) {
      handleLoadCuratedBonus();
      return;
    }

    setGeneratingPractice(true);
    setPracticeStatusMessage(null);

    const targetSec = sections.find((s) => s.id === practiceSectionId) ?? sections[0];

    try {
      const res = await fetch('/api/ai/practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapterId,
          chapterTitle,
          sectionId: targetSec?.id ?? practiceSectionId,
          sectionTitle: targetSec?.title ?? chapterTitle,
          difficulty: practiceDifficulty,
          count: 2,
        }),
      });

      const data = (await res.json()) as {
        questions?: Array<{
          id: string;
          sectionId: string;
          difficulty: QuestionDifficulty;
          prompt: string;
          options: string[];
          correctOptionIndex: number;
          hint: string;
          solutionSteps: string[];
          conceptSummary: string;
        }>;
        verifiedCount?: number;
        rejectedCount?: number;
        error?: string;
      };

      if (res.ok && Array.isArray(data.questions) && data.questions.length > 0) {
        const mapped: AssessmentQuestion[] = data.questions.map((item) => ({
          id: item.id,
          chapterId,
          sectionId: item.sectionId,
          difficulty: item.difficulty,
          format: 'mcq',
          origin: 'ai-verified',
          prompt: item.prompt,
          options: item.options,
          correctOptionIndex: item.correctOptionIndex,
          verifiedAnswerDisplay: item.options[item.correctOptionIndex] ?? '',
          hint: item.hint,
          solutionSteps: item.solutionSteps,
          conceptSummary: item.conceptSummary,
        }));

        const rejectedNote =
          data.rejectedCount && data.rejectedCount > 0
            ? ` (${data.rejectedCount} unverified draft rejected by accuracy gate)`
            : '';

        setPracticeStatusMessage(
          `Loaded ${mapped.length} independently verified AI practice question${mapped.length === 1 ? '' : 's'}${rejectedNote}.`
        );
        resetRunner(mapped, 'ai-practice');
        return;
      }

      const fallbackSet = bonusVerifiedQuestions.slice(0, 3);
      setPracticeStatusMessage(
        data.error
          ? `${data.error} Switched to ${fallbackSet.length} curated verified bonus questions instead.`
          : `AI validation gate rejected inconsistent drafts, so we loaded ${fallbackSet.length} curated verified bonus questions instead.`
      );
      resetRunner(fallbackSet, 'ai-practice');
    } catch {
      const fallbackSet = bonusVerifiedQuestions.slice(0, 3);
      setPracticeStatusMessage(
        `Live AI server offline. Loaded ${fallbackSet.length} curated verified bonus questions instead.`
      );
      resetRunner(fallbackSet, 'ai-practice');
    } finally {
      setGeneratingPractice(false);
    }
  };

  const canCheckCurrent =
    currentQ &&
    !checked &&
    (currentQ.format === 'mcq'
      ? selectedOptions[currentQ.id] !== undefined
      : (numericInputs[currentQ.id] ?? '').trim().length > 0);

  // Finished Summary View
  if (finished) {
    const total = questions.length;
    const correctCount = questions.filter((q) => checkedStates[q.id]?.isCorrect).length;
    const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const weakSections = Array.from(
      new Set(questions.filter((q) => !checkedStates[q.id]?.isCorrect).map((q) => q.sectionId))
    );

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold text-navy-700">
                {quizMode === 'core-quiz'
                  ? 'Core Verified Assessment Complete'
                  : 'Verified Extra Practice Complete'}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy-900">
                You scored {scorePercent}% ({correctCount} of {total})
              </h3>
            </div>
            <div className="text-right font-mono tabular-nums">
              <p className="text-xs text-slate-500">Status</p>
              <p
                className={`text-sm font-bold ${
                  scorePercent >= 85
                    ? 'text-emerald-700'
                    : scorePercent >= 60
                      ? 'text-navy-900'
                      : 'text-amber-700'
                }`}
              >
                {scorePercent >= 85
                  ? 'Mastered'
                  : scorePercent >= 60
                    ? 'Proficient'
                    : 'Keep Practising'}
              </p>
            </div>
          </div>

          {/* Standard LearnwithNitin certificate for finishing the chapter quiz */}
          {quizMode === 'core-quiz' && (
            <CertificateBox
              quiz="Grade 6 Maths Chapter Quiz"
              detail={chapterTitle}
              score={correctCount}
              total={total}
            />
          )}

          {/* Section Breakdown */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-navy-900">Question Review</p>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              {questions.map((q, idx) => {
                const state = checkedStates[q.id];
                return (
                  <div
                    key={q.id}
                    className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {state?.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span className="font-mono text-slate-500">Q{idx + 1}</span>
                      <span className="font-medium text-slate-800 truncate">
                        Section {q.sectionId} · {q.conceptSummary}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-slate-600">
                      Answer: {q.verifiedAnswerDisplay}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {weakSections.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900">
              <span className="font-semibold">Recommended sections to revise: </span>
              {weakSections
                .map((id) => {
                  const sec = sections.find((s) => s.id === id);
                  return sec ? `Section ${sec.id} (${sec.title})` : `Section ${id}`;
                })
                .join(' · ')}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => resetRunner(coreQuestions, 'core-quiz')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake {coreQuestions.length}-Question Core Quiz</span>
            </button>
            <button
              type="button"
              onClick={handleGenerateExtraPractice}
              disabled={generatingPractice}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              {generatingPractice ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {aiAvailable ? 'Generate Verified Extra Practice' : 'Try Verified Bonus Questions'}
              </span>
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Main Question Card */}
      <div className="lg:col-span-8 space-y-4">
        {practiceStatusMessage && (
          <div className="bg-navy-50 border border-navy-900/15 rounded-xl px-4 py-3 text-xs text-navy-900 flex items-center justify-between gap-3">
            <span>{practiceStatusMessage}</span>
            {quizMode === 'ai-practice' && (
              <button
                type="button"
                onClick={() => {
                  setPracticeStatusMessage(null);
                  resetRunner(coreQuestions, 'core-quiz');
                }}
                className="font-semibold underline whitespace-nowrap cursor-pointer"
              >
                Return to Core Quiz
              </button>
            )}
          </div>
        )}

        {currentQ && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            {/* Unboxed Question Header Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono tabular-nums font-semibold text-navy-900">
                  Question {currentIdx + 1} of {questions.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>Section {currentQ.sectionId}</span>
                <span aria-hidden="true">·</span>
                <span>{currentQ.difficulty}</span>
              </div>

              <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {currentQ.origin === 'curated-verified'
                    ? 'Curated · Verified Answer'
                    : 'AI Practice · Independently Verified'}
                </span>
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold-500 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Question Stem */}
            <p className="text-base sm:text-lg font-medium text-navy-900 leading-relaxed">
              {currentQ.prompt}
            </p>

            {/* Optional Geometric Diagram */}
            {currentQ.diagram && <QuestionDiagram diagram={currentQ.diagram} />}

            {/* Answer Input Area */}
            {currentQ.format === 'mcq' && currentQ.options ? (
              <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOptions[currentQ.id] === idx;
                  const isCorrectOption = idx === currentQ.correctOptionIndex;

                  let styleClass =
                    'bg-white border-slate-200 text-slate-800 hover:border-navy-900';
                  if (checked) {
                    if (isCorrectOption) {
                      styleClass = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                    } else if (isSelected && !isCorrectOption) {
                      styleClass = 'bg-rose-50 border-rose-500 text-rose-950';
                    } else {
                      styleClass = 'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  } else if (isSelected) {
                    styleClass = 'bg-navy-50 border-navy-900 text-navy-900 font-semibold';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={Boolean(checked)}
                      onClick={() =>
                        setSelectedOptions((prev) => ({ ...prev, [currentQ.id]: idx }))
                      }
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold w-6 h-6 rounded-md border border-current/25 inline-flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {checked && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Verified</span>
                        </span>
                      )}
                      {checked && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 shrink-0">
                          <AlertCircle className="w-4 h-4" />
                          <span>Your pick</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                <label
                  htmlFor={`num-input-${currentQ.id}`}
                  className="block text-xs font-semibold text-navy-700"
                >
                  Enter your exact numeric answer
                </label>
                <input
                  id={`num-input-${currentQ.id}`}
                  type="text"
                  inputMode="text"
                  disabled={Boolean(checked)}
                  value={numericInputs[currentQ.id] ?? ''}
                  onChange={(e) =>
                    setNumericInputs((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && canCheckCurrent) handleCheckAnswer();
                  }}
                  placeholder="Type a number (e.g. 12 or -3)..."
                  className="w-full sm:w-72 px-4 py-3 text-base font-mono bg-white border border-slate-300 rounded-xl text-navy-900 focus:outline-none focus:border-navy-900 disabled:bg-slate-50"
                />
              </div>
            )}

            {/* Hints Area */}
            {!checked && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleShowCuratedHint}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-navy-900 cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-gold-600" />
                  <span>{curatedHintsShown[currentQ.id] ? 'Hint Shown' : 'Show Verified Hint'}</span>
                </button>
                {aiAvailable && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">
                      |
                    </span>
                    <button
                      type="button"
                      onClick={handleRequestAiHint}
                      disabled={aiHintLoading}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-navy-700 cursor-pointer disabled:opacity-60"
                    >
                      {aiHintLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                      )}
                      <span>Get AI Nudge</span>
                    </button>
                  </>
                )}
              </div>
            )}

            {curatedHintsShown[currentQ.id] && !checked && (
              <div className="bg-gold-50 border border-gold-500/35 rounded-xl p-4 text-xs text-slate-800 space-y-1">
                <p className="font-semibold text-navy-900">Verified Hint</p>
                <p className="leading-relaxed">{currentQ.hint}</p>
              </div>
            )}

            {aiHints[currentQ.id] && !checked && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-800 space-y-1">
                <p className="font-semibold text-navy-900">
                  AI Tutor Guidance · {aiHints[currentQ.id].concept} (verify each step)
                </p>
                <p className="leading-relaxed">{aiHints[currentQ.id].text}</p>
              </div>
            )}

            {aiHintError && !checked && (
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                {aiHintError}
              </p>
            )}

            {/* Checked Result + Verified Solution Steps */}
            {checked && (
              <div
                className={`rounded-xl border p-5 space-y-4 ${
                  checked.isCorrect
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-rose-50/60 border-rose-200'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {checked.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    )}
                    <p
                      className={`font-display text-base font-bold ${
                        checked.isCorrect ? 'text-emerald-900' : 'text-rose-900'
                      }`}
                    >
                      {checked.isCorrect
                        ? 'Correct!'
                        : `Not quite — Verified Answer is ${currentQ.verifiedAnswerDisplay}`}
                    </p>
                  </div>

                  {aiAvailable && (
                    <button
                      type="button"
                      onClick={() =>
                        onAskTutorWithContext(
                          `Section ${currentQ.sectionId} Quiz Question`,
                          `Question: ${currentQ.prompt} | Student answered: ${checked.submittedDisplay} | Verified answer: ${currentQ.verifiedAnswerDisplay}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:underline cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                      <span>Discuss With AI Tutor</span>
                    </button>
                  )}
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-semibold text-navy-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Verified Solution Explanation</span>
                  </p>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {currentQ.solutionSteps.map((step, sIdx) => (
                      <li key={sIdx} className="leading-relaxed">
                        <span className="font-mono font-semibold text-navy-900 mr-2">
                          {sIdx + 1}.
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {!checked ? (
                <button
                  type="button"
                  disabled={!canCheckCurrent}
                  onClick={handleCheckAnswer}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  className="px-5 py-2.5 text-sm font-semibold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors cursor-pointer"
                >
                  {currentIdx < questions.length - 1 ? 'Next Question' : 'View Quiz Summary'}
                </button>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Right Sidebar: Question Navigator & Verified Extra Practice Builder */}
      <aside className="lg:col-span-4 space-y-5">
        {/* Question Map */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-navy-900">Question Map</span>
            <span className="font-mono tabular-nums text-slate-500">
              {Object.keys(checkedStates).length}/{questions.length} checked
            </span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {questions.map((q, idx) => {
              const st = checkedStates[q.id];
              const isActive = idx === currentIdx;
              let cls = 'bg-slate-50 border-slate-200 text-slate-700';
              if (st?.isCorrect) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900';
              else if (st && !st.isCorrect) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              if (isActive) cls += ' ring-2 ring-navy-900 ring-offset-1 font-bold';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border font-mono text-xs transition-colors cursor-pointer ${cls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Extra Practice Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-navy-700">
              Extra Practice · Accuracy Safeguard Active
            </p>
            <h3 className="font-display text-base font-bold text-navy-900">
              {aiAvailable ? 'Generate Verified Extra Questions' : 'Curated Verified Bonus Set'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {aiAvailable
                ? 'Every AI-generated problem passes an independent server-side mathematical verification check before it is shown.'
                : 'Practice extra deterministically verified problems for this chapter—works completely in your browser.'}
            </p>
          </div>

          {aiAvailable ? (
            <div className="space-y-3">
              <div>
                <label
                  htmlFor="practice-section-select"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Target Section
                </label>
                <select
                  id="practice-section-select"
                  value={practiceSectionId}
                  onChange={(e) => setPracticeSectionId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:outline-none focus:border-navy-900"
                >
                  {sections.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.id} — {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="practice-diff-select"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Difficulty
                </label>
                <select
                  id="practice-diff-select"
                  value={practiceDifficulty}
                  onChange={(e) => setPracticeDifficulty(e.target.value as QuestionDifficulty)}
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:outline-none focus:border-navy-900"
                >
                  <option value="Foundational">Foundational</option>
                  <option value="Application">Application</option>
                  <option value="Challenge">Challenge</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleGenerateExtraPractice}
                disabled={generatingPractice}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {generatingPractice ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Generating & Verifying Math...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    <span>Generate Verified Practice</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLoadCuratedBonus}
              disabled={bonusVerifiedQuestions.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              <span>Load {bonusVerifiedQuestions.length} Verified Bonus Questions</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
