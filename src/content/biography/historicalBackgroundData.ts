import { LocalizedText, ReferenceItem } from '../../types/content';

export interface HistoricalBackgroundItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  content: LocalizedText[];
  references: ReferenceItem[];
}

export const historicalBackgroundData: HistoricalBackgroundItem[] = [
  {
    id: 'maghrib-dynasties',
    title: {
      ml: '14-ാം നൂറ്റാണ്ടിലെ ഉത്തര ആഫ്രിക്കൻ രാജവംശങ്ങൾ (ഹഫ്‌സിദ്, മെറിനിദ്, സയ്യാനിദ്)',
      en: '14th-Century North African Dynasties (Hafsid, Marinid & Zayyanid)',
      ar: 'الدول المغاربية في القرن الرابع عشر (الحفصية والمرينية والزيانية)',
    },
    subtitle: {
      ml: 'അൽ-മുഖദ്ദിമയുടെ രാഷ്ട്രീയ പശ്ചാത്തലം',
      en: 'Political Fragmentation After the Almohad Collapse',
      ar: 'التفكك السياسي بعد سقوط الدولة الموحدية',
    },
    content: [
      {
        ml: 'അൽ-മുവഹ്ഹിദൂൻ (Almohad) സാമ്രാജ്യത്തിന്റെ പതനത്തിന് ശേഷം ഉത്തര ആഫ്രിക്ക മൂന്ന് പ്രമുഖ രാജവംശങ്ങളായി വിഭജിക്കപ്പെട്ടു: ടുണീസിലെ ഹഫ്‌സിദുകൾ (Hafsids), മൊറോക്കോയിലെ മെറിനിദുകൾ (Marinids), പടിഞ്ഞാറൻ അൾജീരിയയിലെ ത്ലെംസെൻ കേന്ദ്രീകരിച്ചുള്ള സയ്യാനിദുകൾ (Zayyanids).',
        en: 'Following the fragmentation of the Almohad Caliphate in the 13th century, North Africa was divided among three rival Berber-founded dynasties: the Hafsids in Ifriqiya (Tunis), the Marinids in Morocco (Fez), and the Zayyanids in the central Maghrib (Tlemcen).',
        ar: 'بعد تفكك الخلافة الموحدية، انقسم المغرب الإسلامي إلى ثلاث دول متنافسة: الحفصية في تونس، والمرينية في فاس، والزيانية في تلمسان.',
      },
      {
        ml: 'ഈ മൂന്ന് രാജവംശങ്ങളും തമ്മിലുള്ള നിരന്തരമായ യുദ്ധങ്ങളും, അധികാരം നിലനിർത്താൻ ബനൂ ഹിലാൽ, ബനൂ സുലൈം തുടങ്ങിയ അറബ് ഗോത്രങ്ങളുടെ പിന്തുണ തേടിയതും ഇബ്നു ഖൽദൂൻ നേരിട്ട് കണ്ടു. ഈ അനുഭവത്തിൽ നിന്നാണ് "അസ്വബിയ്യ" (ഗോത്ര-സാമൂഹിക ഐക്യം), "രാജവംശങ്ങളുടെ അഞ്ച് ഘട്ടങ്ങൾ" എന്നീ സിദ്ധാന്തങ്ങൾ അദ്ദേഹം രൂപപ്പെടുത്തിയത്.',
        en: 'Ibn Khaldun served all three courts and witnessed their constant dynastic wars, palace coups, and reliance on Arab nomadic confederations (Banu Hilal and Banu Sulaym). This turbulent arena provided the empirical laboratory for his theories of Asabiyyah and cyclical state decay.',
        ar: 'خدم ابن خلدون في بلاطات هذه الدول وعايش حروبها وتحالفاتها مع القبائل العربية (بني هلال وبني سليم)، مما شكّل المختبر العملي لنظرياته في العصبية والدولة.',
      },
    ],
    references: [
      {
        citation: 'Stanford Encyclopedia of Philosophy — "Medieval Political Philosophy", Section 15: Ibn Khaldun.',
        sourceType: 'Encyclopedia',
        access: 'open',
        url: 'https://plato.stanford.edu/entries/medieval-political/',
      },
      {
        citation: 'Fromherz, Allen J. (2010). Ibn Khaldun: Life and Times. Edinburgh University Press.',
        publisher: 'Edinburgh University Press / Oxford Academic',
        year: '2010',
        sourceType: 'Academic Book',
        access: 'paywalled',
        url: 'https://academic.oup.com/edinburgh-scholarship-online/book/22768',
      },
    ],
  },
  {
    id: 'nasrid-mamluk',
    title: {
      ml: 'അൻഡലൂസിയയിലെ നസ്‌രിദുകളും ഈജിപ്തിലെ മംലൂക്ക് സുൽത്താനേറ്റും',
      en: 'Nasrid Granada & Mamluk Egypt: Contrasting Worlds',
      ar: 'غرناطة النصرية ومصر المملوكية',
    },
    subtitle: {
      ml: 'പടിഞ്ഞാറൻ അതിർത്തിയും കിഴക്കൻ മഹാനഗരവും',
      en: 'From Iberian Frontier Diplomacy to the Mamluk Metropolis',
      ar: 'من ثغور الأندلس إلى حاضرة القاهرة المملوكية',
    },
    content: [
      {
        ml: 'സ്പെയിനിലെ ക്രിസ്ത്യൻ രാജ്യങ്ങളുടെ (Castile, Aragon) സമ്മർദ്ദത്തിനിടയിലും കലയിലും വാസ്തുവിദ്യയിലും ഉന്നതി പ്രാപിച്ച ഗ്രാനഡയിലെ നസ്‌രിദ് രാജവംശവും, മംഗോൾ-കുരിശുയുദ്ധ ആക്രമണങ്ങളെ ചെറുത്ത ഈജിപ്തിലെ സ്ഥിരതയുള്ള മംലൂക്ക് സുൽത്താനേറ്റും ഇബ്നു ഖൽദൂന് രണ്ട് വ്യത്യസ്ത ഭരണമാതൃകകൾ കാഴ്ചവെച്ചു.',
        en: 'In Granada (1362–1365), Ibn Khaldun observed the precarious Nasrid emirate navigating diplomacy with Castile, while in Cairo (1382–1406) he experienced the wealthy, urban Mamluk Sultanate—where non-tribal military elites ruled a vast sedentary civilization.',
        ar: 'في غرناطة (١٣٦٢–١٣٦٥م) عايش ابن خلدون الدبلوماسية الدقيقة أمام مملكة قشتالة، بينما شاهد في القاهرة المملوكية (١٣٨٢–١٤٠٦م) نموذجاً مختلفاً لحكم النخبة العسكرية المستقرة في حاضرة عمرانية كبرى.',
      },
      {
        ml: '1348–1349-ലെ "കറുത്ത മരണം" (Black Death) മെഡിറ്ററേനിയൻ മേഖലയിലെ ജനസംഖ്യയുടെ മൂന്നിലൊന്ന് കവർന്നെടുത്തു. ജനസംഖ്യാ കുറവ് എങ്ങനെ നഗരങ്ങളെയും തൊഴിലിനെയും സമ്പദ്‌വ്യവസ്ഥയെയും തകർക്കുന്നു എന്ന് അൽ-മുഖദ്ദിമയിൽ അദ്ദേഹം ആഴത്തിൽ വിശകലനം ചെയ്യുന്നുണ്ട്.',
        en: 'The Black Death (1348–1349) devastated both Tunis and Cairo, killing his parents and teachers and shrinking urban populations. Ibn Khaldun directly connected demographic collapse to economic contraction and the decline of crafts and sciences.',
        ar: 'أدى الطاعون الأسود (١٣٤٨–١٣٤٩م) إلى تراجع حاد في السكان، وقد ربط ابن خلدون في المقدمة بين نقص العمران البشري وتدهور الصنائع والعلوم والأسواق.',
      },
    ],
    references: [
      {
        citation: 'Lawrence, Bruce B. (2005). "Introduction", The Muqaddimah: An Introduction to History, Princeton University Press.',
        publisher: 'Princeton University Press',
        year: '2005',
        sourceType: 'Academic Book',
        access: 'open',
        pdfUrl: 'https://assets.press.princeton.edu/chapters/i4744.pdf',
      },
      {
        citation: 'Encyclopaedia Britannica — "Ibn Khaldun".',
        sourceType: 'Encyclopedia',
        access: 'open',
        url: 'https://www.britannica.com/biography/Ibn-Khaldun',
      },
    ],
  },
];
