import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { externalArchiveLinks, galleryItems } from '../content/gallery/galleryData';
import { ui } from '../content/translations/ui';

export const GalleryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.gallery)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <ImageIcon className="h-4 w-4" />
          <span>Historical Illustrations & Manuscript Archives</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.gallery)}
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {galleryItems.map((item, idx) => (
          <div key={item.id} className="manuscript-card overflow-hidden">
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full overflow-hidden text-start"
            >
              <img
                src={item.imageUrl}
                alt={t(item.title)}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {item.isReconstruction && (
                <span className="absolute start-3 top-3 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold text-gold-soft backdrop-blur-sm">
                  {language === 'ml' ? 'കലാപരമായ ചിത്രീകരണം' : language === 'ar' ? 'لوحة فنية' : 'Artistic Reconstruction'}
                </span>
              )}
            </button>
            <div className="p-5">
              <h2 className="text-base font-bold text-brown-dark dark:text-ivory-warm">{t(item.title)}</h2>
              <p className="mt-1.5 text-sm text-brown-medium dark:text-ivory-parchment/80">{t(item.caption)}</p>
              <p className="mt-2 text-[11px] text-brown-light dark:text-ivory-parchment/60">{item.attribution}</p>
            </div>
          </div>
        ))}
      </div>

      {/* External Wikimedia Commons Verified Archives */}
      <div className="manuscript-card mt-10 p-6">
        <h2 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">
          {language === 'ml'
            ? 'വിക്കിമീഡിയ കോമൺസ്: യഥാർത്ഥ കൈയെഴുത്തുപ്രതികളും ചരിത്ര പ്രതിമകളും'
            : language === 'ar'
            ? 'أرشيف المخطوطات والتماثيل التاريخية على ويكيميديا كومنز'
            : 'Wikimedia Commons: Historical Manuscripts, Coins & Statues'}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {externalArchiveLinks.map((lnk, i) => (
            <a
              key={i}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-gold-antique/30 bg-ivory-parchment/60 p-4 text-sm font-semibold text-emerald-deep hover:bg-emerald-tint dark:border-night-border dark:bg-night-surface dark:text-gold-antique"
            >
              <span>{t(lnk.title)}</span>
              <ExternalLink className="h-4 w-4 shrink-0" />
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close Gallery"
            className="absolute end-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length)}
            aria-label="Previous Image"
            className="absolute start-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="max-w-3xl text-center">
            <img
              src={activeItem.imageUrl}
              alt={t(activeItem.title)}
              className="mx-auto max-h-[72vh] rounded-xl object-contain"
            />
            <h3 className="mt-4 text-lg font-bold text-gold-soft">{t(activeItem.title)}</h3>
            <p className="mt-1 text-sm text-ivory-parchment/85">{t(activeItem.caption)}</p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedIndex((selectedIndex + 1) % galleryItems.length)}
            aria-label="Next Image"
            className="absolute end-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
};
