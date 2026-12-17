import React from 'react';
import { Bookmark, CheckCircle2, Info } from 'lucide-react';
import { CitationBlock } from '../components/CitationBlock';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { useStudy } from '../context/StudyContext';
import { biographySections } from '../content/biography/biographyData';
import { historicalBackgroundData } from '../content/biography/historicalBackgroundData';
import { ui } from '../content/translations/ui';

export const BiographyPage: React.FC = () => {
  const { language, t } = useLanguage();
  const { isBookmarked, toggleBookmark, isRead, markAsRead } = useStudy();

  const readCount = biographySections.filter((s) => isRead(`bio-${s.id}`)).length;
  const progressPct = Math.round((readCount / biographySections.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.biography)} description={t(ui.hero.intro)} />

      {/* Header + Progress */}
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-gold-antique/25 pb-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold-muted dark:text-gold-antique">
            1332 – 1406 • {t(ui.shortName)}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
            {t(ui.nav.biography)}
          </h1>
        </div>
        <div className="w-full max-w-xs">
          <div className="mb-1 flex justify-between text-xs font-semibold text-brown-medium dark:text-ivory-parchment/80">
            <span>{language === 'ml' ? 'വായനാ പുരോഗതി' : language === 'ar' ? 'تقدم القراءة' : 'Reading Progress'}</span>
            <span>{progressPct}% ({readCount}/{biographySections.length})</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-ivory-parchment dark:bg-night-card">
            <div
              className="h-full rounded-full bg-emerald-deep transition-all duration-300 dark:bg-gold-antique"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Quick Chapter Pills */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {biographySections.map((sec, idx) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="shrink-0 rounded-full border border-gold-antique/35 bg-ivory-card px-3.5 py-1.5 text-xs font-semibold text-emerald-deep dark:border-night-border dark:bg-night-card dark:text-gold-antique"
          >
            {idx + 1}. {sec.period.split('•')[0].trim()}
          </a>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Table of Contents Sidebar (Desktop) */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="manuscript-card sticky top-24 p-5">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'അധ്യായങ്ങൾ' : language === 'ar' ? 'فصول السيرة' : 'Chapters'}
            </h2>
            <nav className="space-y-1.5">
              {biographySections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-brown-dark hover:bg-emerald-tint dark:text-ivory-warm dark:hover:bg-night-surface"
                >
                  <span className="line-clamp-1">
                    {idx + 1}. {t(sec.title)}
                  </span>
                  {isRead(`bio-${sec.id}`) && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-deep dark:text-gold-antique" />}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Articles */}
        <div className="space-y-8 lg:col-span-8">
          {biographySections.map((sec) => {
            const itemId = `bio-${sec.id}`;
            const saved = isBookmarked(itemId);
            const completed = isRead(itemId);

            return (
              <article key={sec.id} id={sec.id} className="manuscript-card scroll-mt-24 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                    {sec.period}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(itemId)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        saved
                          ? 'border-gold-antique bg-gold-antique/20 text-brown-dark dark:text-gold-antique'
                          : 'border-gold-antique/30 text-brown-light hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/70'
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                      {saved ? t(ui.sections.bookmarked) : t(ui.sections.bookmark)}
                    </button>
                    <button
                      type="button"
                      onClick={() => markAsRead(itemId)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        completed
                          ? 'border-emerald-deep bg-emerald-deep text-ivory-warm dark:border-gold-antique dark:bg-gold-antique dark:text-night-bg'
                          : 'border-emerald-deep/30 text-emerald-deep hover:bg-emerald-tint dark:border-night-border dark:text-gold-antique'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {completed ? t(ui.sections.completed) : t(ui.sections.markRead)}
                    </button>
                  </div>
                </div>

                <h2 className="mt-4 text-xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-2xl">
                  {t(sec.title)}
                </h2>
                <p className="mt-2 rounded-xl border-s-4 border-gold-antique bg-ivory-parchment/70 p-3.5 text-sm font-medium text-brown-dark dark:bg-night-surface dark:text-ivory-parchment">
                  {t(sec.summary)}
                </p>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
                  {sec.content.map((para, i) => (
                    <p key={i}>{t(para)}</p>
                  ))}
                </div>

                {sec.disputedNote && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-gold-antique/40 bg-gold-soft/45 p-4 text-sm text-brown-dark dark:bg-night-surface dark:text-ivory-parchment/90">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-muted dark:text-gold-antique" />
                    <p>{t(sec.disputedNote)}</p>
                  </div>
                )}

                <CitationBlock references={sec.references} />
              </article>
            );
          })}

          {/* 14th-Century Historical Background */}
          <section className="pt-4">
            <h2 className="mb-4 text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
              {language === 'ml'
                ? '14-ാം നൂറ്റാണ്ടിലെ ചരിത്രപശ്ചാത്തലവും രാജവംശങ്ങളും'
                : language === 'ar'
                ? 'السياق التاريخي والسياسي في القرن الرابع عشر'
                : '14th-Century Historical & Political Background'}
            </h2>
            <div className="space-y-6">
              {historicalBackgroundData.map((hb) => (
                <article key={hb.id} className="manuscript-card p-6 sm:p-8">
                  <span className="text-xs font-bold text-gold-muted dark:text-gold-antique">
                    {t(hb.subtitle)}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-emerald-deep dark:text-ivory-warm">
                    {t(hb.title)}
                  </h3>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
                    {hb.content.map((p, idx) => (
                      <p key={idx}>{t(p)}</p>
                    ))}
                  </div>
                  <CitationBlock references={hb.references} />
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      <RelatedStudyPdfs topic="biography" />
    </div>
  );
};
