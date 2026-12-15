import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../utils/assetPaths';

export type AcademyRoute = 'dashboard' | 'chapters' | 'chapter' | 'chapter-preview' | 'progress';

interface TopNavProps {
  activeRoute: AcademyRoute;
  onNavigate: (route: AcademyRoute) => void;
  onOpenTutor: () => void;
  /** Hide the AI Tutor link when no live AI server is available (e.g. GitHub Pages) */
  showTutor?: boolean;
  resumeChapterLabel: string;
  onOpenResumeChapter: () => void;
}

export function TopNav({
  activeRoute,
  onNavigate,
  onOpenTutor,
  showTutor = true,
  resumeChapterLabel,
  onOpenResumeChapter,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: AcademyRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const allNavItems: Array<{ label: string; active: boolean; onClick: () => void }> = [
    {
      label: 'Dashboard',
      active: activeRoute === 'dashboard',
      onClick: () => handleNav('dashboard'),
    },
    {
      label: 'Chapters',
      active:
        activeRoute === 'chapters' ||
        activeRoute === 'chapter' ||
        activeRoute === 'chapter-preview',
      onClick: () => handleNav('chapters'),
    },
    {
      label: 'AI Tutor',
      active: false,
      onClick: () => {
        setMobileMenuOpen(false);
        onOpenTutor();
      },
    },
    {
      label: 'Progress',
      active: activeRoute === 'progress',
      onClick: () => handleNav('progress'),
    },
  ];

  const navItems = showTutor ? allNavItems : allNavItems.filter((item) => item.label !== 'AI Tutor');

  return (
    <header className="no-print sticky top-0 z-30 bg-navy-900 border-b-4 border-gold-400">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-2 sm:gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-md whitespace-nowrap min-w-0 cursor-pointer"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="LearnwithNitin logo"
            className="w-10 h-10 rounded-full object-cover bg-white shadow-[0_0_0_3px_#fbb90b] shrink-0"
          />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-white truncate">
            Learnwith<span className="text-gold-400">Nitin</span>
          </span>
        </button>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900 rounded-sm ${
                item.active
                  ? 'text-white font-bold'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-gold-400"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResumeChapter();
            }}
            className="px-3 sm:px-4 min-h-[40px] text-[13px] sm:text-sm font-extrabold text-navy-900 bg-gold-400 hover:bg-gold-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {resumeChapterLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-400 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1 shadow-md">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`w-full text-left px-3 py-3 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                item.active
                  ? 'bg-navy-50 text-navy-900 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
