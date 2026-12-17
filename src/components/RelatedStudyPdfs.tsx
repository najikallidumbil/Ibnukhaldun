import React, { useState } from 'react';
import { BookOpen, Download, FileText, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { pdfStudyManifest, PdfStudyItem, TopicPageTag } from '../content/materials/pdfStudyManifest';
import { PdfStudyReaderModal } from './PdfStudyReaderModal';

interface RelatedStudyPdfsProps {
  topic: TopicPageTag;
}

export const RelatedStudyPdfs: React.FC<RelatedStudyPdfsProps> = ({ topic }) => {
  const { language, t } = useLanguage();
  const [readerState, setReaderState] = useState<{ item: PdfStudyItem; fullscreen: boolean } | null>(null);

  const related = pdfStudyManifest.filter((p) => p.relatedPages.includes(topic));
  if (related.length === 0) return null;

  return (
    <section className="mt-12 border-t border-gold-antique/25 pt-8">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-deep dark:text-gold-antique sm:text-xl">
          <FileText className="h-5 w-5" />
          {language === 'ml'
            ? 'അനുബന്ധ PDF പഠനസാമഗ്രികൾ'
            : language === 'ar'
            ? 'المواد الدراسية ذات الصلة (PDF)'
            : 'Related PDF Study Materials'}
        </h2>
        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-brown-dark dark:bg-night-card dark:text-gold-antique">
          {related.length} PDFs
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {related.map((item) => (
          <div key={item.id} className="manuscript-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between text-[11px] font-bold text-gold-muted dark:text-gold-antique">
                <span>{item.primaryCategory}</span>
                <span>
                  {item.pages} pages • {item.fileSize}
                </span>
              </div>
              <h3 className="mt-1.5 text-base font-bold text-brown-dark dark:text-ivory-warm">
                {t(item.title)}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-brown-medium dark:text-ivory-parchment/80">
                {item.description.ml}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setReaderState({ item, fullscreen: false })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-3 py-1.5 text-xs font-bold text-ivory-warm hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {language === 'ml' ? 'PDF വായിക്കുക' : language === 'ar' ? 'قراءة PDF' : 'Read PDF'}
              </button>
              <a
                href={item.fileUrl}
                download={item.downloadFilename}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-deep/30 px-3 py-1.5 text-xs font-bold text-emerald-deep hover:bg-emerald-tint dark:border-gold-antique/35 dark:text-gold-antique"
              >
                <Download className="h-3.5 w-3.5" />
                {language === 'ml' ? 'ഡൗൺലോഡ്' : language === 'ar' ? 'تحميل' : 'Download'}
              </a>
              <button
                type="button"
                onClick={() => setReaderState({ item, fullscreen: true })}
                className="inline-flex items-center gap-1 rounded-xl border border-gold-antique/35 px-3 py-1.5 text-xs font-semibold text-brown-medium hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/80"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Fullscreen
              </button>
            </div>
          </div>
        ))}
      </div>

      {readerState && (
        <PdfStudyReaderModal
          item={readerState.item}
          startFullscreen={readerState.fullscreen}
          onClose={() => setReaderState(null)}
        />
      )}
    </section>
  );
};
