import React, { useState } from 'react';
import { ExternalLink, FileText, Lock, Unlock } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { researchPapers } from '../content/research/researchData';
import { ui } from '../content/translations/ui';

export const ResearchPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [accessFilter, setAccessFilter] = useState<'all' | 'open' | 'restricted'>('all');

  const visible =
    accessFilter === 'all' ? researchPapers : researchPapers.filter((p) => p.access === accessFilter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.research)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <FileText className="h-4 w-4" />
          <span>Peer-Reviewed Journals, JSTOR, UNESCO & Britannica</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.research)}
        </h1>

        <div className="mt-4 flex flex-wrap gap-2">
          {(['all', 'open', 'restricted'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setAccessFilter(f)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                accessFilter === f
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {f === 'all'
                ? language === 'ml'
                  ? 'എല്ലാം'
                  : language === 'ar'
                  ? 'الكل'
                  : 'All Resources'
                : f === 'open'
                ? 'Open Access'
                : 'Restricted / Institutional (JSTOR)'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {visible.map((paper) => (
          <article key={paper.id} className="manuscript-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-gold-soft px-3 py-0.5 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                {paper.topic} • {paper.year}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  paper.access === 'open'
                    ? 'bg-emerald-tint text-emerald-deep dark:bg-emerald-deep/30 dark:text-gold-soft'
                    : 'bg-amber-100 text-amber-900 dark:bg-night-surface dark:text-amber-300'
                }`}
              >
                {paper.access === 'open' ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                {paper.access === 'open' ? 'Open Access' : 'Restricted Access'}
              </span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-brown-dark dark:text-ivory-warm">{paper.title}</h2>
            <p className="mt-1 text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
              {paper.authors} — <em>{paper.publication}</em>
            </p>
            {paper.doi && (
              <p className="mt-1 text-xs font-mono text-emerald-deep dark:text-gold-antique">DOI: {paper.doi}</p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
              {t(paper.abstract)}
            </p>

            <div className="mt-4">
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-4 py-2 text-xs font-bold text-ivory-warm hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {language === 'ml' ? 'പ്രബന്ധം തുറക്കുക' : language === 'ar' ? 'فتح البحث' : 'View Original Resource'}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
