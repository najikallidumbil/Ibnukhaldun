import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../content/translations/ui';
import { buildSearchIndex, SearchCategory } from '../utils/searchIndex';

const categories: SearchCategory[] = [
  'All',
  'Articles',
  'Theories',
  'Books',
  'Videos',
  'Research',
  'Timeline',
  'Glossary',
  'Materials',
];

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <mark key={idx} className="rounded bg-gold-antique/35 px-0.5 text-brown-dark dark:text-ivory-warm">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export const SearchPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('All');

  const index = useMemo(() => buildSearchIndex(language), [language]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      if (!q) return catMatch;
      return catMatch && item.searchBlob.includes(q);
    });
  }, [index, query, activeCategory]);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.search)} description={t(ui.hero.searchPlaceholder)} />

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-emerald-deep dark:text-gold-antique sm:text-3xl">
          {t(ui.nav.search)}
        </h1>
        <p className="mt-1 text-sm text-brown-light dark:text-ivory-parchment/70">
          {language === 'ml'
            ? 'മലയാളം, ഇംഗ്ലീഷ്, അറബി ഭാഷകളിൽ എൻസൈക്ലോപീഡിയ മുഴുവൻ തിരയുക'
            : language === 'ar'
            ? 'ابحث في جميع أقسام الموسوعة بالعربية والإنجليزية والمالايالامية'
            : 'Search across articles, books, videos, research papers, timeline, theories, glossary, and study materials in Malayalam, English, and Arabic.'}
        </p>

        <div className="relative mt-5">
          <Search className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brown-light" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={t(ui.hero.searchPlaceholder)}
            className="w-full rounded-2xl border border-gold-antique/40 bg-ivory-card py-3.5 pe-4 ps-12 text-base shadow-sm focus:border-emerald-deep focus:outline-none dark:border-night-border dark:bg-night-card dark:text-ivory-warm"
            autoFocus
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

      <div className="mb-4 text-xs font-medium text-brown-light dark:text-ivory-parchment/60">
        {results.length}{' '}
        {language === 'ml' ? 'ഫലങ്ങൾ കണ്ടെത്തി' : language === 'ar' ? 'نتيجة' : 'results found'}
      </div>

      <div className="space-y-3">
        {results.map((item) => (
          <Link
            key={item.id}
            to={item.route}
            className="manuscript-card flex items-start justify-between gap-4 p-5 hover:border-emerald-deep/50 dark:hover:border-gold-antique/50"
          >
            <div>
              <span className="inline-block rounded-full bg-emerald-tint px-2.5 py-0.5 text-[11px] font-bold text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                {item.category}
              </span>
              <h2 className="mt-2 text-base font-bold text-brown-dark dark:text-ivory-warm">
                {highlightMatch(item.title, query)}
              </h2>
              <p className="mt-1 text-sm text-brown-medium dark:text-ivory-parchment/80">
                {highlightMatch(item.snippet, query)}
              </p>
            </div>
            <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-gold-antique" />
          </Link>
        ))}

        {results.length === 0 && (
          <div className="manuscript-card p-8 text-center text-sm text-brown-light dark:text-ivory-parchment/70">
            {language === 'ml'
              ? 'തിരയലുമായി പൊരുത്തപ്പെടുന്ന ഫലങ്ങളൊന്നും കണ്ടെത്തിയില്ല.'
              : language === 'ar'
              ? 'لم يتم العثور على نتائج مطابقة.'
              : 'No matching results found. Try another keyword in Malayalam, English, or Arabic.'}
          </div>
        )}
      </div>
    </div>
  );
};
