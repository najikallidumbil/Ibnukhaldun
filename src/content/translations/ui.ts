import { LocalizedText } from '../../types/content';

export const ui = {
  siteName: {
    ml: 'ഇബ്നു ഖൽദൂൻ – ഡിജിറ്റൽ എൻസൈക്ലോപീഡിയ',
    en: 'Ibn Khaldun – Digital Encyclopedia',
    ar: 'ابن خلدون – الموسوعة الرقمية',
  },
  shortName: {
    ml: 'ഇബ്നു ഖൽദൂൻ',
    en: 'Ibn Khaldun',
    ar: 'ابن خلدون',
  },
  nav: {
    home: { ml: 'ഹോം', en: 'Home', ar: 'الرئيسية' },
    biography: { ml: 'ജീവചരിത്രം', en: 'Biography', ar: 'السيرة الذاتية' },
    education: { ml: 'വിദ്യാഭ്യാസം', en: 'Education', ar: 'التعليم والشيوخ' },
    map: { ml: 'യാത്രാ ഭൂപടം', en: 'Travel Map', ar: 'خريطة الرحلات' },
    timeline: { ml: 'കാലരേഖ', en: 'Timeline', ar: 'الخط الزمني' },
    library: { ml: 'ഡിജിറ്റൽ ലൈബ്രറി', en: 'Digital Library', ar: 'المكتبة الرقمية' },
    muqaddimah: { ml: 'അൽ-മുഖദ്ദിമ (6 അധ്യായങ്ങൾ)', en: 'Al-Muqaddimah Study', ar: 'دراسة المقدمة' },
    quotations: { ml: 'ഉദ്ധരണികൾ', en: 'Quotations', ar: 'المختارات' },
    theories: { ml: 'ചിന്തകളും സിദ്ധാന്തങ്ങളും', en: 'Theories', ar: 'النظريات' },
    videos: { ml: 'വീഡിയോ ലൈബ്രറി', en: 'Videos', ar: 'مكتبة الفيديو' },
    documentary: { ml: 'ഡോക്യുമെന്ററി', en: 'Documentary', ar: 'الوثائقي' },
    research: { ml: 'ഗവേഷണ പ്രബന്ധങ്ങൾ', en: 'Research', ar: 'الأبحاث' },
    materials: { ml: 'പഠനസാമഗ്രികൾ', en: 'PDF Study Materials', ar: 'المواد الدراسية' },
    relevance: { ml: 'സമകാലിക പ്രസക്തി', en: 'Relevance', ar: 'الأهمية المعاصرة' },
    learn: { ml: 'പഠന വേദി', en: 'Interactive Learn', ar: 'التعلم التفاعلي' },
    gallery: { ml: 'ഗാലറി', en: 'Gallery', ar: 'المعرض' },
    qr: { ml: 'QR & ഷെയർ', en: 'QR & Share', ar: 'الباركود والمشاركة' },
    search: { ml: 'തിരയുക', en: 'Search', ar: 'بحث' },
    more: { ml: 'കൂടുതൽ', en: 'Explore More', ar: 'المزيد' },
  },
  hero: {
    badge: {
      ml: '1332 – 1406 • ചരിത്രകാരൻ • സാമൂഹ്യശാസ്ത്രത്തിന്റെ പിതാവ് • സാമ്പത്തിക ശാസ്ത്രജ്ഞൻ',
      en: '1332 – 1406 • Historian • Pioneer of Sociology • Economic Thinker',
      ar: '١٣٣٢ – ١٤٠٦ م • مؤرخ • مؤسس علم الاجتماع • رائد الفكر الاقتصادي',
    },
    intro: {
      ml: 'പതിനാലാം നൂറ്റാണ്ടിലെ പ്രശസ്ത അറബ് ചരിത്രകാരനും സാമൂഹ്യശാസ്ത്രത്തിന്റെയും ചരിത്രവിജ്ഞാനീയത്തിന്റെയും സാമ്പത്തിക ശാസ്ത്രത്തിന്റെയും മുൻഗാമിയുമായിരുന്ന അബ്ദുറഹ്മാൻ ഇബ്നു ഖൽദൂനിന്റെ ജീവിതം, കൃതികൾ, അൽ-മുഖദ്ദിമ, ബൗദ്ധിക സംഭാവനകൾ എന്നിവയ്ക്കായി സമർപ്പിച്ച സമഗ്ര ഡിജിറ്റൽ വിജ്ഞാനകോശം.',
      en: 'A comprehensive multilingual digital encyclopedia dedicated to Abd al-Rahman Ibn Khaldun (1332–1406) — exploring his extraordinary life, Al-Muqaddimah, and pioneering contributions to sociology, economics, historiography, political science, and education.',
      ar: 'موسوعة رقمية شاملة مخصصة لعبد الرحمن بن خلدون (١٣٣٢–١٤٠٦م)، تستعرض سيرته الحافلة، ومقدمته الخالدة، وإسهاماته الرائدة في علم الاجتماع، والاقتصاد، والتاريخ، والسياسة، والتربية.',
    },
    portraitCaption: {
      ml: 'കലാപരമായ പുനർനിർമ്മാണം (ചരിത്രപരമായ പ്രചോദനത്തോടെയുള്ള ചിത്രീകരണം — യഥാർത്ഥ ഫോട്ടോഗ്രാഫ് അല്ല)',
      en: 'Artistic reconstruction (historically inspired illustration — not an authentic historical photograph)',
      ar: 'إعادة تصور فنية (لوحة مستوحاة تاريخياً وليست صورة فوتوغرافية تاريخية)',
    },
    exploreBtn: {
      ml: 'വിജ്ഞാനകോശം പര്യവേക്ഷണം ചെയ്യുക',
      en: 'Explore Encyclopedia',
      ar: 'استكشف الموسوعة',
    },
    watchDocBtn: {
      ml: 'ഡോക്യുമെന്ററി കാണുക',
      en: 'Watch Documentary',
      ar: 'شاهد الوثائقي',
    },
    libraryBtn: {
      ml: 'ഡിജിറ്റൽ ലൈബ്രറി',
      en: 'Explore Digital Library',
      ar: 'المكتبة الرقمية',
    },
    searchPlaceholder: {
      ml: 'ലേഖനങ്ങൾ, പുസ്തകങ്ങൾ, സിദ്ധാന്തങ്ങൾ, വീഡിയോകൾ തിരയുക...',
      en: 'Search articles, books, theories, videos, glossary...',
      ar: 'ابحث في المقالات والكتب والنظريات والفيديوهات...',
    },
  },
  sections: {
    quickNav: {
      ml: 'വേഗത്തിലുള്ള നാവിഗേഷൻ',
      en: 'Quick Navigation',
      ar: 'تصفح سريع',
    },
    featuredBooks: {
      ml: 'പ്രധാന കൃതികൾ',
      en: 'Featured Works',
      ar: 'أبرز المؤلفات',
    },
    featuredVideos: {
      ml: 'പ്രമുഖ വീഡിയോകൾ',
      en: 'Featured Lectures & Videos',
      ar: 'محاضرات وفيديوهات مختارة',
    },
    timelinePreview: {
      ml: 'ജീവിത കാലരേഖ (1332–1406)',
      en: 'Life Timeline Preview (1332–1406)',
      ar: 'مقتطفات من الخط الزمني (١٣٣٢–١٤٠٦)',
    },
    intellectualContributions: {
      ml: 'പ്രധാന ബൗദ്ധിക സംഭാവനകൾ',
      en: 'Major Intellectual Contributions',
      ar: 'الإسهامات الفكرية الكبرى',
    },
    viewAll: {
      ml: 'എല്ലാം കാണുക',
      en: 'View All',
      ar: 'عرض الكل',
    },
    readMore: {
      ml: 'കൂടുതൽ വായിക്കുക',
      en: 'Read More',
      ar: 'اقرأ المزيد',
    },
    references: {
      ml: 'അവലംബങ്ങൾ',
      en: 'Academic References',
      ar: 'المراجع الأكاديمية',
    },
    bookmark: {
      ml: 'ബുക്ക്മാർക്ക്',
      en: 'Bookmark',
      ar: 'حفظ',
    },
    bookmarked: {
      ml: 'സേവ് ചെയ്തു',
      en: 'Saved',
      ar: 'محفوظ',
    },
    markRead: {
      ml: 'വായിച്ചതായി അടയാളപ്പെടുത്തുക',
      en: 'Mark as Read',
      ar: 'تحديد كمقروء',
    },
    completed: {
      ml: 'പൂർത്തിയായി',
      en: 'Completed',
      ar: 'مكتمل',
    },
  },
  footer: {
    tagline: {
      ml: 'വിദ്യാഭ്യാസ പ്രദർശനങ്ങൾ, സെമിനാറുകൾ, ഗവേഷകർ, വിദ്യാർത്ഥികൾ എന്നിവർക്കായി സമർപ്പിച്ച ബഹുഭാഷാ ഡിജിറ്റൽ വിജ്ഞാനകോശം.',
      en: 'A multilingual digital encyclopedia built for academic exhibitions, seminars, students, and researchers.',
      ar: 'موسوعة رقمية متعددة اللغات مخصصة للمعارض التعليمية والندوات والباحثين والطلاب.',
    },
    disclaimer: {
      ml: 'എല്ലാ ചരിത്ര വസ്തുതകളും പ്രാമാണിക സ്രോതസ്സുകളെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്. കലാപരമായ ചിത്രീകരണങ്ങൾ വ്യക്തമായി അടയാളപ്പെടുത്തിയിട്ടുണ്ട്.',
      en: 'All historical content is grounded in primary sources and peer-reviewed scholarship. Artistic reconstructions are clearly labelled.',
      ar: 'جميع المعلومات التاريخية مستندة إلى المصادر الأولية والدراسات الموثقة، وتم تمييز اللوحات الفنية التوضيحية بوضوح.',
    },
    openSource: {
      ml: 'സൗജന്യ ഓപ്പൺ-അക്സസ് വിദ്യാഭ്യാസ സംരംഭം',
      en: 'Open-Access Educational Initiative',
      ar: 'مبادرة تعليمية مفتوحة الوصول',
    },
  },
};
