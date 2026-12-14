import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../utils/assetPaths';

export type AcademyRoute = 'dashboard' | 'chapters' | 'chapter' | 'chapter-preview' | 'progress';

interface TopNavProps {
  activeRoute: AcademyRoute;
  onNavigate: (route: AcademyRoute) => void;
  onOpenTutor: () => void;
  resumeChapterLabel: string;
  onOpenResumeChapter: () => void;
}

export function TopNav({
  activeRoute,
  onNavigate,
  onOpenTutor,
  resumeChapterLabel,
  onOpenResumeChapter,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: AcademyRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const navItems: Array<{ label: string; active: boolean; onClick: () => void }> = [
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

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy-900 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src={BRAND_LOGO_URL}
            alt="Learn with Nitin logo"
            className="w-9 h-9 rounded-full object-cover bg-white ring-1 ring-slate-200 shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight text-navy-900">
            Learn with <span className="text-gold-600">Nitin</span>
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
                  ? 'text-navy-900 font-semibold'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-gold-500"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResumeChapter();
            }}
            className="px-4 py-2 text-sm font-semibold text-white bg-navy-900 hover:bg-navy-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          >
            {resumeChapterLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-navy-900 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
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
