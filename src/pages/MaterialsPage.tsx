import React, { useMemo, useState } from 'react';
import { BookOpen, Download, FileText, Maximize2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { PdfStudyReaderModal } from '../components/PdfStudyReaderModal';
import { PdfThumbnail } from '../components/PdfThumbnail';
import { useLanguage } from '../context/LanguageContext';
import {
  pdfCategories,
  PdfStudyItem,
  pdfStudyManifest,
  PdfTopicCategory,
} from '../content/materials/pdfStudyManifest';
import { ui } from '../content/translations/ui';

export const MaterialsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'All' | PdfTopicCategory>('All');
  const [readerState, setReaderState] = useState<{ item: PdfStudyItem; fullscreen: boolean } | null>(null);

  const visiblePdfs = useMemo(() => {
    if (activeCategory === 'All') return pdfStudyManifest;
    return pdfStudyManifest.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.materials)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <FileText className="h-4 w-4" />
          <span>
            {pdfStudyManifest.length}{' '}
            {language === 'ml'
              ? 'മലയാളം PDF പഠനസാമഗ്രികൾ'
              : language === 'ar'
              ? 'ملفات PDF دراسية'
              : 'PDF Study Materials'}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.materials)}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'അൽ-മുഖദ്ദിമയെ അടിസ്ഥാനമാക്കിയുള്ള 7 ഭാഗങ്ങളായുള്ള സമ്പൂർണ്ണ മലയാളം പഠനപരമ്പര. ഡൗൺലോഡ് ചെയ്യാതെ തന്നെ വെബ്സൈറ്റിനുള്ളിൽ വായിക്കുകയോ PDF ആയി ഡൗൺലോഡ് ചെയ്യുകയോ ചെയ്യാം.'
            : language === 'ar'
            ? 'سلسلة دراسية مكونة من ٧ أجزاء باللغة المالايالامية مستندة إلى مقدمة ابن خلدون، متاحة للقراءة المباشرة أو التحميل.'
            : 'Seven-part Malayalam study series based on Al-Muqaddimah. Read every PDF directly inside the website with page navigation, zoom, and fullscreen controls, or download the original file.'}
        </p>

        {/* Category Filters */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              activeCategory === 'All'
                ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                : 'border border-gold-antique/30 bg-ivory-card text-brown-medium hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
            }`}
          >
            {language === 'ml' ? 'എല്ലാം' : language === 'ar' ? 'الكل' : 'All'} ({pdfStudyManifest.length})
          </button>
          {pdfCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PDF Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePdfs.map((item) => (
          <article key={item.id} className="manuscript-card flex flex-col justify-between p-5">
            <div>
              {/* First-Page Thumbnail */}
              <button
                type="button"
                onClick={() => setReaderState({ item, fullscreen: false })}
                className="block w-full text-start transition hover:opacity-95"
                aria-label={`Read ${t(item.title)}`}
              >
                <PdfThumbnail fileUrl={item.fileUrl} alt={t(item.title)} />
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                  {item.primaryCategory}
                </span>
                <span className="text-brown-light dark:text-ivory-parchment/70">
                  {item.pages} {language === 'ml' ? 'പേജുകൾ' : language === 'ar' ? 'صفحة' : 'pages'} • {item.fileSize}
                </span>
              </div>

              <h2 className="mt-2.5 text-base font-bold text-brown-dark dark:text-ivory-warm">
                {t(item.title)}
              </h2>
              <p className="mt-1.5 text-sm text-brown-medium dark:text-ivory-parchment/85">
                {item.description.ml}
              </p>
              {language !== 'ml' && (
                <p className="mt-1 text-xs text-brown-light dark:text-ivory-parchment/70">
                  {t(item.description)}
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-gold-antique/20 pt-4">
              <button
                type="button"
                onClick={() => setReaderState({ item, fullscreen: false })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-3.5 py-2 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {language === 'ml' ? 'PDF വായിക്കുക' : language === 'ar' ? 'قراءة PDF' : 'Read PDF'}
              </button>

              <a
                href={item.fileUrl}
                download={item.downloadFilename}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-deep/30 px-3.5 py-2 text-xs font-bold text-emerald-deep transition hover:bg-emerald-tint dark:border-gold-antique/35 dark:text-gold-antique"
              >
                <Download className="h-3.5 w-3.5" />
                {language === 'ml' ? 'ഡൗൺലോഡ്' : language === 'ar' ? 'تحميل' : 'Download PDF'}
              </a>

              <button
                type="button"
                onClick={() => setReaderState({ item, fullscreen: true })}
                className="inline-flex items-center gap-1 rounded-xl border border-gold-antique/35 px-3 py-2 text-xs font-semibold text-brown-medium hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/80 dark:hover:bg-night-surface"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                {language === 'ml' ? 'ഫുൾസ്ക്രീൻ' : language === 'ar' ? 'ملء الشاشة' : 'Fullscreen View'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {readerState && (
        <PdfStudyReaderModal
          item={readerState.item}
          startFullscreen={readerState.fullscreen}
          onClose={() => setReaderState(null)}
        />
      )}
    </div>
  );
};
