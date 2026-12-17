import React from 'react';
import { Scale } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { contemporaryAreas, thinkerComparisons } from '../content/relevance/relevanceData';
import { ui } from '../content/translations/ui';

export const RelevancePage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.relevance)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <Scale className="h-4 w-4" />
          <span>14th Century → 21st Century</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.relevance)}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'ആധുനിക സാമൂഹ്യശാസ്ത്രം, സാമ്പത്തിക നയം, സദ്ഭരണം, നഗരവൽക്കരണം എന്നിവയിൽ ഇബ്നു ഖൽദൂന്റെ പ്രസക്തിയും പ്രമുഖ ആധുനിക ചിന്തകരുമായുള്ള ഉത്തരവാദിത്തപൂർണ്ണമായ താരതമ്യ പഠനവും.'
            : language === 'ar'
            ? 'الأهمية المعاصرة لفكر ابن خلدون في علم الاجتماع والاقتصاد والحوكمة والتحضر، مع مقارنات أكاديمية دقيقة بأبرز المفكرين الحديثين.'
            : 'How Ibn Khaldun’s insights illuminate modern sociology, fiscal policy, governance, and urbanization—alongside academically responsible comparisons with modern thinkers.'}
        </p>
      </div>

      {/* Contemporary Thematic Areas */}
      <div className="mb-12 grid gap-5 md:grid-cols-2">
        {contemporaryAreas.map((area) => (
          <div key={area.id} className="manuscript-card p-6">
            <h2 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">{t(area.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
              {t(area.summary)}
            </p>
          </div>
        ))}
      </div>

      {/* Comparative Analysis with Modern Thinkers */}
      <h2 className="mb-5 text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
        {language === 'ml'
          ? 'ആധുനിക ചിന്തകരുമായുള്ള താരതമ്യ പഠനം'
          : language === 'ar'
          ? 'مقارنات علمية مع أبرز المفكرين الحديثين'
          : 'Academically Responsible Comparisons with Modern Thinkers'}
      </h2>

      <div className="space-y-5">
        {thinkerComparisons.map((th) => (
          <div key={th.id} className="manuscript-card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-gold-antique/20 pb-3">
              <div>
                <h3 className="text-lg font-bold text-brown-dark dark:text-ivory-warm">{th.name}</h3>
                <span className="text-xs font-medium text-brown-light dark:text-ivory-parchment/70">
                  {th.era} • {t(th.field)}
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-emerald-tint/60 p-4 dark:bg-night-surface">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
                  {language === 'ml' ? 'സാമ്യതകൾ' : language === 'ar' ? 'أوجه التشابه' : 'Similarities'}
                </h4>
                <p className="mt-1.5 text-sm text-brown-dark dark:text-ivory-parchment/85">{t(th.similarities)}</p>
              </div>
              <div className="rounded-xl bg-ivory-parchment/70 p-4 dark:bg-night-surface">
                <h4 className="text-xs font-bold uppercase tracking-wider text-brown-medium dark:text-gold-antique">
                  {language === 'ml' ? 'വ്യത്യാസങ്ങൾ' : language === 'ar' ? 'أوجه الاختلاف' : 'Differences'}
                </h4>
                <p className="mt-1.5 text-sm text-brown-dark dark:text-ivory-parchment/85">{t(th.differences)}</p>
              </div>
              <div className="rounded-xl border border-gold-antique/30 p-4 dark:border-night-border">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gold-muted dark:text-gold-antique">
                  {language === 'ml' ? 'രേഖപ്പെടുത്തിയ സ്വാധീനം' : language === 'ar' ? 'التأثير الموثق' : 'Documented Influence'}
                </h4>
                <p className="mt-1.5 text-sm text-brown-dark dark:text-ivory-parchment/85">
                  {t(th.intellectualInfluence)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <RelatedStudyPdfs topic="relevance" />
    </div>
  );
};
