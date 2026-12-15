import { useCallback, useEffect, useState } from 'react';
import { AiTutorDrawer, type TutorContextPayload } from './components/AiTutorDrawer';
import { ChapterPreviewView } from './components/ChapterPreviewView';
import { ChapterWorkspace, type ChapterTab } from './components/ChapterWorkspace';
import { DashboardView } from './components/DashboardView';
import { ProgressView } from './components/ProgressView';
import { TopNav, type AcademyRoute } from './components/TopNav';
import {
  getAllCuratedVerificationAudit,
  getAvailableFullChapters,
  getFullChapterContent,
  getGrade6Chapters,
} from './curriculum/registry';
import type { ChapterSummary } from './curriculum/types';
import {
  localProgressStorage,
  type AcademyProgressState,
  type QuizAttemptRecord,
} from './storage/progressStorage';
import { BRAND_LOGO_URL, FACEBOOK_PAGE_URL, FACEBOOK_QR_URL } from './utils/assetPaths';

interface ParsedHashRoute {
  route: AcademyRoute;
  chapterId?: string;
  tab?: ChapterTab;
}

function parseHashRoute(hash: string): ParsedHashRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'dashboard') return { route: 'dashboard' };
  if (clean === 'chapters') return { route: 'chapters' };
  if (clean === 'progress') return { route: 'progress' };

  const chapterMatch = clean.match(/^chapter\/(ch-\d{2})(?:\/(learn|lab|quiz))?$/);
  if (chapterMatch) {
    const chapterId = chapterMatch[1];
    const tab = (chapterMatch[2] as ChapterTab | undefined) ?? 'learn';
    if (getFullChapterContent(chapterId)) {
      return { route: 'chapter', chapterId, tab };
    }
  }
  return { route: 'dashboard' };
}

function syncHash(route: AcademyRoute, chapterId?: string, tab?: ChapterTab) {
  let nextHash = '#dashboard';
  if (route === 'chapters') nextHash = '#chapters';
  else if (route === 'progress') nextHash = '#progress';
  else if (route === 'chapter' && chapterId) {
    nextHash = `#chapter/${chapterId}/${tab ?? 'learn'}`;
  }
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', nextHash);
  }
}

export default function App() {
  const chapters = getGrade6Chapters();
  const fullChapters = getAvailableFullChapters();

  const [progress, setProgress] = useState<AcademyProgressState>(() =>
    localProgressStorage.load()
  );

  const initialHash = parseHashRoute(window.location.hash);

  const [route, setRoute] = useState<AcademyRoute>(initialHash.route);
  const [activeChapterId, setActiveChapterId] = useState<string>(() => {
    if (initialHash.chapterId && getFullChapterContent(initialHash.chapterId)) {
      return initialHash.chapterId;
    }
    return getFullChapterContent(progress.lastActiveChapterId)
      ? progress.lastActiveChapterId
      : 'ch-01';
  });
  const [chapterTab, setChapterTab] = useState<ChapterTab>(initialHash.tab ?? 'learn');
  const [activeSectionId, setActiveSectionId] = useState<string | undefined>(undefined);
  const [previewChapter, setPreviewChapter] = useState<ChapterSummary | null>(null);

  // Detect whether the Express Gemini AI server is reachable (gracefully degrades on static/GitHub Pages hosting)
  const [aiAvailable, setAiAvailable] = useState<boolean>(false);

  const activeChapter = getFullChapterContent(activeChapterId) ?? fullChapters[0];
  const activeChapterTitle = `Chapter ${String(activeChapter.summary.chapterNumber).padStart(2, '0')}: ${activeChapter.summary.title}`;

  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorContext, setTutorContext] = useState<TutorContextPayload>({
    chapterId: activeChapter.summary.id,
    chapterTitle: activeChapterTitle,
  });

  // Verify curated math question bank integrity across all live chapters on startup
  useEffect(() => {
    const audit = getAllCuratedVerificationAudit();
    if (audit.failures.length > 0) {
      console.error('[Math Verification Audit] Failures detected:', audit.failures);
    }
  }, []);

  // Probe /api/ai/health once on mount so static hosting smoothly switches to offline verified mode
  useEffect(() => {
    let cancelled = false;
    fetch('/api/ai/health')
      .then(async (res) => {
        if (!res.ok) return false;
        const ct = res.headers.get('content-type') ?? '';
        if (!ct.includes('application/json')) return false;
        const data = (await res.json()) as { configured?: boolean };
        return Boolean(data.configured);
      })
      .then((ok) => {
        if (!cancelled) setAiAvailable(ok);
      })
      .catch(() => {
        if (!cancelled) setAiAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Hide every "Ask AI Tutor" button (tagged .ai-only) while no live AI server is reachable
  useEffect(() => {
    document.documentElement.classList.toggle('ai-offline', !aiAvailable);
  }, [aiAvailable]);

  // Listen for browser back/forward or manual hash edits
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRoute(parsed.route);
      if (parsed.chapterId) setActiveChapterId(parsed.chapterId);
      if (parsed.tab) setChapterTab(parsed.tab);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Persist local progress whenever it changes
  useEffect(() => {
    localProgressStorage.save(progress);
  }, [progress]);

  const handleOpenChapter = useCallback(
    (chapterId: string, initialTab: ChapterTab = 'learn', sectionId?: string) => {
      const target = getFullChapterContent(chapterId) ?? fullChapters[0];
      const title = `Chapter ${String(target.summary.chapterNumber).padStart(2, '0')}: ${target.summary.title}`;
      setActiveChapterId(target.summary.id);
      setChapterTab(initialTab);
      setActiveSectionId(sectionId);
      setRoute('chapter');
      syncHash('chapter', target.summary.id, initialTab);
      setTutorContext({ chapterId: target.summary.id, chapterTitle: title });
      setProgress((prev) =>
        prev.lastActiveChapterId === target.summary.id
          ? prev
          : { ...prev, lastActiveChapterId: target.summary.id }
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [fullChapters]
  );

  const handleChangeChapterTab = useCallback(
    (nextTab: ChapterTab) => {
      setChapterTab(nextTab);
      syncHash('chapter', activeChapter.summary.id, nextTab);
    },
    [activeChapter.summary.id]
  );

  const handlePreviewChapter = useCallback((chapter: ChapterSummary) => {
    setPreviewChapter(chapter);
    setRoute('chapter-preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: AcademyRoute) => {
      if (nextRoute === 'chapter') {
        handleOpenChapter(activeChapter.summary.id, chapterTab);
        return;
      }
      setRoute(nextRoute);
      syncHash(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeChapter.summary.id, chapterTab, handleOpenChapter]
  );

  const handleToggleSectionComplete = useCallback(
    (sectionId: string) => {
      const targetId = activeChapter.summary.id;
      setProgress((prev) => {
        const existing = prev.chapters[targetId] ?? {
          chapterId: targetId,
          completedSectionIds: [],
          labModesExplored: [],
          bestQuizScore: null,
          lastStudiedAt: null,
        };
        const hasSection = existing.completedSectionIds.includes(sectionId);
        const nextCompleted = hasSection
          ? existing.completedSectionIds.filter((id) => id !== sectionId)
          : [...existing.completedSectionIds, sectionId];

        return {
          ...prev,
          lastActiveChapterId: targetId,
          chapters: {
            ...prev.chapters,
            [targetId]: {
              ...existing,
              completedSectionIds: nextCompleted,
              lastStudiedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [activeChapter.summary.id]
  );

  const handleLabModeExplored = useCallback(
    (mode: string) => {
      const targetId = activeChapter.summary.id;
      setProgress((prev) => {
        const existing = prev.chapters[targetId] ?? {
          chapterId: targetId,
          completedSectionIds: [],
          labModesExplored: [],
          bestQuizScore: null,
          lastStudiedAt: null,
        };
        if (existing.labModesExplored.includes(mode)) {
          return prev;
        }
        return {
          ...prev,
          lastActiveChapterId: targetId,
          chapters: {
            ...prev.chapters,
            [targetId]: {
              ...existing,
              labModesExplored: [...existing.labModesExplored, mode],
              lastStudiedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [activeChapter.summary.id]
  );

  const handleQuizAttemptCompleted = useCallback((attempt: QuizAttemptRecord) => {
    const targetId = attempt.chapterId;
    setProgress((prev) => {
      const existing = prev.chapters[targetId] ?? {
        chapterId: targetId,
        completedSectionIds: [],
        labModesExplored: [],
        bestQuizScore: null,
        lastStudiedAt: null,
      };
      const nextBest =
        attempt.mode === 'core-quiz'
          ? Math.max(existing.bestQuizScore ?? 0, attempt.scorePercent)
          : existing.bestQuizScore;

      return {
        ...prev,
        lastActiveChapterId: targetId,
        chapters: {
          ...prev.chapters,
          [targetId]: {
            ...existing,
            bestQuizScore: nextBest,
            lastStudiedAt: attempt.completedAt,
          },
        },
        quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 40),
      };
    });
  }, []);

  const handleAskTutorWithContext = useCallback(
    (sectionTitle: string, promptContext: string) => {
      setTutorContext({
        chapterId: activeChapter.summary.id,
        chapterTitle: activeChapterTitle,
        sectionTitle,
        activeProblem: promptContext,
      });
      setTutorOpen(true);
    },
    [activeChapter.summary.id, activeChapterTitle]
  );

  const handleResetProgress = useCallback(() => {
    const fresh = localProgressStorage.reset();
    setProgress(fresh);
  }, []);

  const activeChapterProgress = progress.chapters[activeChapter.summary.id] ?? {
    chapterId: activeChapter.summary.id,
    completedSectionIds: [],
    labModesExplored: [],
    bestQuizScore: null,
    lastStudiedAt: null,
  };

  const hasStartedActive =
    activeChapterProgress.completedSectionIds.length > 0 ||
    activeChapterProgress.labModesExplored.length > 0 ||
    activeChapterProgress.bestQuizScore !== null;

  const resumeChapterLabel = hasStartedActive
    ? `Continue Ch. ${activeChapter.summary.chapterNumber}`
    : `Start Chapter ${activeChapter.summary.chapterNumber}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeRoute={route}
        showTutor={aiAvailable}
        onNavigate={handleNavigate}
        onOpenTutor={() => {
          setTutorContext({
            chapterId: activeChapter.summary.id,
            chapterTitle: activeChapterTitle,
          });
          setTutorOpen(true);
        }}
        resumeChapterLabel={resumeChapterLabel}
        onOpenResumeChapter={() => handleOpenChapter(activeChapter.summary.id, 'learn')}
      />

      <main className="flex-1">
        {(route === 'dashboard' || route === 'chapters') && (
          <DashboardView
            mode={route}
            chapters={chapters}
            fullChapters={fullChapters}
            progress={progress}
            onOpenChapter={handleOpenChapter}
            onPreviewChapter={handlePreviewChapter}
            onOpenTutor={() => {
              setTutorContext({
                chapterId: activeChapter.summary.id,
                chapterTitle: activeChapterTitle,
              });
              setTutorOpen(true);
            }}
            onOpenProgress={() => handleNavigate('progress')}
          />
        )}

        {route === 'chapter' && (
          <ChapterWorkspace
            chapter={activeChapter}
            activeTab={chapterTab}
            initialSectionId={activeSectionId}
            onChangeTab={handleChangeChapterTab}
            chapterProgress={activeChapterProgress}
            aiAvailable={aiAvailable}
            onToggleSectionComplete={handleToggleSectionComplete}
            onLabModeExplored={handleLabModeExplored}
            onQuizAttemptCompleted={handleQuizAttemptCompleted}
            onAskTutorWithContext={handleAskTutorWithContext}
            onBackToChapters={() => handleNavigate('chapters')}
          />
        )}

        {route === 'chapter-preview' && previewChapter && (
          <ChapterPreviewView
            chapter={previewChapter}
            onBack={() => handleNavigate('chapters')}
            onOpenLiveChapters={() => handleNavigate('chapters')}
          />
        )}

        {route === 'progress' && (
          <ProgressView
            chapters={chapters}
            fullChapters={fullChapters}
            progress={progress}
            onOpenChapter={handleOpenChapter}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* About Nitin (brand-kit approved wording) on the home page */}
      {route === 'dashboard' && (
        <section className="no-print max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12" aria-labelledby="about-nitin">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-7">
            <img
              src={BRAND_LOGO_URL}
              alt="LearnwithNitin logo"
              className="w-24 h-24 rounded-full object-cover bg-white shadow-[0_0_0_3px_#fbb90b] shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left">
              <h2 id="about-nitin" className="font-display text-2xl text-navy-900">
                Hi, I&rsquo;m Nitin!
              </h2>
              <p className="text-slate-900 leading-relaxed max-w-3xl">
                I believe every child can be smarter, not by memorising more, but by{' '}
                <strong>thinking for themselves</strong>. LearnwithNitin is where kids build the
                skills that matter for life:{' '}
                <strong>independent thinking, critical thinking, self-awareness and confidence</strong>.
              </p>
              <p className="font-display font-bold text-gold-600">Learn • Create • Grow</p>
            </div>
          </div>
        </section>
      )}

      {/* Standard LearnwithNitin footer */}
      <footer className="no-print mt-12 bg-navy-900 border-t-4 border-gold-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <img
              src={BRAND_LOGO_URL}
              alt="LearnwithNitin logo"
              className="w-14 h-14 rounded-full object-cover bg-white shadow-[0_0_0_3px_#fbb90b] shrink-0"
            />
            <div className="space-y-1">
              <p className="font-display text-lg font-bold leading-tight">
                Maths Academy · Powered by LearnwithNitin
              </p>
              <p className="font-bold text-gold-400 text-sm">Learn • Create • Grow</p>
              <p className="text-xs text-white/80 max-w-md leading-relaxed">
                No sign-up. No ads. No data collected. Progress is saved only on this device.
                {aiAvailable && ' Questions typed into the AI Tutor are sent to Google Gemini to write replies.'}
              </p>
              <p className="text-xs text-white/70">© {new Date().getFullYear()} LearnwithNitin</p>
            </div>
          </div>
          <a
            href={FACEBOOK_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-white text-slate-900 rounded-2xl p-3 pr-5 border-2 border-gold-400 self-start md:self-auto hover:shadow-lg transition-shadow"
          >
            <span className="bg-white p-2 shrink-0">
              <img src={FACEBOOK_QR_URL} alt="QR code for the LearnwithNitin Facebook page" className="w-[110px] h-[110px] block" />
            </span>
            <span className="space-y-1">
              <span className="block font-bold text-sm text-navy-900">Scan to follow LearnwithNitin on Facebook</span>
              <span className="block text-sm font-semibold text-gold-600">facebook.com/LearnwithNJ</span>
            </span>
          </a>
        </div>
      </footer>

      <AiTutorDrawer
        open={tutorOpen}
        onClose={() => setTutorOpen(false)}
        context={tutorContext}
        aiAvailable={aiAvailable}
      />
    </div>
  );
}
