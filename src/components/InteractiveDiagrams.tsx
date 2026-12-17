import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const CivilizationCycleDiagram: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      num: 1,
      title: { ml: 'വിജയവും സ്ഥാപനവും', en: '1. Conquest & Foundation', ar: '١. طور الظفر والتأسيس' },
      desc: {
        ml: 'ശക്തമായ അസ്വബിയ്യയിലൂടെ പുതിയ ഭരണകൂടം സ്ഥാപിക്കുന്നു; ഭരണാധികാരി ജനങ്ങളുമായി അധികാരം പങ്കിടുന്നു.',
        en: 'Strong Asabiyyah unites the group to overthrow a declining power; the ruler governs alongside peers.',
        ar: 'تتوحد الجماعة بعصبية قوية وتؤسس الدولة، ويشترك الحاكم مع قومه في المجد.',
      },
    },
    {
      num: 2,
      title: { ml: 'ഏകാധിപത്യം', en: '2. Autocracy & Consolidation', ar: '٢. طور الاستبداد' },
      desc: {
        ml: 'ഭരണാധികാരി ഗോത്ര പങ്കാളികളെ ഒഴിവാക്കി അധികാരം സ്വന്തം കൈകളിൽ കേന്ദ്രീകരിക്കുന്നു.',
        en: 'The ruler sidelines tribal allies, monopolizes power, and relies on salaried bureaucrats and mercenaries.',
        ar: 'ينفرد الحاكم بالسلطة ويقصي أبناء عشيرته معتمداً على الموالي والمرتزقة.',
      },
    },
    {
      num: 3,
      title: { ml: 'സമൃദ്ധിയും നിർമ്മാണവും', en: '3. Prosperity & Culture', ar: '٣. طور الفراغ والدعة' },
      desc: {
        ml: 'നഗരവൽക്കരണം, കല, ശാസ്ത്രം, വൻകിട നിർമ്മാണങ്ങൾ, നികുതി ശേഖരണം എന്നിവ ഉച്ചസ്ഥായിയിലെത്തുന്നു.',
        en: 'Peak of urban civilization, architecture, arts, and state revenue collection.',
        ar: 'ذروة الازدهار العمراني والعلمي والمعماري وتحصيل الأموال.',
      },
    },
    {
      num: 4,
      title: { ml: 'സംതൃപ്തിയും സ്തംഭനവും', en: '4. Contentment & Stagnation', ar: '٤. طور القنوع والمسالمة' },
      desc: {
        ml: 'പൂർവ്വികരുടെ നേട്ടങ്ങളിൽ തൃപ്തിപ്പെട്ട് പുതിയ മാറ്റങ്ങളില്ലാതെ അനുകരണത്തിൽ ഒതുങ്ങുന്നു.',
        en: 'Rulers imitate predecessors complacently, avoiding innovation and losing vigor.',
        ar: 'يكتفي الحكام بتقليد الأسلاف دون تجديد، فتضعف همة الدولة.',
      },
    },
    {
      num: 5,
      title: { ml: 'ധൂർത്തും തകർച്ചയും', en: '5. Waste & Decline', ar: '٥. طور الإسراف والانقراض' },
      desc: {
        ml: 'ആഡംബരം, അഴിമതി, അമിത നികുതി എന്നിവ കാരണം സമ്പദ്‌വ്യവസ്ഥ തകരുകയും രാജവംശം അവസാനിക്കുകയും ചെയ്യുന്നു.',
        en: 'Extravagance, corruption, and heavy taxation ruin the economy; the dynasty collapses.',
        ar: 'يستشري الترف والفساد والضرائب الجائرة، فتنهار الدولة وتخلفها عصبية جديدة.',
      },
    },
  ];

  return (
    <div className="manuscript-card p-6">
      <h3 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">
        {language === 'ml'
          ? 'നാഗരികതയുടെയും രാജവംശത്തിന്റെയും 5 ഘട്ടങ്ങൾ (ഇന്ററാക്ടീവ്)'
          : language === 'ar'
          ? 'أطوار الدولة الخمسة عند ابن خلدون (تفاعلي)'
          : 'Interactive 5-Stage Dynastic & Civilization Cycle'}
      </h3>
      <p className="mt-1 text-xs text-brown-light dark:text-ivory-parchment/70">
        {language === 'ml'
          ? 'ഓരോ ഘട്ടത്തിലും ക്ലിക്ക് ചെയ്ത് വിശദാംശങ്ങൾ കാണുക'
          : language === 'ar'
          ? 'انقر على أي مرحلة لاستعراض تفاصيلها'
          : 'Click any stage to inspect its sociological dynamics'}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {stages.map((st, idx) => (
          <button
            key={st.num}
            type="button"
            onClick={() => setActiveStage(idx)}
            className={`rounded-xl border p-3 text-start transition ${
              activeStage === idx
                ? 'border-emerald-deep bg-emerald-deep text-ivory-warm dark:border-gold-antique dark:bg-gold-antique dark:text-night-bg'
                : 'border-gold-antique/30 bg-ivory-parchment/60 text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:bg-night-surface dark:text-ivory-warm'
            }`}
          >
            <div className="text-xs font-bold opacity-80">Stage {st.num}</div>
            <div className="mt-1 text-xs font-semibold leading-snug">{t(st.title)}</div>
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-gold-antique/30 bg-ivory-parchment/70 p-4 dark:border-night-border dark:bg-night-surface">
        <h4 className="font-bold text-emerald-deep dark:text-gold-antique">{t(stages[activeStage].title)}</h4>
        <p className="mt-1 text-sm text-brown-medium dark:text-ivory-parchment/85">
          {t(stages[activeStage].desc)}
        </p>
      </div>
    </div>
  );
};

export const TaxCurveDiagram: React.FC = () => {
  const { language } = useLanguage();
  const [taxRate, setTaxRate] = useState(35);

  // Inverted-U curve: revenue peaks around 35-45%
  const revenue = Math.max(0, Math.round(100 - Math.pow((taxRate - 40) / 4.2, 2)));
  const incentive = Math.max(5, 100 - taxRate);

  return (
    <div className="manuscript-card p-6">
      <h3 className="text-lg font-bold text-emerald-deep dark:text-gold-antique">
        {language === 'ml'
          ? 'നികുതി നിരക്കും സർക്കാർ വരുമാനവും (ഇബ്നു ഖൽദൂന്റെ നികുതി വക്രം)'
          : language === 'ar'
          ? 'منحنى الجباية عند ابن خلدون (الضريبة مقابل الإيرادات)'
          : 'Khaldunian Taxation Curve Simulator'}
      </h3>
      <p className="mt-1 text-xs text-brown-light dark:text-ivory-parchment/70">
        {language === 'ml'
          ? 'നികുതി നിരക്ക് മാറ്റി ഉൽപ്പാദനക്ഷമതയിലും വരുമാനത്തിലും ഉണ്ടാകുന്ന മാറ്റം നിരീക്ഷിക്കുക'
          : language === 'ar'
          ? 'حرّك المؤشر لملاحظة أثر رفع الضرائب على الحافز الاقتصادي وحصيلة الدولة'
          : 'Adjust the tax rate slider to see how excessive taxation reduces economic incentive and shrinks total revenue.'}
      </p>

      <div className="mt-5">
        <label className="flex justify-between text-sm font-semibold text-brown-dark dark:text-ivory-warm">
          <span>{language === 'ml' ? 'നികുതി നിരക്ക്' : language === 'ar' ? 'معدل الضريبة' : 'Tax Assessment Rate'}</span>
          <span className="text-emerald-deep dark:text-gold-antique">{taxRate}%</span>
        </label>
        <input
          type="range"
          min={5}
          max={90}
          value={taxRate}
          onChange={(e) => setTaxRate(Number(e.target.value))}
          className="mt-2 w-full accent-emerald-deep dark:accent-gold-antique"
        />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-ivory-parchment/80 p-4 dark:bg-night-surface">
          <div className="text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
            {language === 'ml' ? 'മൊത്തം സർക്കാർ വരുമാനം' : language === 'ar' ? 'إجمالي إيرادات الدولة' : 'Total State Revenue'}
          </div>
          <div className="mt-1 text-2xl font-bold text-emerald-deep dark:text-gold-antique">{revenue} / 100</div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ivory-warm dark:bg-night-card">
            <div className="h-full bg-emerald-deep transition-all dark:bg-gold-antique" style={{ width: `${revenue}%` }} />
          </div>
        </div>

        <div className="rounded-xl bg-ivory-parchment/80 p-4 dark:bg-night-surface">
          <div className="text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
            {language === 'ml' ? 'വ്യാപാര-ഉൽപ്പാദന ഉത്സാഹം' : language === 'ar' ? 'حافز العمل والإنتاج' : 'Enterprise & Work Incentive'}
          </div>
          <div className="mt-1 text-2xl font-bold text-brown-dark dark:text-ivory-warm">{incentive}%</div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-ivory-warm dark:bg-night-card">
            <div className="h-full bg-gold-antique transition-all" style={{ width: `${incentive}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
