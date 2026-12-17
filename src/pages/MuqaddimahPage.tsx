import React, { useState } from 'react';
import { BookOpen, ExternalLink, Quote } from 'lucide-react';
import { CitationBlock } from '../components/CitationBlock';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { muqaddimahChapters } from '../content/muqaddimahData';

export const MuqaddimahPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeChapter, setActiveChapter] = useState(0);
  const ch = muqaddimahChapters[activeChapter];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead
        title={
          language === 'ml'
            ? 'അൽ-മുഖദ്ദിമ: അധ്യായം തിരിച്ചുള്ള സമഗ്ര പഠനം'
            : language === 'ar'
            ? 'دراسة تحليلية لأبواب المقدمة الستة'
            : 'Al-Muqaddimah: Chapter-by-Chapter Study'
        }
      />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <BookOpen className="h-4 w-4" />
          <span>1377 • Kitab al-Ibar, Book I (6 Major Chapters)</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {language === 'ml'
            ? 'അൽ-മുഖദ്ദിമ: ആറ് അധ്യായങ്ങളുടെ സമഗ്ര പഠനം'
            : language === 'ar'
            ? 'المقدمة: دراسة مفصلة للأبواب الستة'
            : 'Al-Muqaddimah: Comprehensive Six-Chapter Study'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'ഇബ്നു ഖൽദൂന്റെ വിഖ്യാത കൃതിയായ അൽ-മുഖദ്ദിമയിലെ ആറ് പ്രധാന അധ്യായങ്ങളുടെയും ആമുഖം, സംഗ്രഹം, ഉപവിഷയങ്ങൾ, മൂലകൃതി ഉദ്ധരണികൾ, സമകാലിക പ്രസക്തി, അവലംബങ്ങൾ.'
            : language === 'ar'
            ? 'استعراض تحليلي لأبواب المقدمة الستة مع النصوص الأصلية والشروح والسياق التاريخي والأهمية المعاصرة.'
            : 'An in-depth academic guide to all six chapters of Al-Muqaddimah—featuring themes, subtopics, original Arabic quotations, practical examples, scholarly interpretations, and clickable references.'}
        </p>

        {/* Chapter Selector Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {muqaddimahChapters.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveChapter(idx)}
              className={`rounded-xl border p-3 text-start transition ${
                activeChapter === idx
                  ? 'border-emerald-deep bg-emerald-deep text-ivory-warm shadow-sm dark:border-gold-antique dark:bg-gold-antique dark:text-night-bg'
                  : 'border-gold-antique/30 bg-ivory-card text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-warm'
              }`}
            >
              <div className="text-[11px] font-bold opacity-80">Chapter {item.number}</div>
              <div className="mt-0.5 line-clamp-2 text-xs font-semibold">{t(item.title)}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Chapter Content */}
      <article className="manuscript-card p-6 sm:p-10">
        <div className="border-b border-gold-antique/25 pb-5">
          <p dir="rtl" className="font-arabic text-xl font-bold text-gold-muted dark:text-gold-antique">
            {ch.arabicTitle}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
            {t(ch.title)}
          </h2>
          <p className="mt-3 rounded-xl border-s-4 border-gold-antique bg-gold-soft/45 p-4 text-sm font-medium text-brown-dark dark:bg-night-surface dark:text-ivory-parchment">
            {t(ch.introduction)}
          </p>
        </div>

        {/* Detailed Summary */}
        <div className="mt-6 space-y-4 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
          {ch.detailedSummary.map((para, i) => (
            <p key={i}>{t(para)}</p>
          ))}
        </div>

        {/* Themes & Subtopics */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-ivory-parchment/70 p-5 dark:bg-night-surface">
            <h3 className="text-sm font-bold text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'പ്രധാന പ്രമേയങ്ങൾ' : language === 'ar' ? 'المحاور الرئيسية' : 'Major Themes'}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-brown-dark dark:text-ivory-warm">
              {ch.themes.map((th, i) => (
                <li key={i}>• {t(th)}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-ivory-parchment/70 p-5 dark:bg-night-surface">
            <h3 className="text-sm font-bold text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'ഉപവിഷയങ്ങൾ' : language === 'ar' ? 'الموضوعات الفرعية' : 'Subtopics'}
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-sm text-brown-dark dark:text-ivory-warm">
              {ch.subtopics.map((st, i) => (
                <li key={i}>• {t(st)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Original Arabic Quotation with Malayalam Translation & Explanation */}
        <blockquote className="mt-8 rounded-2xl border border-gold-antique/45 bg-ivory-warm p-6 dark:border-night-border dark:bg-night-bg">
          <div className="flex items-start gap-3">
            <Quote className="mt-1 h-5 w-5 shrink-0 text-gold-antique" />
            <div className="w-full">
              <p dir="rtl" className="font-arabic text-xl font-bold leading-loose text-emerald-deep dark:text-gold-soft">
                «{ch.quotation.arabic}»
              </p>
              <p className="mt-3 text-sm font-semibold text-brown-dark dark:text-ivory-warm">
                {ch.quotation.malayalamTranslation}
              </p>
              <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">
                {ch.quotation.malayalamExplanation}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gold-antique/20 pt-3 text-xs text-brown-light dark:text-ivory-parchment/70">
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

        {/* Practical Example, Modern Relevance, Scholarly Interpretation */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gold-antique/25 p-4 dark:border-night-border">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'പ്രായോഗിക ഉദാഹരണം' : language === 'ar' ? 'مثال تطبيقي' : 'Practical Example'}
            </h3>
            <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(ch.practicalExample)}</p>
          </div>
          <div className="rounded-xl border border-gold-antique/25 p-4 dark:border-night-border">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'ആധുനിക പ്രസക്തി' : language === 'ar' ? 'الأهمية المعاصرة' : 'Modern Relevance'}
            </h3>
            <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(ch.modernRelevance)}</p>
          </div>
          <div className="rounded-xl border border-gold-antique/25 p-4 dark:border-night-border">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'പണ്ഡിത വ്യാഖ്യാനങ്ങൾ' : language === 'ar' ? 'القراءات الأكاديمية' : 'Scholarly Interpretations'}
            </h3>
            <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(ch.scholarlyInterpretation)}</p>
          </div>
        </div>

        <CitationBlock references={ch.references} />
      </article>

      <RelatedStudyPdfs topic="library" />
    </div>
  );
};
