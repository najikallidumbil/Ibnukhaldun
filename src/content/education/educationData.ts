import { EducationTopic } from '../../types/content';

export const educationTopics: EducationTopic[] = [
  {
    id: 'quran-hadith-fiqh',
    category: 'religious',
    title: {
      ml: 'ഖുർആൻ, ഹദീസ്, മാലികി കർമ്മശാസ്ത്രം (ഫിഖ്ഹ്)',
      en: 'Quranic Studies, Hadith & Maliki Jurisprudence',
      ar: 'القرآن الكريم والحديث النبوي والفقه المالكي',
    },
    subtitle: {
      ml: 'മഗ്‌രിബിലെ മതവിദ്യാഭ്യാസത്തിന്റെ അടിത്തറ',
      en: 'Foundations of Classical Islamic Scholarship in Tunis',
      ar: 'أسس العلوم الشرعية في حاضرة تونس',
    },
    description: [
      {
        ml: 'ഏഴ് ഖിറാഅത്തുകൾ (പാരായണ രീതികൾ) സഹിതം ഇബ്നു ഖൽദൂൻ വിശുദ്ധ ഖുർആൻ മനഃപാഠമാക്കി. ടുണീസിലെ അബ്ദുല്ലാഹ് മുഹമ്മദ് ഇബ്നു സഅദ് ഇബ്നു ബുറാൽ അൽ-അൻസാരിയുടെ കീഴിലായിരുന്നു ഖുർആൻ പഠനം.',
        en: 'Ibn Khaldun memorized the Quran early in life and mastered the seven canonical recitations (al-qira’at al-sab’) under Abdallah Muhammad ibn Sa’d ibn Burral al-Ansari, alongside Shatibiyyah poetry on Quranic orthography and recitation.',
        ar: 'حفظ ابن خلدون القرآن الكريم بالقراءات السبع على يد الشيخ عبد الله محمد بن سعد بن برال الأنصاري، ودرس متن الشاطبية في القراءات.',
      },
      {
        ml: 'ഹദീസ് ശാസ്ത്രത്തിൽ ഇമാം മാലിക്കിന്റെ "അൽ-മുവത്വ", സ്വഹീഹ് മുസ്‌ലിം, അബൂദാവൂദ്, തിർമിദി എന്നിവയുടെ ഭാഗങ്ങൾ അദ്ദേഹം പഠിച്ചു. മാലികി കർമ്മശാസ്ത്രത്തിൽ (ഉസ്വൂലുൽ ഫിഖ്ഹും ഫുറൂഉം) പ്രാവീണ്യം നേടിയതാണ് പിൽക്കാലത്ത് ഈജിപ്തിൽ മാലികി മുഖ്യ ന്യായാധിപനാകാൻ അദ്ദേഹത്തെ പ്രാപ്തനാക്കിയത്.',
        en: 'In Hadith, he studied Imam Malik’s Al-Muwatta, Sahih Muslim, and major sunan collections under Shams al-Din al-Wadiyashi. His deep mastery of Maliki jurisprudence (fiqh) and legal theory (usul al-fiqh) laid the groundwork for his later career as Chief Maliki Judge in Cairo.',
        ar: 'في الحديث النبوي، درس الموطأ وصحيح مسلم على شمس الدين الوادياشي. كما تبحر في الفقه المالكي وأصوله، وهو ما أهّله لاحقاً لتولي منصب قاضي قضاة المالكية في مصر.',
      },
    ],
    keyFigures: {
      ml: 'അൽ-അൻസാരി, ശംസുദ്ദീൻ അൽ-വാദിയാശി, മുഹമ്മദ് ഇബ്നു അബ്ദുസ്സലാം',
      en: 'Al-Ansari, Shams al-Din al-Wadiyashi, Muhammad ibn Abd al-Salam',
      ar: 'ابن برال الأنصاري، شمس الدين الوادياشي، محمد بن عبد السلام',
    },
    references: [
      { citation: 'Ibn Khaldun, Al-Ta’rif bi-Ibn Khaldun (Chapter on Early Education in Tunis).' },
    ],
  },
  {
    id: 'arabic-literature',
    category: 'religious',
    title: {
      ml: 'അറബി ഭാഷ, വ്യാകരണം, സാഹിത്യം, കവിത',
      en: 'Arabic Language, Grammar, Rhetoric & Literature',
      ar: 'اللغة العربية والنحو والبلاغة والأدب',
    },
    subtitle: {
      ml: 'അൻഡലൂസിയൻ-മഗ്‌രിബി സാഹിത്യ പാരമ്പര്യം',
      en: 'Mastery of Classical Prose, Poetry & Philology',
      ar: 'إتقان النثر والشعر وعلوم اللسان',
    },
    description: [
      {
        ml: 'പിതാവ് മുഹമ്മദ് ഇബ്നു ഖൽദൂനും പ്രമുഖ ഭാഷാശാസ്ത്രജ്ഞരായ മുഹമ്മദ് ഇബ്നു അൽ-അറബി അൽ-ഹസായിരി, മുഹമ്മദ് ഇബ്നു അൽ-ശവാഷ് അൽ-സാർസരി, അഹ്മദ് ഇബ്നു അൽ-ഖസ്സാർ എന്നിവരിൽ നിന്നുമാണ് അദ്ദേഹം അറബി വ്യാകരണവും സാഹിത്യവും അഭ്യസിച്ചത്.',
        en: 'Guided first by his father and then by master philologists such as al-Hasayiri, al-Sarsari, and Ibn al-Qassar, Ibn Khaldun studied classical Arabic grammar, morphology, and rhetoric (balaghah).',
        ar: 'تلقى علوم اللغة العربية عن والده وعن كبار اللغويين مثل ابن العربي الحصائري والصرصري وابن القصار.',
      },
      {
        ml: 'പ്രശസ്തമായ "കിതാബുൽ അഗാനി", "അൽ-ഇഖ്ദുൽ ഫരീദ്", ജാഹിലിയ്യ കവിതകൾ (മുഅല്ലഖാത്ത്) എന്നിവ അദ്ദേഹം ആഴത്തിൽ പഠിച്ചു. അൽ-മുഖദ്ദിമയുടെ ശൈലിയിലും ചരിത്ര വിമർശനങ്ങളിലും ഈ സാഹിത്യ പ്രാവീണ്യം വ്യക്തമായി കാണാം.',
        en: 'He memorized classical pre-Islamic and Abbasid poetry, studied Ibn Abd Rabbih’s Al-Iqd al-Farid and al-Isfahani’s Kitab al-Aghani, and composed accomplished prose and verse—a literary command evident throughout Al-Muqaddimah.',
        ar: 'حفظ روائع الشعر الجاهلي والعباسي ودرس «العقد الفريد» و«الأغاني»، مما صقل أسلوبه الأدبي الرفيع الذي تجلى في «المقدمة».',
      },
    ],
    references: [
      { citation: 'Enan, M. A. (1941). Ibn Khaldun: His Life and Works.' },
    ],
  },
  {
    id: 'logic-philosophy-math',
    category: 'rational',
    title: {
      ml: 'തർക്കശാസ്ത്രം, തത്ത്വചിന്ത, ഗണിതശാസ്ത്രം',
      en: 'Logic, Philosophy & Mathematics',
      ar: 'المنطق والفلسفة والرياضيات',
    },
    subtitle: {
      ml: 'യുക്തിചിന്തയും ശാസ്ത്രീയ വിശകലന രീതിയും',
      en: 'Rational Sciences (Al-Ulum al-Aqliyyah)',
      ar: 'العلوم العقلية والمنهج البرهاني',
    },
    description: [
      {
        ml: 'ഇസ്ലാമിക കർമ്മശാസ്ത്രത്തോടൊപ്പം "ഉലൂമുൽ അഖ്‌ലിയ്യ" (യുക്തിപരമായ ശാസ്ത്രങ്ങൾ) പഠിക്കാൻ ഇബ്നു ഖൽദൂന് അവസരം ലഭിച്ചത് അക്കാലത്തെ അപൂർവ്വ ഭാഗ്യമായിരുന്നു. അരിസ്റ്റോട്ടിലിയൻ തർക്കശാസ്ത്രം (മൻത്വിഖ്), ഇബ്നു സീന, ഇബ്നു റുഷ്ദ്, ഫഖ്റുദ്ദീൻ അൽ-റാസി എന്നിവരുടെ തത്ത്വചിന്തകളും കലാമും അദ്ദേഹം പഠിച്ചു.',
        en: 'Alongside religious sciences, Ibn Khaldun mastered the rational sciences (al-ulum al-aqliyyah): Aristotelian logic (mantiq), mathematics, geometry, astronomy, and Islamic philosophy and speculative theology (kalam), engaging deeply with Ibn Sina, Ibn Rushd, and Fakhr al-Din al-Razi.',
        ar: 'إلى جانب العلوم النقلية، برع ابن خلدون في العلوم العقلية كالمنطق الأرسطي والرياضيات والهندسة والفلك والفلسفة وعلم الكلام، ودرس مؤلفات ابن سينا وابن رشد وفخر الدين الرازي.',
      },
      {
        ml: 'അദ്ദേഹത്തിന്റെ ആദ്യകാല രചനയായ "ലുബാബുൽ മുഹസ്സൽ" ഫഖ്റുദ്ദീൻ അൽ-റാസിയുടെ ദൈവശാസ്ത്ര ഗ്രന്ഥത്തിന്റെ സംഗ്രഹമായിരുന്നു. തർക്കശാസ്ത്രത്തിലെ കൃത്യതയാണ് ചരിത്രത്തെ ഒരു ശാസ്ത്രമായി (ഇൽമുൽ ഉംറാൻ) രൂപപ്പെടുത്താൻ അദ്ദേഹത്തെ സഹായിച്ചത്.',
        en: 'His earliest surviving work, Lubab al-Muhassal (completed around 1351 at age 19), was a critical summary of Fakhr al-Din al-Razi’s philosophical theology. His rigorous training in logic directly shaped his demand for empirical and causal demonstration in history.',
        ar: 'ألف في شبابه كتاب «لباب المحصل في أصول الدين» مختصراً لكتاب الرازي. وقد أسهم تكوينه المنطقي الصارم في بناء منهجه البرهاني لعلم العمران البشري.',
      },
    ],
    references: [
      { citation: 'Mahdi, Muhsin (1957). Ibn Khaldun’s Philosophy of History.' },
    ],
  },
  {
    id: 'al-abili-and-teachers',
    category: 'teachers',
    title: {
      ml: 'പ്രധാന ഗുരുക്കന്മാരും ബൗദ്ധിക സ്വാധീനങ്ങളും (പ്രത്യേകിച്ച് അൽ-ആബിലി)',
      en: 'Important Teachers & Intellectual Influences (Al-Abili)',
      ar: 'الشيوخ الكبار والتأثيرات الفكرية (العلامة الآبلي)',
    },
    subtitle: {
      ml: 'ഇബ്നു ഖൽദൂന്റെ ചിന്താധാരയെ രൂപപ്പെടുത്തിയ മഹാചാര്യന്മാർ',
      en: 'The Mentors Who Shaped Ibn Khaldun’s Mind',
      ar: 'الأساتذة الذين صاغوا عقل ابن خلدون',
    },
    description: [
      {
        ml: 'ഇബ്നു ഖൽദൂന്റെ ഗുരുക്കന്മാരിൽ ഏറ്റവും പ്രധാനി മുഹമ്മദ് ഇബ്നു ഇബ്രാഹിം അൽ-ആബിലി (1282–1356) ആയിരുന്നു. തത്ത്വചിന്തയിലും ഗണിതത്തിലും തർക്കശാസ്ത്രത്തിലും അഗ്രഗണ്യനായിരുന്ന അൽ-ആബിലി, 1347-ൽ മെറിനിദ് സുൽത്താനോടൊപ്പം ടുണീസിൽ എത്തിയപ്പോൾ ഇബ്നു ഖൽദൂന്റെ ഭവനത്തിലാണ് താമസിച്ചിരുന്നത്.',
        en: 'Foremost among his teachers was Muhammad ibn Ibrahim al-Abili (1282–1356), the leading philosopher and mathematician of the Maghrib. Staying in Ibn Khaldun’s family home in Tunis after 1347, al-Abili mentored him for three years in philosophy, logic, and mathematics.',
        ar: 'يُعد محمد بن إبراهيم الآبلي (١٢٨٢–١٣٥٦م) أعظم شيوخ ابن خلدون أثراً في تكوينه العقلي؛ فقد أقام في بيت أسرته بتونس ودرّسه الفلسفة والمنطق والرياضيات لثلاث سنوات.',
      },
      {
        ml: 'ഇബ്നു റുഷ്ദ് (Averroes), അൽ-ഫാറാബി, ഇബ്നു സീന, അൽ-ഗസ്സാലി, ഫഖ്റുദ്ദീൻ അൽ-റാസി, കൂടാതെ ഗ്രാനഡയിലെ പണ്ഡിത-മന്ത്രിയായിരുന്ന ലിസാനുദ്ദീൻ ഇബ്നുൽ ഖത്തീബ് എന്നിവരുടെ ബൗദ്ധിക സ്വാധീനം ഇബ്നു ഖൽദൂനിൽ ശക്തമായിരുന്നു. എന്നാൽ പാരമ്പര്യ തത്ത്വചിന്തയെ (മെറ്റാഫിസിക്സ്) വിമർശനാത്മകമായി സമീപിച്ച് അദ്ദേഹം സ്വന്തമായ സാമൂഹ്യശാസ്ത്ര രീതിശാസ്ത്രം വികസിപ്പിച്ചു.',
        en: 'Intellectually, Ibn Khaldun absorbed the traditions of al-Farabi, Ibn Sina, al-Ghazali, Ibn Rushd, and al-Turtushi, and later engaged closely with Andalusian polymath Ibn al-Khatib in Granada. Yet he famously critiqued speculative metaphysics, redirecting rational inquiry toward concrete human society.',
        ar: 'تأثر بالفارابي وابن سينا والغزالي وابن رشد والطرطوشي، وتبادل الفكر مع لسان الدين بن الخطيب في غرناطة، لكنه نقد الفلسفة الميتافيزيقية المجردة موجّهاً العقل نحو دراسة الواقع الاجتماعي.',
      },
    ],
    keyFigures: {
      ml: 'മുഹമ്മദ് ഇബ്നു ഇബ്രാഹിം അൽ-ആബിലി, ഇബ്നുൽ ഖത്തീബ്, ഇബ്നു റുഷ്ദ്, അൽ-ഗസ്സാലി',
      en: 'Muhammad ibn Ibrahim al-Abili, Ibn al-Khatib, Ibn Rushd, al-Ghazali',
      ar: 'محمد بن إبراهيم الآبلي، لسان الدين بن الخطيب، ابن رشد، الغزالي',
    },
    references: [
      { citation: 'Ibn Khaldun, Al-Ta’rif; Al-Muqaddimah (Book VI on the Refutation of Philosophy).' },
    ],
  },
  {
    id: 'north-africa-environment',
    category: 'environment',
    title: {
      ml: 'മധ്യകാല ഉത്തര ആഫ്രിക്കയിലെ വൈജ്ഞാനിക അന്തരീക്ഷം',
      en: 'Educational Environment of Medieval North Africa',
      ar: 'البيئة التعليمية في شمال أفريقيا والأندلس في العصور الوسطى',
    },
    subtitle: {
      ml: 'ടുണീസ്, ഫെസ്, ഗ്രാനഡ — വിജ്ഞാനത്തിന്റെ മഹാകേന്ദ്രങ്ങൾ',
      en: 'Zaytuna, Al-Qarawiyyin & Madrasa Networks',
      ar: 'جامع الزيتونة والقرويين وشبكة المدارس العلمية',
    },
    description: [
      {
        ml: 'പതിനാലാം നൂറ്റാണ്ടിലെ ടുണീസും ഫെസും (മൊറോക്കോ) വിജ്ഞാനത്തിന്റെ പ്രമുഖ കേന്ദ്രങ്ങളായിരുന്നു. ടുണീസിലെ അൽ-സൈതൂന പള്ളിയും ഫെസിലെ അൽ-ഖറവിയ്യീൻ സർവകലാശാലയും ഇസ്ലാമിക ലോകത്തെ പ്രമുഖ പണ്ഡിതന്മാരെ ആകർഷിച്ചിരുന്നു.',
        en: '14th-century North Africa (the Maghrib) boasted vibrant scholarly ecosystems centered on Al-Zaytuna Mosque-University in Tunis and Al-Qarawiyyin in Fez, enriched by Marinid and Hafsid patronage of madrasas and royal libraries.',
        ar: 'شهد المغرب الإسلامي في القرن الرابع عشر نهضة علمية تمركزت حول جامع الزيتونة في تونس وجامعة القرويين في فاس، بدعم من السلاطين الحفصيين والمرينيين للمدارس والمكتبات.',
      },
      {
        ml: 'സ്പെയിനിൽ (അൻഡലൂസിയ) നിന്ന് കുടിയേറിയ പണ്ഡിതന്മാർ ടുണീസിലും ഫെസിലും പുതിയ ശാസ്ത്രീയ-സാഹിത്യ ചർച്ചകൾക്ക് ജീവൻ നൽകി. വിജ്ഞാന സഭകൾ (മജാലിസ്), ഇജാസ (അധ്യാപന അനുമതിപത്രം) സമ്പ്രദായം, പ്രമുഖ ഗ്രന്ഥശാലകൾ എന്നിവ ഇബ്നു ഖൽദൂന്റെ സർവതോന്മുഖമായ പ്രതിഭയെ വളർത്തി.',
        en: 'Andalusian émigré scholars fleeing the Reconquista brought refined literary, legal, and philosophical traditions to Tunis and Fez. The system of scholarly circles (majalis), personal mentorship, and ijaza (certification to teach) enabled Ibn Khaldun to bridge religious, literary, and rational disciplines.',
        ar: 'أسهم علماء الأندلس المهاجرون في إثراء الحياة الفكرية بتونس وفاس، حيث أتاحت المجالس العلمية ونظام الإجازات والمكتبات السلطانية لابن خلدون جمع المعارف النقلية والعقلية.',
      },
    ],
    references: [
      { citation: 'Fromherz, Allen J. (2010). Ibn Khaldun: Life and Times. Edinburgh University Press.' },
    ],
  },
];
