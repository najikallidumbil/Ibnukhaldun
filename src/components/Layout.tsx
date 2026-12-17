import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, BookOpen, FileText, Home, Library, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../content/translations/ui';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mobileTabs = [
    { to: '/', icon: <Home className="h-4 w-4" />, label: ui.nav.home },
    { to: '/biography', icon: <BookOpen className="h-4 w-4" />, label: ui.nav.biography },
    { to: '/library', icon: <Library className="h-4 w-4" />, label: ui.nav.library },
    { to: '/materials', icon: <FileText className="h-4 w-4" />, label: ui.nav.materials },
    { to: '/search', icon: <Search className="h-4 w-4" />, label: ui.nav.search },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-ivory-warm pb-16 text-brown-dark md:pb-0 dark:bg-night-bg dark:text-ivory-warm">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Back to Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="no-print fixed bottom-20 end-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold-antique/50 bg-emerald-deep text-gold-soft shadow-lg transition hover:scale-105 md:bottom-6 dark:bg-gold-antique dark:text-night-bg"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Mobile Bottom Quick-Access Bar */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-gold-antique/30 bg-ivory-warm/95 backdrop-blur-md md:hidden dark:border-night-border dark:bg-night-bg/95"
      >
        {mobileTabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-semibold transition-colors ${
                isActive
                  ? 'text-emerald-deep dark:text-gold-antique'
                  : 'text-brown-light dark:text-ivory-parchment/70'
              }`
            }
          >
            {tab.icon}
            <span className="max-w-[64px] truncate">{t(tab.label)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
