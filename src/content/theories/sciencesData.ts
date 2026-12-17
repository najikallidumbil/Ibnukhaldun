import { LocalizedText, ReferenceItem } from '../../types/content';

export interface ScienceDiscussionItem {
  id: string;
  contributionType: 'original' | 'surveyed';
  title: LocalizedText;
  arabicTitle: string;
  summary: LocalizedText;
  distinctionNote: LocalizedText;
  references: ReferenceItem[];
}

export const sciencesData: ScienceDiscussionItem[] = [
  {
    id: 'sci-geography-climate',
    contributionType: 'surveyed',
    title: {
      ml: 'ഭൂമിശാസ്ത്രം, കാലാവസ്ഥ, പരിസ്ഥിതി (Geography & Climate)',
      en: 'Geography, Climate & Environmental Influences',
      ar: 'الجغرافيا والمناخ والبيئة',
    },
    arabicTitle: 'الأقاليم السبعة وتأثير الهواء في أخلاق البشر',
    summary: {
      ml: 'അൽ-ഇദ്‌രീസിയുടെ ഭൂമിശാസ്ത്രത്തെ അടിസ്ഥാനമാക്കി ഭൂമിയെ ഏഴ് കാലാവസ്ഥാ മേഖലകളായി (അഖ്‌ലീമുകൾ) വിഭജിച്ചു. ഭക്ഷണ ലഭ്യതയും കാലാവസ്ഥയും മനുഷ്യന്റെ ശരീരപ്രകൃതിയെയും ജീവിതരീതിയെയും സ്വാധീനിക്കുന്നുവെന്ന് അദ്ദേഹം വിശദീകരിച്ചു.',
      en: 'Drawing on Ptolemy and al-Idrisi, Ibn Khaldun divided the inhabited world into seven climes (aqalim) and examined how diet, scarcity, and climate shape human temperament and settlement patterns.',
      ar: 'اعتمد على الإدريسي في تقسيم المعمورة إلى سبعة أقاليم، ودرس أثر المناخ والغذاء والبيئة في طبائع البشر وأنماط استقرارهم.',
    },
    distinctionNote: {
      ml: 'വിമർശനാത്മക വേർതിരിവ്: പരിസ്ഥിതിയും സമൂഹവും തമ്മിലുള്ള ബന്ധം അദ്ദേഹം നിരീക്ഷിച്ചുവെങ്കിലും, ഏഴ് കാലാവസ്ഥാ മേഖലകളെക്കുറിച്ചുള്ള ചില പൗരാണിക പൊതുവൽക്കരണങ്ങൾ ആധുനിക ശാസ്ത്രം അംഗീകരിക്കുന്നില്ല.',
      en: 'Original vs. Surveyed: While his linkage of environment, food, and social organization was insightful, his reliance on medieval climatic determinism regarding skin color and temperament reflects pre-modern assumptions rejected today.',
      ar: 'تمييز علمي: استلهم التقسيم الجغرافي من التراث السابق، وتُعد بعض تعميماته المناخية حول طبائع الشعوب غير مقبولة في العلم الحديث.',
    },
    references: [
      {
        citation: 'Ibn Khaldun, Al-Muqaddimah, Book I, Prefatory Discussions 2–5 (Wikisource Arabic).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86',
      },
    ],
  },
  {
    id: 'sci-demography-urban',
    contributionType: 'original',
    title: {
      ml: 'ജനസംഖ്യാ ശാസ്ത്രം, നഗരവൽക്കരണം, വാസ്തുവിദ്യ (Demography & Urban Planning)',
      en: 'Demography, Urbanization & Architecture',
      ar: 'الديموغرافيا والعمران الحضري والعمارة',
    },
    arabicTitle: 'في البلدان والأمصار واختطاط المدن',
    summary: {
      ml: 'നഗരങ്ങൾ നിർമ്മിക്കുമ്പോൾ ശുദ്ധവായു, ജലലഭ്യത, മേച്ചിൽപ്പുറങ്ങൾ, പ്രതിരോധ സുരക്ഷ എന്നിവ പരിഗണിക്കണമെന്ന് അധ്യായം 4-ൽ അദ്ദേഹം നിർദ്ദേശിച്ചു. ജനസംഖ്യാ വർദ്ധനവ് എങ്ങനെ തൊഴിൽ വൈദഗ്ധ്യവും സമ്പത്തും വളർത്തുന്നുവെന്ന് അദ്ദേഹം തെളിയിച്ചു.',
      en: 'In Book IV, Ibn Khaldun formulated original principles of urban planning (clean air, water supply, pasture, defensibility) and demonstrated how population density drives specialization, wage differentials, and architectural scale.',
      ar: 'في الفصل الرابع، وضع شروطاً علمية لاختطاط المدن (جودة الهواء، توفر المياه، المراعي، التحصين)، وربط بين الكثافة السكانية وتخصص المهن وازدهار العمران.',
    },
    distinctionNote: {
      ml: 'മൗലിക സംഭാവന: നഗരവൽക്കരണവും ജനസംഖ്യാ വളർച്ചയും സാമ്പത്തിക-സാമൂഹിക ഘടനയെ എങ്ങനെ മാറ്റുന്നുവെന്ന അദ്ദേഹത്തിന്റെ വിശകലനം ആധുനിക നഗര സാമൂഹ്യശാസ്ത്രത്തിന്റെ മുൻഗാമിയാണ്.',
      en: 'Original Contribution: His causal connection between demographic scale, division of labor, and urban prosperity is widely recognized as a pioneering contribution to urban sociology and demography.',
      ar: 'إسهام أصيل: يُعد ربطه بين النمو السكاني وتقسيم العمل وتطور المدن من أبرز إسهاماته العلمية المبتكرة.',
    },
    references: [
      {
        citation: 'Ibn Khaldun, The Muqaddimah, Vol. 2, Book IV (Internet Archive, trans. Rosenthal).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://archive.org/details/muqaddimahintrod0001ibnk',
      },
    ],
  },
  {
    id: 'sci-crafts-tech-agri',
    contributionType: 'original',
    title: {
      ml: 'കൃഷി, കരകൗശല വിദ്യകൾ, സംഗീതം, സാങ്കേതികവിദ്യ (Agriculture, Crafts & Music)',
      en: 'Agriculture, Crafts, Technology & Music',
      ar: 'الفلاحة والصنائع والموسيقى',
    },
    arabicTitle: 'في الصنائع والمعاش وأصنافها',
    summary: {
      ml: 'കൃഷി, നെയ്ത്ത്, നിർമ്മാണം, തടിപ്പണി, പേപ്പർ നിർമ്മാണം, പുസ്തക നിർമ്മാണം, വൈദ്യശാസ്ത്രം, സംഗീതം (സ്വരങ്ങളുടെ ഗണിത അനുപാതം) എന്നിവ നഗര നാഗരികതയുടെ വളർച്ചയോടെ എങ്ങനെ വികസിക്കുന്നുവെന്ന് അധ്യായം 5-ലും 6-ലും അദ്ദേഹം വിവരിച്ചു.',
      en: 'In Books V and VI, he cataloged medieval crafts—agriculture, weaving, carpentry, architecture, papermaking, medicine, and music—showing that complex crafts and arts flourish only in advanced sedentary cities.',
      ar: 'استعرض في الفصلين الخامس والسادس الصنائع الأساسية والكمالية كالفلاحة والبناء والوراقة والطب والموسيقى، مبيناً أنها تزدهر برسوخ الحضارة.',
    },
    distinctionNote: {
      ml: 'വിമർശനാത്മക വേർതിരിവ്: വൈദ്യശാസ്ത്രം, ഗണിതം, ജ്യോതിശാസ്ത്രം, സംഗീതം എന്നിവയിലെ സാങ്കേതിക വിവരങ്ങൾ അദ്ദേഹം മുൻഗാമികളിൽ നിന്ന് സംഗ്രഹിച്ചതാണെങ്കിലും, ഈ കലകൾ നാഗരികതയുടെ വളർച്ചയുമായി എങ്ങനെ ബന്ധപ്പെട്ടിരിക്കുന്നു എന്ന സാമൂഹിക വിശകലനം അദ്ദേഹത്തിന്റെ മൗലിക സംഭാവനയാണ്.',
      en: 'Original vs. Surveyed: While the technical descriptions of medicine, mathematics, astronomy, and music summarize classical Islamic scholarship, his sociological insight—that crafts require surplus urban demand and disappear when cities decline—is original.',
      ar: 'تمييز علمي: لخّص المعارف التقنية في الطب والرياضيات والموسيقى من المصادر السابقة، لكن ربطه لازدهار الصنائع بالطلب الحضري وتراجعها عند الخراب يمثل إضافة خلدونية أصيلة.',
    },
    references: [
      {
        citation: 'Leezenberg, Michael (2011/2020). "Ibn Khaldun", Oxford Bibliographies Online.',
        doi: '10.1093/obo/9780195390155-0038',
        sourceType: 'Encyclopedia',
        access: 'paywalled',
        url: 'https://doi.org/10.1093/obo/9780195390155-0038',
      },
    ],
  },
  {
    id: 'sci-language-literature',
    contributionType: 'original',
    title: {
      ml: 'ഭാഷാശാസ്ത്രം, സാഹിത്യം, കവിത, മനഃശാസ്ത്രം (Language, Literature & Psychology)',
      en: 'Language, Literature, Poetry & Cognitive Psychology',
      ar: 'علوم اللسان والأدب والشعر وعلم النفس الإدراكي',
    },
    arabicTitle: 'في علوم اللسان العربي وملكة البلاغة',
    summary: {
      ml: 'അധ്യായം 6-ന്റെ അവസാന ഭാഗത്ത് അറബി ഭാഷ, വ്യാകരണം, അലങ്കാരശാസ്ത്രം (ബലാഗത്ത്), കവിതാരചന എന്നിവയെക്കുറിച്ച് ആഴത്തിൽ ചർച്ച ചെയ്യുന്നു. ഭാഷ കേവലം നിയമങ്ങളല്ല, മറിച്ച് പ്രായോഗിക ശീലമാണ് (മലക) എന്ന് അദ്ദേഹം സ്ഥാപിച്ചു.',
      en: 'In the concluding chapters of Book VI, Ibn Khaldun analyzed Arabic linguistics, rhetoric, literary taste (dhawq), and poetry, arguing that language fluency is a cognitive habit (malakah) formed by exposure rather than memorizing grammar rules.',
      ar: 'خصص ختام الفصل السادس لعلوم اللسان والأدب والشعر، مؤكداً أن اللغة ملكة تطبيقية تكتسب بالممارسة والذوق لا بحفظ القواعد المجردة.',
    },
    distinctionNote: {
      ml: 'മൗലിക സംഭാവന: ഭാഷാ പഠനത്തെ മനഃശാസ്ത്രപരമായ ശീലവുമായി (മലക) ബന്ധിപ്പിച്ചതും, അധ്യാപന മനഃശാസ്ത്രത്തിലെ ചിന്താശേഷികളുടെ (തമീസി, തജ്‌രീബി, നളരി) വർഗ്ഗീകരണവും അദ്ദേഹത്തിന്റെ ശ്രദ്ധേയമായ സംഭാവനകളാണ്.',
      en: 'Original Contribution: His distinction between grammatical knowledge and linguistic habit (malakah), alongside his threefold classification of human intellect (discerning, experimental, speculative), anticipates modern cognitive and language pedagogy.',
      ar: 'إسهام أصيل: يسبق تصنيفه للعقل (التمييزي والتجريبي والنظري) ونظرية الملكة اللغوية مبادئ علم النفس التربوي الحديث.',
    },
    references: [
      {
        citation: 'Cheddadi, Abdesselam (1994). "Ibn Khaldun", Prospects (UNESCO).',
        sourceType: 'Journal Article',
        access: 'open',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000103468',
      },
    ],
  },
];
