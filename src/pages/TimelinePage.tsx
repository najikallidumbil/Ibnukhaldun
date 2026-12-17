import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { timelineEvents } from '../content/timeline/timelineData';
import { ui } from '../content/translations/ui';

export const TimelinePage: React.FC = () => {
  const { language, t } = useLanguage();
  const [category, setCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(timelineEvents[0].id);

  const categories = [
    { id: 'all', label: { ml: 'എല്ലാം', en: 'All Events', ar: 'جميع الأحداث' } },
    { id: 'personal', label: { ml: 'വ്യക്തിഗതം', en: 'Personal', ar: 'شخصي' } },
    { id: 'academic', label: { ml: 'വൈജ്ഞാനികം', en: 'Academic', ar: 'علمي' } },
    { id: 'political', label: { ml: 'രാഷ്ട്രീയം', en: 'Political', ar: 'سياسي' } },
    { id: 'historical', label: { ml: 'ചരിത്രപരം', en: 'Historical', ar: 'تاريخي' } },
  ];

  const filtered =
    category === 'all' ? timelineEvents : timelineEvents.filter((ev) => ev.category === category);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.timeline)} />

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-gold-muted dark:text-gold-antique">
          1332 – 1406
        </span>
        <h1 className="mt-1 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.timeline)}
        </h1>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat.id
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="relative border-s-2 border-gold-antique/50 ps-6 sm:ps-8">
        {filtered.map((ev) => {
          const isOpen = expandedId === ev.id;
          return (
            <div key={ev.id} className="relative mb-6">
              <div className="absolute -start-[33px] top-5 h-4 w-4 rounded-full border-2 border-ivory-warm bg-emerald-deep ring-2 ring-gold-antique sm:-start-[41px] dark:border-night-bg dark:bg-gold-antique" />

              <div className="manuscript-card overflow-hidden p-5">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : ev.id)}
                  className="flex w-full items-start justify-between gap-4 text-start"
                  aria-expanded={isOpen}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                        {ev.year}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-deep dark:text-gold-antique/90">
                        <MapPin className="h-3.5 w-3.5" />
                        {t(ev.location)}
                      </span>
                      <span className="rounded-full bg-emerald-tint px-2 py-0.5 text-[11px] font-semibold capitalize text-emerald-deep dark:bg-night-surface dark:text-ivory-parchment/80">
                        {ev.category}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-brown-dark dark:text-ivory-warm">
                      {t(ev.title)}
                    </h2>
                    <p className="mt-1 text-sm text-brown-medium dark:text-ivory-parchment/80">
                      {t(ev.summary)}
                    </p>
                  </div>
                  <div className="mt-1 shrink-0 text-gold-antique">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-4 border-t border-gold-antique/20 pt-4">
                    <p className="text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
                      {t(ev.details)}
                    </p>
                    {ev.image && (
                      <div className="mt-4 overflow-hidden rounded-xl border border-gold-antique/30">
                        <img
                          src={ev.image}
                          alt={t(ev.title)}
                          loading="lazy"
                          className="max-h-56 w-full object-cover"
                        />
                      </div>
                    )}
                    <p className="mt-3 text-xs text-brown-light dark:text-ivory-parchment/65">
                      <strong>
                        {language === 'ml' ? 'അവലംബം: ' : language === 'ar' ? 'المصدر: ' : 'Source: '}
                      </strong>
                      {ev.source}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <RelatedStudyPdfs topic="timeline" />
    </div>
  );
};
