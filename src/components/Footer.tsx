import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../content/translations/ui';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="no-print border-t border-gold-antique/25 bg-emerald-deep text-ivory-warm dark:border-night-border dark:bg-night-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-antique/20 text-gold-antique ring-1 ring-gold-antique/40">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-gold-soft">{t(ui.shortName)}</h3>
                <p className="text-xs text-ivory-parchment/75">1332–1406 • ابن خلدون | ഇബ്നു ഖൽദൂൻ</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory-parchment/85">
              {t(ui.footer.tagline)}
            </p>
            <span className="mt-3 inline-block rounded-full border border-gold-antique/40 px-3 py-1 text-xs font-medium text-gold-antique">
              {t(ui.footer.openSource)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <Link to="/biography" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.biography)}
              </Link>
              <Link to="/education" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.education)}
              </Link>
              <Link to="/map" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.map)}
              </Link>
              <Link to="/timeline" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.timeline)}
              </Link>
              <Link to="/library" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.library)}
              </Link>
            </div>
            <div className="space-y-2">
              <Link to="/theories" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.theories)}
              </Link>
              <Link to="/videos" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.videos)}
              </Link>
              <Link to="/research" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.research)}
              </Link>
              <Link to="/relevance" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.relevance)}
              </Link>
              <Link to="/learn" className="block text-ivory-parchment/85 hover:text-gold-antique">
                {t(ui.nav.learn)}
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-gold-antique/25 bg-black/15 p-5">
            <div>
              <h4 className="flex items-center gap-2 text-sm font-semibold text-gold-antique">
                <QrCode className="h-4 w-4" />
                {t(ui.nav.qr)}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-ivory-parchment/80">
                {t(ui.footer.disclaimer)}
              </p>
            </div>
            <Link
              to="/qr"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-antique px-4 py-2 text-xs font-bold text-night-bg transition hover:bg-gold-bright"
            >
              <QrCode className="h-4 w-4" />
              {t(ui.nav.qr)}
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-gold-antique/20 pt-6 text-center text-xs text-ivory-parchment/70">
          © {new Date().getFullYear()} {t(ui.siteName)} • Academic & Exhibition Digital Resource
        </div>
      </div>
    </footer>
  );
};
