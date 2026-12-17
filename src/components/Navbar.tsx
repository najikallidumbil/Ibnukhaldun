import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  QrCode,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { ui } from '../content/translations/ui';
import { Language } from '../types/content';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');
  const navigate = useNavigate();

  const primaryLinks = [
    { to: '/', label: ui.nav.home },
    { to: '/biography', label: ui.nav.biography },
    { to: '/theories', label: ui.nav.theories },
    { to: '/map', label: ui.nav.map },
    { to: '/timeline', label: ui.nav.timeline },
    { to: '/library', label: ui.nav.library },
  ];

  const secondaryLinks = [
    { to: '/muqaddimah', label: ui.nav.muqaddimah },
    { to: '/quotations', label: ui.nav.quotations },
    { to: '/education', label: ui.nav.education },
    { to: '/videos', label: ui.nav.videos },
    { to: '/documentary', label: ui.nav.documentary },
    { to: '/research', label: ui.nav.research },
    { to: '/materials', label: ui.nav.materials },
    { to: '/relevance', label: ui.nav.relevance },
    { to: '/learn', label: ui.nav.learn },
    { to: '/gallery', label: ui.nav.gallery },
    { to: '/qr', label: ui.nav.qr },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(quickSearch.trim())}`);
      setQuickSearch('');
      setMobileOpen(false);
    } else {
      navigate('/search');
      setMobileOpen(false);
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'ml', label: 'മലയാളം' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'عربي' },
  ];

  return (
    <header className="no-print sticky top-0 z-50 border-b border-gold-antique/25 bg-ivory-warm/95 backdrop-blur-md dark:border-night-border dark:bg-night-bg/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-deep text-gold-antique shadow-sm ring-1 ring-gold-antique/40 transition-transform group-hover:scale-105">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-emerald-deep dark:text-gold-antique sm:text-base">
              {t(ui.shortName)}
            </div>
            <div className="text-[11px] font-medium tracking-wider text-brown-light dark:text-ivory-parchment/70">
              1332–1406 • ENCYCLOPEDIA
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'text-brown-dark hover:bg-emerald-deep/10 dark:text-ivory-warm dark:hover:bg-night-card'
                }`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}

          {/* More Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((o) => !o)}
              onBlur={() => setTimeout(() => setMoreOpen(false), 180)}
              className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-brown-dark hover:bg-emerald-deep/10 dark:text-ivory-warm dark:hover:bg-night-card"
              aria-expanded={moreOpen}
            >
              <span>{t(ui.nav.more)}</span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {moreOpen && (
              <div className="absolute end-0 mt-2 w-56 rounded-xl border border-gold-antique/30 bg-ivory-card p-1.5 shadow-xl dark:border-night-border dark:bg-night-card">
                {secondaryLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                          : 'text-brown-dark hover:bg-emerald-tint dark:text-ivory-warm dark:hover:bg-night-surface'
                      }`
                    }
                  >
                    {t(item.label)}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-gold-antique/35 bg-ivory-card p-0.5 dark:border-night-border dark:bg-night-surface"
            role="group"
            aria-label="Language Switcher"
          >
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-emerald-deep dark:text-gold-antique sm:block" />
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                  language === lang.code
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'text-brown-medium hover:text-emerald-deep dark:text-ivory-parchment/80 dark:hover:text-gold-antique'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Search Icon */}
          <Link
            to="/search"
            aria-label={t(ui.nav.search)}
            className="rounded-lg border border-gold-antique/30 p-2 text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:text-ivory-warm dark:hover:bg-night-card"
          >
            <Search className="h-4 w-4" />
          </Link>

          {/* QR Shortcut */}
          <Link
            to="/qr"
            aria-label={t(ui.nav.qr)}
            className="hidden rounded-lg border border-gold-antique/30 p-2 text-emerald-deep hover:bg-emerald-tint dark:border-night-border dark:text-gold-antique dark:hover:bg-night-card sm:inline-flex"
          >
            <QrCode className="h-4 w-4" />
          </Link>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="rounded-lg border border-gold-antique/30 p-2 text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:text-gold-antique dark:hover:bg-night-card"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-gold-antique/30 p-2 text-brown-dark lg:hidden dark:border-night-border dark:text-ivory-warm"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold-antique/20 bg-ivory-warm px-4 py-4 lg:hidden dark:border-night-border dark:bg-night-bg">
          <form onSubmit={handleSearchSubmit} className="mb-3 flex gap-2">
            <input
              type="search"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              placeholder={t(ui.hero.searchPlaceholder)}
              className="w-full rounded-xl border border-gold-antique/35 bg-ivory-card px-3 py-2 text-sm text-brown-dark focus:border-emerald-deep focus:outline-none dark:border-night-border dark:bg-night-card dark:text-ivory-warm"
            />
            <button
              type="submit"
              className="rounded-xl bg-emerald-deep px-3.5 py-2 text-sm font-semibold text-ivory-warm dark:bg-gold-antique dark:text-night-bg"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-1.5">
            {[...primaryLinks, ...secondaryLinks].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                      : 'bg-ivory-card text-brown-dark hover:bg-emerald-tint dark:bg-night-card dark:text-ivory-warm'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
