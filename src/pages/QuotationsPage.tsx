import React from 'react';
import { ExternalLink, Quote } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { muqaddimahChapters } from '../content/muqaddimahData';

export const QuotationsPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageHead
        title={
          language === 'ml'
            ? 'അൽ-മുഖദ്ദിമയിലെ പ്രശസ്ത ഉദ്ധരണികൾ'
            : language === 'ar'
            ? 'مختارات من أقوال ابن خلدون'
            : 'Authentic Quotations of Ibn Khaldun'
        }
      />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <Quote className="h-4 w-4" />
          <span>Original Arabic • Malayalam Translation • Context & Source</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {language === 'ml'
            ? 'ഇബ്നു ഖൽദൂന്റെ പ്രശസ്ത ഉദ്ധരണികൾ'
            : language === 'ar'
            ? 'مختارات موثقة من مقدمة ابن خلدون'
            : 'Verified Original Quotations Collection'}
        </h1>
      </div>

      <div className="space-y-6">
        {muqaddimahChapters.map((ch) => (
          <blockquote key={ch.id} className="manuscript-card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <Quote className="mt-1 h-6 w-6 shrink-0 text-gold-antique" />
              <div className="w-full">
                <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                  {t(ch.title)}
                </span>
                <p dir="rtl" className="mt-3 font-arabic text-2xl font-bold leading-loose text-emerald-deep dark:text-gold-soft">
                  «{ch.quotation.arabic}»
                </p>
                <p className="mt-3 text-base font-semibold text-brown-dark dark:text-ivory-warm">
                  {ch.quotation.malayalamTranslation}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
                  {ch.quotation.malayalamExplanation}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gold-antique/20 pt-3 text-xs text-brown-light dark:text-ivory-parchment/70">
                  <span>
                    {t(ch.quotation.context)} • <strong>{ch.quotation.reference}</strong>
                  </span>
                  <a
                    href={ch.quotation.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-emerald-deep hover:underline dark:text-gold-antique"
                  >
                    Read Original <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </blockquote>
        ))}
      </div>
    </div>
  );
};
