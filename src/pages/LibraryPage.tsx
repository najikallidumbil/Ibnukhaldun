import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Download, ExternalLink, FolderOpen, Library, Search } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { PdfReaderModal } from '../components/PdfReaderModal';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { booksData } from '../content/books/booksData';
import { driveResources, EncyclopediaResource } from '../content/resourcesManifest';
import { ui } from '../content/translations/ui';

type FilterCat = 'all' | 'original_works' | 'books_about' | 'research_papers' | 'historical_documents' | 'translations';

export const LibraryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [catFilter, setCatFilter] = useState<FilterCat>('all');
  const [langFilter, setLangFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openToc, setOpenToc] = useState<string | null>(null);
  const [activePdf, setActivePdf] = useState<EncyclopediaResource | null>(null);

  const categoryFilters: { id: FilterCat; label: { ml: string; en: string; ar: string } }[] = [
    { id: 'all', label: { ml: 'എല്ലാം', en: 'All Resources', ar: 'الكل' } },
    { id: 'original_works', label: { ml: 'ഇബ്നു ഖൽദൂന്റെ മൂലകൃതികൾ', en: "Ibn Khaldun's Original Works", ar: 'مؤلفات ابن خلدون الأصلية' } },
    { id: 'books_about', label: { ml: 'ഇബ്നു ഖൽദൂനെക്കുറിച്ചുള്ള പുസ്തകങ്ങൾ', en: 'Books About Ibn Khaldun', ar: 'كتب عن ابن خلدون' } },
    { id: 'research_papers', label: { ml: 'ഗവേഷണ പ്രബന്ധങ്ങൾ (PDF)', en: 'Research Papers (PDF)', ar: 'أبحاث ودراسات (PDF)' } },
    { id: 'historical_documents', label: { ml: 'ചരിത്ര രേഖകൾ', en: 'Historical Documents', ar: 'وثائق تاريخية' } },
    { id: 'translations', label: { ml: 'വിവർത്തനങ്ങൾ', en: 'Translations', ar: 'الترجمات' } },
  ];

  const languageFilters = ['all', 'English', 'Arabic', 'Turkish', 'Indonesian', 'Multilingual'];

  const filteredDrive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return driveResources.filter((r) => {
      const catOk = catFilter === 'all' || r.category === catFilter;
      const langOk = langFilter === 'all' || r.language === langFilter;
      const qOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.malayalamTitle.toLowerCase().includes(q) ||
        (r.arabicTitle || '').toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q);
      return catOk && langOk && qOk;
    });
  }, [catFilter, langFilter, searchQuery]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return booksData.filter((b) => {
      const mappedCat: FilterCat =
        b.category === 'primary' ? 'original_works' : b.category === 'translation' ? 'translations' : 'books_about';
      const catOk = catFilter === 'all' || mappedCat === catFilter;
      const langOk =
        langFilter === 'all' || b.language.en.toLowerCase().includes(langFilter.toLowerCase());
      const qOk =
        !q ||
        b.title.en.toLowerCase().includes(q) ||
        b.title.ml.toLowerCase().includes(q) ||
        b.arabicTitle.toLowerCase().includes(q) ||
        b.author.en.toLowerCase().includes(q);
      return catOk && langOk && qOk;
    });
  }, [catFilter, langFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.library)} />

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
            <Library className="h-4 w-4" />
            <span>Google Drive PDF Reader, Wikisource & Internet Archive</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
            {t(ui.nav.library)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-brown-medium dark:text-ivory-parchment/80">
            {language === 'ml'
              ? 'വെബ്സൈറ്റിനുള്ളിൽ തന്നെ PDF പുസ്തകങ്ങൾ നേരിട്ട് വായിക്കാനും ഡൗൺലോഡ് ചെയ്യാനും സാധിക്കുന്ന സംയോജിത ഡിജിറ്റൽ ലൈബ്രറി.'
              : language === 'ar'
              ? 'مكتبة رقمية متكاملة تتيح قراءة الكتب والملفات مباشرة داخل الموقع مع دعم العرض بملء الشاشة.'
              : 'Read verified books and PDFs directly inside the website via our integrated reader, or open them in Google Drive, Wikisource, and Internet Archive.'}
          </p>
        </div>

        <a
          href={siteConfig.googleDriveFolderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gold-antique/40 bg-ivory-card px-4 py-2.5 text-xs font-bold text-emerald-deep hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-gold-antique"
        >
          <FolderOpen className="h-4 w-4" />
          {language === 'ml' ? 'ഗൂഗിൾ ഡ്രൈവ് ഫോൾഡർ' : language === 'ar' ? 'مجلد جوجل درايف' : 'Google Drive Archive'}
        </a>
      </div>

      {/* Search + Language + Category Controls */}
      <div className="manuscript-card mb-8 p-4 sm:p-5">
        <div className="relative">
          <Search className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'ml'
                ? 'പുസ്തകത്തിന്റെ പേര്, രചയിതാവ്, വിഷയം തിരയുക...'
                : language === 'ar'
                ? 'ابحث بعنوان الكتاب أو المؤلف...'
                : 'Search books, PDFs, authors, or Arabic titles...'
            }
            className="w-full rounded-xl border border-gold-antique/35 bg-ivory-warm py-2.5 pe-4 ps-10 text-sm text-brown-dark focus:border-emerald-deep focus:outline-none dark:border-night-border dark:bg-night-surface dark:text-ivory-warm"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categoryFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setCatFilter(f.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                catFilter === f.id
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-warm text-brown-medium hover:bg-emerald-tint dark:border-night-border dark:bg-night-surface dark:text-ivory-parchment/80'
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-brown-light dark:text-ivory-parchment/60">
            {language === 'ml' ? 'ഭാഷ:' : language === 'ar' ? 'اللغة:' : 'Language:'}
          </span>
          {languageFilters.map((lf) => (
            <button
              key={lf}
              type="button"
              onClick={() => setLangFilter(lf)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                langFilter === lf
                  ? 'bg-gold-antique text-night-bg'
                  : 'bg-ivory-parchment text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/75'
              }`}
            >
              {lf === 'all' ? (language === 'ml' ? 'എല്ലാം' : language === 'ar' ? 'الكل' : 'All') : lf}
            </button>
          ))}
        </div>
      </div>

      {/* Integrated Google Drive Books & PDFs */}
      {filteredDrive.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-5 text-xl font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml'
              ? `ഗൂഗിൾ ഡ്രൈവ് ഡിജിറ്റൽ ശേഖരം (${filteredDrive.length})`
              : language === 'ar'
              ? `مجموعة جوجل درايف الرقمية (${filteredDrive.length})`
              : `Google Drive Books & PDFs (${filteredDrive.length})`}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDrive.map((res) => (
              <article key={res.id} className="manuscript-card flex flex-col justify-between p-6">
                <div>
                  <div
                    className="mb-4 flex h-36 flex-col items-center justify-center overflow-hidden rounded-xl border border-gold-antique/40 p-4 text-center shadow-inner"
                    style={{ backgroundColor: res.coverColor || '#0F3D2E' }}
                  >
                    <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-soft">
                      {res.resourceType.toUpperCase()} • {res.language}
                    </span>
                    {res.arabicTitle && (
                      <p dir="rtl" className="mt-2 font-arabic text-base font-bold text-ivory-warm">
                        {res.arabicTitle}
                      </p>
                    )}
                  </div>

                  <div className="text-xs font-semibold text-gold-muted dark:text-gold-antique">
                    {res.author}
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-brown-dark dark:text-ivory-warm">
                    {language === 'ml' ? res.malayalamTitle : res.title}
                  </h3>
                  {language !== 'en' && (
                    <p className="mt-0.5 text-xs text-brown-light dark:text-ivory-parchment/70">{res.title}</p>
                  )}
                  <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">
                    {t(res.description)}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-gold-antique/20 pt-4">
                  {res.previewUrl && (
                    <button
                      type="button"
                      onClick={() => setActivePdf(res)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-3.5 py-2 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {language === 'ml' ? 'ഓൺലൈൻ വായിക്കുക' : language === 'ar' ? 'اقرأ أونلاين' : 'Read Online'}
                    </button>
                  )}
                  {res.downloadUrl && (
                    <a
                      href={res.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-deep/30 px-3 py-2 text-xs font-bold text-emerald-deep hover:bg-emerald-tint dark:border-gold-antique/35 dark:text-gold-antique"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </a>
                  )}
                  {res.driveViewUrl && (
                    <a
                      href={res.driveViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-gold-antique/35 px-3 py-2 text-xs font-semibold text-brown-medium hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/80 dark:hover:bg-night-surface"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Google Drive
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Wikisource & Internet Archive Classical Editions */}
      {filteredBooks.length > 0 && (
        <section>
          <h2 className="mb-5 text-xl font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml'
              ? `ക്ലാസിക്കൽ പതിപ്പുകളും വിവർത്തനങ്ങളും (${filteredBooks.length})`
              : language === 'ar'
              ? `الطبعات الكلاسيكية والترجمات (${filteredBooks.length})`
              : `Classical Editions & Academic Works (${filteredBooks.length})`}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBooks.map((book) => {
              const tocOpen = openToc === book.id;
              return (
                <article key={book.id} className="manuscript-card flex flex-col justify-between p-6">
                  <div>
                    <div
                      className="mb-4 flex h-32 flex-col items-center justify-center rounded-xl border border-gold-antique/40 p-4 text-center shadow-inner"
                      style={{ backgroundColor: book.coverColor }}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-antique">
                        {book.year}
                      </span>
                      <p dir="rtl" className="mt-1 font-arabic text-xl font-bold text-ivory-warm">
                        {book.arabicTitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="rounded-full bg-emerald-tint px-2.5 py-0.5 text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                        {t(book.language)}
                      </span>
                      <span className="text-brown-light dark:text-ivory-parchment/70">{t(book.author)}</span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold text-brown-dark dark:text-ivory-warm">
                      {t(book.title)}
                    </h3>
                    <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">
                      {t(book.description)}
                    </p>

                    {book.toc && book.toc.length > 0 && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => setOpenToc(tocOpen ? null : book.id)}
                          className="flex items-center gap-1 text-xs font-bold text-emerald-deep dark:text-gold-antique"
                        >
                          <span>
                            {language === 'ml' ? 'ഉള്ളടക്ക പട്ടിക' : language === 'ar' ? 'فهرس الكتاب' : 'Table of Contents'}
                          </span>
                          {tocOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                        </button>
                        {tocOpen && (
                          <ul className="mt-2 space-y-1 border-s-2 border-gold-antique/40 ps-3 text-xs text-brown-medium dark:text-ivory-parchment/80">
                            {book.toc.map((item, i) => (
                              <li key={i}>{t(item)}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-gold-antique/20 pt-4">
                    {book.readOnlineUrl && (
                      <a
                        href={book.readOnlineUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-deep px-3.5 py-2 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        {language === 'ml' ? 'ഓൺലൈൻ വായിക്കുക' : language === 'ar' ? 'اقرأ أونلاين' : 'Read Online'}
                      </a>
                    )}
                    <a
                      href={book.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-gold-antique/35 px-3 py-2 text-xs font-semibold text-brown-medium hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/80 dark:hover:bg-night-surface"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {book.sourceName}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {filteredDrive.length === 0 && filteredBooks.length === 0 && (
        <div className="manuscript-card p-8 text-center text-sm text-brown-light dark:text-ivory-parchment/70">
          No matching books or PDFs found for the selected filters.
        </div>
      )}

      {activePdf && activePdf.previewUrl && (
        <PdfReaderModal
          title={language === 'ml' ? activePdf.malayalamTitle : activePdf.title}
          previewUrl={activePdf.previewUrl}
          downloadUrl={activePdf.downloadUrl}
          driveUrl={activePdf.driveViewUrl}
          onClose={() => setActivePdf(null)}
        />
      )}

      <RelatedStudyPdfs topic="library" />
    </div>
  );
};
