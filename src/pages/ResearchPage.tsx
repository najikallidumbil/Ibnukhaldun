import React, { useMemo, useState } from 'react';
import { ExternalLink, FileText, Lock, Search, Unlock } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { researchPapers } from '../content/research/researchData';
import { ui } from '../content/translations/ui';

export const ResearchPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [accessFilter, setAccessFilter] = useState<'all' | 'open' | 'restricted'>('all');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const pubTypes = ['All', 'Encyclopedia', 'Academic Book', 'Journal Article', 'University Module', 'Manuscript', 'Bibliography'];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchPapers.filter((p) => {
      const accessOk = accessFilter === 'all' || p.access === accessFilter;
      const typeOk = typeFilter === 'All' || p.pubType === typeFilter;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.topic.toLowerCase().includes(q) ||
        p.publication.toLowerCase().includes(q);
      return accessOk && typeOk && qOk;
    });
  }, [accessFilter, typeFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.research)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <FileText className="h-4 w-4" />
          <span>Stanford Encyclopedia, Oxford Academic, Princeton, Notre Dame, JSTOR, UNESCO</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.research)}
        </h1>
        <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'ഓപ്പൺ-അക്സസ് പ്രബന്ധങ്ങളും പെയ്‌വാൾഡ് അക്കാദമിക സ്രോതസ്സുകളും വ്യക്തമായി വേർതിരിച്ചിരിക്കുന്നു.'
            : language === 'ar'
            ? 'مكتبة بحثية تميّز بوضوح بين المصادر مفتوحة الوصول والمصادر المقيدة باشتراك مؤسسي.'
            : 'Verified academic books, journal articles, university modules, encyclopedias, and manuscripts—with clear Open Access vs. Paywalled labels.'}
        </p>

        {/* Search & Filters */}
        <div className="manuscript-card mt-5 p-4">
          <div className="relative">
            <Search className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'ml'
                  ? 'ലേഖകൻ, വിഷയം, ജേണൽ തിരയുക...'
                  : language === 'ar'
                  ? 'ابحث بالمؤلف أو الموضوع أو الدورية...'
                  : 'Search by title, author, topic, or publisher...'
              }
              className="w-full rounded-xl border border-gold-antique/35 bg-ivory-warm py-2.5 pe-4 ps-10 text-sm text-brown-dark focus:border-emerald-deep focus:outline-none dark:border-night-border dark:bg-night-surface dark:text-ivory-warm"
            />
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(['all', 'open', 'restricted'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setAccessFilter(f)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  accessFilter === f
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'border border-gold-antique/30 bg-ivory-warm text-brown-medium dark:border-night-border dark:bg-night-surface dark:text-ivory-parchment/80'
                }`}
              >
                {f === 'all' ? 'All Access' : f === 'open' ? 'Open Access' : 'Paywalled / Institutional'}
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {pubTypes.map((pt) => (
              <button
                key={pt}
                type="button"
                onClick={() => setTypeFilter(pt)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  typeFilter === pt
                    ? 'bg-gold-antique text-night-bg'
                    : 'bg-ivory-parchment text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/75'
                }`}
              >
                {pt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {visible.map((paper) => (
          <article key={paper.id} className="manuscript-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gold-soft px-3 py-0.5 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                  {paper.pubType} • {paper.topic} • {paper.year}
                </span>
                <span className="rounded-full bg-ivory-parchment px-2.5 py-0.5 text-[11px] font-semibold text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/75">
                  {paper.language}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  paper.access === 'open'
                    ? 'bg-emerald-tint text-emerald-deep dark:bg-emerald-deep/30 dark:text-gold-soft'
                    : 'bg-amber-100 text-amber-900 dark:bg-night-surface dark:text-amber-300'
                }`}
              >
                {paper.access === 'open' ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                {paper.access === 'open' ? 'Open Access' : 'Paywalled / Institutional'}
              </span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-brown-dark dark:text-ivory-warm">{paper.title}</h2>
            <p className="mt-1 text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
              {paper.authors} — <em>{paper.publication}</em>
            </p>
            {paper.doi && (
              <p className="mt-1 font-mono text-xs text-emerald-deep dark:text-gold-antique">DOI: {paper.doi}</p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
              {t(paper.abstract)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-4 py-2 text-xs font-bold text-ivory-warm hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {paper.access === 'open' ? 'View Source' : 'Visit Publisher'}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
