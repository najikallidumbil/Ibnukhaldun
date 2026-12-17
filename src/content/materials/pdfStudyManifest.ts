import { LocalizedText } from '../../types/content';

export type PdfTopicCategory =
  | 'Biography'
  | 'Education and teachers'
  | 'Travels'
  | 'Books and literary works'
  | 'Sociology'
  | 'Economics'
  | 'Historiography'
  | 'Political theories'
  | 'Educational philosophy'
  | 'Philosophical ideas'
  | 'Contemporary relevance';

export type TopicPageTag =
  | 'biography'
  | 'education'
  | 'map'
  | 'timeline'
  | 'library'
  | 'sociology'
  | 'economics'
  | 'historiography'
  | 'political-science'
  | 'educational-philosophy'
  | 'philosophy-religion'
  | 'relevance';

export interface PdfStudyItem {
  id: string;
  partNumber: string;
  title: LocalizedText;
  description: LocalizedText;
  primaryCategory: PdfTopicCategory;
  categories: PdfTopicCategory[];
  relatedPages: TopicPageTag[];
  pages: number;
  fileSize: string;
  fileUrl: string;
  downloadFilename: string;
}

/**
 * Centralized PDF Study Materials Manifest.
 * All 7 original, unmodified PDF files stored under `public/study-pdfs/`.
 * To add more PDFs later, place the file in `public/study-pdfs/` and append an entry here.
 */
export const pdfStudyManifest: PdfStudyItem[] = [
  {
    id: 'study-pdf-01',
    partNumber: '01 / 07',
    title: {
      ml: '01 – ഇബ്നു ഖൽദൂൻ: ജീവിതവും പ്രധാന ആശയങ്ങളും',
      en: '01 – Ibn Khaldun: Life and Core Ideas',
      ar: '٠١ – ابن خلدون: حياته وأفكاره الرئيسية',
    },
    description: {
      ml: 'ജീവിതരേഖ, രാഷ്ട്രീയ ജീവിതവും യാത്രകളും, പ്രധാന കൃതികൾ, ഇൽമുൽ ഉംറാൻ, അസബിയ്യത്ത്, ഭരണകൂടത്തിന്റെ അഞ്ച് ഘട്ടങ്ങൾ, ചരിത്രവിജ്ഞാനീയം, സാമ്പത്തിക ചിന്തകൾ എന്നിവയുടെ സമഗ്ര പഠനം.',
      en: 'Comprehensive overview covering Ibn Khaldun’s life, political travels, major works, Ilm al-Umran, Asabiyyah, five stages of the state, historiography, and economics.',
      ar: 'دراسة شاملة تتناول سيرة ابن خلدون ورحلاته ومؤلفاته وعلم العمران والعصبية وأطوار الدولة والاقتصاد.',
    },
    primaryCategory: 'Biography',
    categories: [
      'Biography',
      'Travels',
      'Books and literary works',
      'Sociology',
      'Economics',
      'Historiography',
      'Political theories',
    ],
    relatedPages: [
      'biography',
      'map',
      'timeline',
      'library',
      'sociology',
      'economics',
      'historiography',
      'political-science',
    ],
    pages: 20,
    fileSize: '192 KB',
    fileUrl: './study-pdfs/01-life-and-key-ideas.pdf',
    downloadFilename: '01 - ജീവിതവും പ്രധാന ആശയങ്ങളും.pdf',
  },
  {
    id: 'study-pdf-02',
    partNumber: '02 / 07',
    title: {
      ml: '02 – ഇബ്നു ഖൽദൂൻ: വിദ്യാഭ്യാസ സിദ്ധാന്തങ്ങൾ',
      en: '02 – Ibn Khaldun: Educational Theories',
      ar: '٠٢ – ابن خلدون: النظريات التربوية',
    },
    description: {
      ml: 'മലകത്ത് (പ്രാവീണ്യം), ക്രമാനുഗത പഠനം (തദ്രീജ്), മൂന്ന് ഘട്ടങ്ങളിലെ അധ്യാപനം, വിദ്യാർഥികളുടെ വ്യക്തിഗത വ്യത്യാസങ്ങൾ, അമിത ശിക്ഷയോടുള്ള വിമർശനം, ഭാഷാപഠനരീതി എന്നിവ.',
      en: 'Detailed study of Malakah (mastery), gradual learning (Tadrij), three-stage pedagogy, individual differences, critique of harsh punishment, and language acquisition.',
      ar: 'دراسة مفصلة حول الملكة العلمية، والتدرج في التعليم، والفروق الفردية، ونقد القسوة على المتعلمين.',
    },
    primaryCategory: 'Educational philosophy',
    categories: ['Educational philosophy', 'Education and teachers'],
    relatedPages: ['educational-philosophy', 'education'],
    pages: 20,
    fileSize: '189 KB',
    fileUrl: './study-pdfs/02-educational-theories.pdf',
    downloadFilename: '02 - വിദ്യാഭ്യാസ സിദ്ധാന്തങ്ങൾ.pdf',
  },
  {
    id: 'study-pdf-03',
    partNumber: '03 / 07',
    title: {
      ml: '03 – ഇബ്നു ഖൽദൂൻ: വിജ്ഞാനത്തിന്റെ വർഗീകരണം',
      en: '03 – Ibn Khaldun: Classification of Knowledge',
      ar: '٠٣ – ابن خلدون: تصنيف العلوم والمعارف',
    },
    description: {
      ml: 'യുക്തിപരമായ വിജ്ഞാനങ്ങൾ (അഖ്‌ലിയ്യ), പ്രമാണാധിഷ്ഠിത വിജ്ഞാനങ്ങൾ (നഖ്‌ലിയ്യ), ലക്ഷ്യവും ഉപാധിയും, പ്രാദേശിക പഠനരീതികൾ, പാഠ്യപദ്ധതി രൂപകൽപ്പന എന്നിവയുടെ വിശകലനം.',
      en: 'Analysis of rational sciences (al-ulum al-aqliyyah), transmitted sciences (al-ulum al-naqliyyah), primary vs. instrumental sciences, and regional curricula.',
      ar: 'تحليل تصنيف العلوم العقلية والنقلية، والعلوم المقصودة والآلية، ومناهج التعليم الإقليمية.',
    },
    primaryCategory: 'Philosophical ideas',
    categories: ['Philosophical ideas', 'Education and teachers', 'Educational philosophy'],
    relatedPages: ['philosophy-religion', 'education', 'educational-philosophy'],
    pages: 8,
    fileSize: '96 KB',
    fileUrl: './study-pdfs/03-classification-of-knowledge.pdf',
    downloadFilename: '03 - വിജ്ഞാനത്തിന്റെ വർഗീകരണം.pdf',
  },
  {
    id: 'study-pdf-04',
    partNumber: '04 / 07',
    title: {
      ml: '04 – ഇബ്നു ഖൽദൂൻ: ആധുനിക സിദ്ധാന്തങ്ങളുമായുള്ള താരതമ്യം',
      en: '04 – Ibn Khaldun: Comparison with Modern Theories',
      ar: '٠٤ – ابن خلدون: المقارنة مع النظريات الحديثة',
    },
    description: {
      ml: 'ജോൺ ഡ്യൂയി, ജീൻ പിയാഷെ, ജെറോം ബ്രൂണർ, വൈഗോട്സ്കി, മോണ്ടിസോറി, ആദം സ്മിത്ത്, കോംതെ, മാർക്സ്, വെബർ എന്നിവരുമായുള്ള ആശയപരമായ താരതമ്യം (ആശയസാമ്യം ≠ നേരിട്ടുള്ള സ്വാധീനം).',
      en: 'Comparative study with Dewey, Piaget, Bruner, Vygotsky, Montessori, Machiavelli, Adam Smith, Comte, Marx, and Weber—distinguishing parallels from direct influence.',
      ar: 'مقارنة أكاديمية مسؤولة مع ديوي وبياجيه وبرونر وفيغوتسكي ومونتيسوري وسميث وكونت وماركس وفيبر.',
    },
    primaryCategory: 'Contemporary relevance',
    categories: ['Contemporary relevance', 'Educational philosophy', 'Sociology', 'Economics'],
    relatedPages: ['relevance', 'educational-philosophy', 'sociology', 'economics'],
    pages: 7,
    fileSize: '91 KB',
    fileUrl: './study-pdfs/04-comparison-modern-theories.pdf',
    downloadFilename: '04 - ആധുനിക സിദ്ധാന്തങ്ങളുമായുള്ള താരതമ്യം.pdf',
  },
  {
    id: 'study-pdf-05',
    partNumber: '05 / 07',
    title: {
      ml: '05 – ഇബ്നു ഖൽദൂൻ: സമകാലിക പ്രസക്തി',
      en: '05 – Ibn Khaldun: Contemporary Relevance',
      ar: '٠٥ – ابن خلدون: الأهمية المعاصرة',
    },
    description: {
      ml: 'AI കാലത്തെ മലകത്ത്, തൊഴിലില്ലായ്മയും skill gap-ഉം, മദ്റസ-ദർസ് സംയോജിത വിദ്യാഭ്യാസം, മാധ്യമ സാക്ഷരത, സാമൂഹിക ഐക്യം, മാനേജ്മെന്റ്, നഗരവത്കരണം എന്നിവ.',
      en: 'Applies Ibn Khaldun’s concepts to AI-era learning, skill gaps, integrated education, media literacy, social polarization, governance, HR management, and urbanization.',
      ar: 'تطبيقات معاصرة لفكر ابن خلدون في عصر الذكاء الاصطناعي، وسوق العمل، والإعلام، والحوكمة، والتحضر.',
    },
    primaryCategory: 'Contemporary relevance',
    categories: ['Contemporary relevance', 'Educational philosophy', 'Sociology', 'Political theories'],
    relatedPages: ['relevance', 'educational-philosophy', 'sociology', 'political-science'],
    pages: 13,
    fileSize: '135 KB',
    fileUrl: './study-pdfs/05-contemporary-relevance.pdf',
    downloadFilename: '05 - സമകാലിക പ്രസക്തി.pdf',
  },
  {
    id: 'study-pdf-06',
    partNumber: '06 / 07',
    title: {
      ml: '06 – ഇബ്നു ഖൽദൂൻ: വിമർശനവും പരിമിതികളും',
      en: '06 – Ibn Khaldun: Critique and Limitations',
      ar: '٠٦ – ابن خلدون: النقد والحدود التاريخية',
    },
    description: {
      ml: '14-ാം നൂറ്റാണ്ടിലെ ചരിത്രപശ്ചാത്തലം, അസബിയ്യത്തിന്റെയും 120 വർഷ ചക്രത്തിന്റെയും പരിമിതികൾ, സാമ്പത്തിക-പ്രകൃതിപരമായ പരിമിതികൾ, അക്കാദമിക വിലയിരുത്തൽ രീതി.',
      en: 'Critical academic evaluation of historical context, limits of the 120-year dynastic cycle, outdated climatic generalizations, and modern scholarly assessment.',
      ar: 'تقييم أكاديمي نقدي للسياق التاريخي وحدود نظرية العصبية ودورة الـ١٢٠ عاماً وبعض التعميمات المناخية.',
    },
    primaryCategory: 'Historiography',
    categories: ['Historiography', 'Political theories', 'Contemporary relevance'],
    relatedPages: ['historiography', 'political-science', 'relevance'],
    pages: 7,
    fileSize: '87 KB',
    fileUrl: './study-pdfs/06-critique-and-limitations.pdf',
    downloadFilename: '06 - വിമർശനവും പരിമിതികളും.pdf',
  },
  {
    id: 'study-pdf-07',
    partNumber: '07 / 07',
    title: {
      ml: '07 – ഇബ്നു ഖൽദൂൻ: ഗ്രന്ഥാവലംബങ്ങളും ഉപസംഹാരവും',
      en: '07 – Ibn Khaldun: Bibliography and Conclusion',
      ar: '٠٧ – ابن خلدون: المصادر والخاتمة',
    },
    description: {
      ml: 'മുഖദ്ദിമയിലെ അധ്യായ സൂചിക, പ്രാഥമിക ഗ്രന്ഥങ്ങൾ (അറബി, റോസെന്താൽ, ദാവൂദ്, അത്തഅ്രീഫ്), മൂന്ന് അടിസ്ഥാന ആശയങ്ങൾ, ചർച്ചയ്ക്കുള്ള ചോദ്യങ്ങൾ, ഗ്രന്ഥാവലംബങ്ങൾ.',
      en: 'Structured reading guide to Al-Muqaddimah, primary editions, core concepts summary, seminar discussion questions, and further academic reading.',
      ar: 'دليل القراءة لمقدمة ابن خلدون، والمصادر الأولية، وخلاصة المفاهيم الأساسية، وأسئلة النقاش والمراجع.',
    },
    primaryCategory: 'Books and literary works',
    categories: ['Books and literary works', 'Contemporary relevance'],
    relatedPages: ['library', 'relevance'],
    pages: 11,
    fileSize: '123 KB',
    fileUrl: './study-pdfs/07-bibliography-and-conclusion.pdf',
    downloadFilename: '07 - ഗ്രന്ഥാവലംബങ്ങളും ഉപസംഹാരവും.pdf',
  },
];

export const pdfCategories: PdfTopicCategory[] = [
  'Biography',
  'Education and teachers',
  'Travels',
  'Books and literary works',
  'Sociology',
  'Economics',
  'Historiography',
  'Political theories',
  'Educational philosophy',
  'Philosophical ideas',
  'Contemporary relevance',
];
