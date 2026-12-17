import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { educationTopics } from '../content/education/educationData';
import { ui } from '../content/translations/ui';

export const EducationPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<string>('all');

  const filters = [
    { id: 'all', label: { ml: 'എല്ലാം', en: 'All Topics', ar: 'الكل' } },
    { id: 'religious', label: { ml: 'മത-ഭാഷാ പഠനം', en: 'Religious & Literary', ar: 'العلوم الشرعية واللغوية' } },
    { id: 'rational', label: { ml: 'തർക്കശാസ്ത്രവും തത്ത്വചിന്തയും', en: 'Logic, Philosophy & Math', ar: 'العلوم العقلية' } },
    { id: 'teachers', label: { ml: 'ഗുരുക്കന്മാർ', en: 'Teachers & Influences', ar: 'الشيوخ والتأثيرات' } },
    { id: 'environment', label: { ml: 'വൈജ്ഞാനിക അന്തരീക്ഷം', en: 'North African Context', ar: 'البيئة التعليمية' } },
  ];

  const visible = filter === 'all' ? educationTopics : educationTopics.filter((item) => item.category === filter);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.education)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <GraduationCap className="h-4 w-4" />
          <span>1332–1354 • Tunis & Fez</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.education)}
        </h1>
        <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'ഖുർആൻ, ഹദീസ്, ഫിഖ്ഹ്, അറബി സാഹിത്യം, തർക്കശാസ്ത്രം, തത്ത്വചിന്ത, ഗണിതം എന്നിവയിലുള്ള ഇബ്നു ഖൽദൂന്റെ പരിശീലനവും പ്രമുഖ ഗുരുക്കന്മാരും.'
            : language === 'ar'
            ? 'تكوين ابن خلدون في العلوم الشرعية واللغوية والعقلية وأبرز شيوخه والبيئة العلمية في المغرب الإسلامي.'
            : 'Ibn Khaldun’s multidisciplinary formation in Quranic studies, Hadith, Maliki fiqh, Arabic literature, logic, philosophy, mathematics, and his teachers.'}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === f.id
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {visible.map((topic) => (
          <section key={topic.id} className="manuscript-card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique">{t(topic.title)}</h2>
            <p className="mt-1 text-sm font-medium text-brown-light dark:text-ivory-parchment/70">{t(topic.subtitle)}</p>

            <div className="mt-4 space-y-3 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85">
              {topic.description.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
            </div>

            {topic.keyFigures && (
              <div className="mt-4 rounded-xl bg-ivory-parchment/80 p-3.5 text-sm dark:bg-night-surface">
                <span className="font-bold text-emerald-deep dark:text-gold-antique">
                  {language === 'ml' ? 'പ്രമുഖ വ്യക്തിത്വങ്ങൾ: ' : language === 'ar' ? 'أبرز الأعلام: ' : 'Key Figures: '}
                </span>
                <span className="text-brown-dark dark:text-ivory-warm">{t(topic.keyFigures)}</span>
              </div>
            )}

            <div className="mt-4 border-t border-gold-antique/20 pt-3 text-xs text-brown-light dark:text-ivory-parchment/65">
              {topic.references.map((r, i) => (
                <div key={i}>• {r.citation}</div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <RelatedStudyPdfs topic="education" />
    </div>
  );
};
