import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass, GraduationCap, Landmark, Quote, TrendingUp, Users } from 'lucide-react';
import { CitationBlock } from '../components/CitationBlock';
import { CivilizationCycleDiagram, TaxCurveDiagram } from '../components/InteractiveDiagrams';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { TopicPageTag } from '../content/materials/pdfStudyManifest';
import { sciencesData } from '../content/theories/sciencesData';
import { theoriesData } from '../content/theories/theoriesData';
import { ui } from '../content/translations/ui';

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="h-6 w-6" />,
  TrendingUp: <TrendingUp className="h-6 w-6" />,
  BookOpen: <BookOpen className="h-6 w-6" />,
  Landmark: <Landmark className="h-6 w-6" />,
  GraduationCap: <GraduationCap className="h-6 w-6" />,
  Compass: <Compass className="h-6 w-6" />,
};

export const TheoriesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { language, t } = useLanguage();

  const activeTheory = slug ? theoriesData.find((th) => th.slug === slug) : undefined;

  if (!activeTheory) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <PageHead title={t(ui.nav.theories)} />
        <h1 className="text-2xl font-bold text-emerald-deep dark:text-gold-antique sm:text-3xl">
          {t(ui.sections.intellectualContributions)}
        </h1>
        <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'സാമൂഹ്യശാസ്ത്രം, സാമ്പത്തിക ശാസ്ത്രം, ചരിത്രവിജ്ഞാനീയം, രാഷ്ട്രമീമാംസ, വിദ്യാഭ്യാസം, തത്ത്വചിന്ത എന്നീ ആറ് മേഖലകളിലെ ഇബ്നു ഖൽദൂന്റെ സമഗ്ര സംഭാവനകൾ.'
            : language === 'ar'
            ? 'استكشف إسهامات ابن خلدون الرائدة في علم الاجتماع والاقتصاد والتاريخ والسياسة والتربية والفلسفة.'
            : 'Explore Ibn Khaldun’s six major intellectual pillars—each with beginner summaries, deep academic analysis, original Arabic quotations, and modern relevance.'}
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {theoriesData.map((th) => (
            <Link
              key={th.slug}
              to={`/theories/${th.slug}`}
              className="manuscript-card group flex flex-col justify-between p-6 hover:-translate-y-0.5 hover:border-emerald-deep/45"
            >
              <div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-tint text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                  {iconMap[th.icon]}
                </div>
                <h2 className="text-xl font-bold text-brown-dark group-hover:text-emerald-deep dark:text-ivory-warm dark:group-hover:text-gold-antique">
                  {t(th.title)}
                </h2>
                <p className="mt-1 text-xs font-medium text-gold-muted dark:text-gold-antique">{t(th.subtitle)}</p>
                <p className="mt-3 text-sm text-brown-medium dark:text-ivory-parchment/80">
                  {t(th.beginnerSummary)}
                </p>
              </div>
              <span className="mt-5 inline-block text-xs font-bold text-emerald-deep dark:text-gold-antique">
                {t(ui.sections.readMore)} →
              </span>
            </Link>
          ))}
        </div>

        {/* Other Sciences & Disciplines Discussed by Ibn Khaldun */}
        <section className="mt-14">
          <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
            {language === 'ml'
              ? 'ഭൂമിശാസ്ത്രം, ജനസംഖ്യ, കലകൾ, ഭാഷാശാസ്ത്രം — മറ്റു വിജ്ഞാനശാഖകളിലെ സംഭാവനകൾ'
              : language === 'ar'
              ? 'الجغرافيا والديموغرافيا والعمارة والصنائع واللسان في فكر ابن خلدون'
              : 'Geography, Demography, Urban Planning, Crafts, Language & Sciences'}
          </h2>
          <p className="mt-1.5 text-sm text-brown-medium dark:text-ivory-parchment/80">
            {language === 'ml'
              ? 'ഇബ്നു ഖൽദൂന്റെ മൗലിക സംഭാവനകളും അദ്ദേഹം വിവരിച്ച പൗരാണിക ശാസ്ത്രങ്ങളും തമ്മിലുള്ള കൃത്യമായ വേർതിരിവ്.'
              : language === 'ar'
              ? 'تمييز علمي بين إسهامات ابن خلدون الأصيلة والموضوعات التي وصفها من التراث السابق.'
              : 'Distinguishing Ibn Khaldun’s original analytical contributions from subjects he surveyed from earlier Islamic scholarship.'}
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {sciencesData.map((sc) => (
              <article key={sc.id} className="manuscript-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      sc.contributionType === 'original'
                        ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                        : 'bg-gold-soft text-brown-dark dark:bg-night-surface dark:text-gold-antique'
                    }`}
                  >
                    {sc.contributionType === 'original'
                      ? language === 'ml'
                        ? 'മൗലിക സംഭാവന'
                        : language === 'ar'
                        ? 'إسهام أصيل'
                        : 'Original Contribution'
                      : language === 'ml'
                      ? 'ചരിത്രപരമായ വിവരണം + വിശകലനം'
                      : language === 'ar'
                      ? 'عرض وتحليل'
                      : 'Surveyed & Contextualized'}
                  </span>
                  <span className="font-arabic text-sm font-bold text-brown-light dark:text-gold-soft">
                    {sc.arabicTitle}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-brown-dark dark:text-ivory-warm">
                  {t(sc.title)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
                  {t(sc.summary)}
                </p>
                <div className="mt-3 rounded-xl bg-ivory-parchment/75 p-3.5 text-xs leading-relaxed text-brown-dark dark:bg-night-surface dark:text-ivory-parchment/90">
                  {t(sc.distinctionNote)}
                </div>
                <CitationBlock references={sc.references} />
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageHead title={t(activeTheory.title)} description={t(activeTheory.beginnerSummary)} />

      <Link
        to="/theories"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:underline dark:text-gold-antique"
      >
        <ArrowLeft className="h-4 w-4" />
        {t(ui.nav.theories)}
      </Link>

      <div className="manuscript-card p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-deep text-gold-antique">
            {iconMap[activeTheory.icon]}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
              {t(activeTheory.title)}
            </h1>
            <p className="text-xs font-medium text-brown-light dark:text-gold-antique">
              {t(activeTheory.subtitle)}
            </p>
          </div>
        </div>

        {/* Beginner Summary */}
        <div className="mt-6 rounded-2xl border-s-4 border-gold-antique bg-gold-soft/50 p-5 dark:bg-night-surface">
          <h2 className="text-xs font-bold uppercase tracking-wider text-brown-dark dark:text-gold-antique">
            {language === 'ml'
              ? 'ലളിതമായ ആമുഖം (തുടക്കക്കാർക്ക്)'
              : language === 'ar'
              ? 'ملخص مبسط للمبتدئين'
              : 'Simple Explanation for Beginners'}
          </h2>
          <p className="mt-2 text-base font-medium text-brown-dark dark:text-ivory-warm">
            {t(activeTheory.beginnerSummary)}
          </p>
        </div>

        {/* Detailed Explanation */}
        <div className="mt-8 space-y-4">
          <h2 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml' ? 'വിശദമായ അപഗ്രഥനം' : language === 'ar' ? 'الشرح التفصيلي' : 'Detailed Academic Explanation'}
          </h2>
          {activeTheory.detailedExplanation.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
              {t(p)}
            </p>
          ))}
        </div>

        {/* Key Concepts */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {activeTheory.keyConcepts.map((kc) => (
            <div key={kc.term} className="rounded-xl border border-gold-antique/30 bg-ivory-parchment/60 p-4 dark:border-night-border dark:bg-night-surface">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-emerald-deep dark:text-gold-antique">{t(kc.title)}</span>
                <span className="font-arabic text-base font-bold text-brown-dark dark:text-ivory-warm">{kc.arabic}</span>
              </div>
              <p className="mt-1.5 text-sm text-brown-medium dark:text-ivory-parchment/80">{t(kc.description)}</p>
            </div>
          ))}
        </div>

        {/* Original Quotations */}
        <div className="mt-8 space-y-4">
          <h2 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml' ? 'മൂലകൃതിയിലെ ഉദ്ധരണികൾ' : language === 'ar' ? 'نصوص مختارة من المقدمة' : 'Original Quotations'}
          </h2>
          {activeTheory.quotations.map((q, idx) => (
            <blockquote key={idx} className="rounded-2xl border border-gold-antique/40 bg-ivory-warm p-5 dark:border-night-border dark:bg-night-bg">
              <div className="flex items-start gap-3">
                <Quote className="mt-1 h-5 w-5 shrink-0 text-gold-antique" />
                <div className="w-full">
                  <p dir="rtl" className="font-arabic text-lg font-bold leading-loose text-emerald-deep dark:text-gold-soft">
                    «{q.arabic}»
                  </p>
                  <p className="mt-2 text-sm italic text-brown-dark dark:text-ivory-parchment/90">
                    {t(q.translation)}
                  </p>
                  <footer className="mt-2 text-xs font-semibold text-brown-light dark:text-gold-antique/80">
                    — {q.reference}
                  </footer>
                </div>
              </div>
            </blockquote>
          ))}
        </div>

        {/* Historical Context, Examples, Modern Relevance */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl bg-ivory-parchment/70 p-5 dark:bg-night-surface">
            <h3 className="text-sm font-bold text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'ചരിത്ര പശ്ചാത്തലം' : language === 'ar' ? 'السياق التاريخي' : 'Historical Context'}
            </h3>
            <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(activeTheory.historicalContext)}</p>
          </div>
          <div className="rounded-xl bg-ivory-parchment/70 p-5 dark:bg-night-surface">
            <h3 className="text-sm font-bold text-emerald-deep dark:text-gold-antique">
              {language === 'ml' ? 'ആധുനിക പ്രസക്തി' : language === 'ar' ? 'الأهمية المعاصرة' : 'Modern Relevance'}
            </h3>
            <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(activeTheory.modernRelevance)}</p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-gold-antique/25 p-5 dark:border-night-border">
          <h3 className="text-sm font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml' ? 'പ്രായോഗിക ഉദാഹരണങ്ങൾ' : language === 'ar' ? 'أمثلة تطبيقية' : 'Practical Examples'}
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-brown-medium dark:text-ivory-parchment/85">
            {activeTheory.practicalExamples.map((ex, i) => (
              <li key={i}>• {t(ex)}</li>
            ))}
          </ul>
        </div>

        <CitationBlock references={activeTheory.sources} />
      </div>

      {/* Interactive Diagrams for Sociology, Political Science, Economics */}
      {(activeTheory.slug === 'sociology' || activeTheory.slug === 'political-science') && (
        <div className="mt-8">
          <CivilizationCycleDiagram />
        </div>
      )}
      {activeTheory.slug === 'economics' && (
        <div className="mt-8">
          <TaxCurveDiagram />
        </div>
      )}

      <RelatedStudyPdfs topic={activeTheory.slug as TopicPageTag} />
    </div>
  );
};
