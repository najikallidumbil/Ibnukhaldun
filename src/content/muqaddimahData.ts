import { LocalizedText, ReferenceItem } from '../types/content';

export interface MuqaddimahChapter {
  number: number;
  id: string;
  arabicTitle: string;
  title: LocalizedText;
  introduction: LocalizedText;
  detailedSummary: LocalizedText[];
  themes: LocalizedText[];
  subtopics: LocalizedText[];
  quotation: {
    arabic: string;
    malayalamTranslation: string;
    malayalamExplanation: string;
    context: LocalizedText;
    reference: string;
    sourceUrl: string;
  };
  practicalExample: LocalizedText;
  modernRelevance: LocalizedText;
  scholarlyInterpretation: LocalizedText;
  references: ReferenceItem[];
}

export const muqaddimahChapters: MuqaddimahChapter[] = [
  {
    number: 1,
    id: 'chapter-1',
    arabicTitle: 'الباب الأول: في العمران البشري على الجملة',
    title: {
      ml: 'അധ്യായം 1: മനുഷ്യ നാഗരികതയുടെ പൊതു സ്വഭാവം (ഇൽമുൽ ഉംറാൻ)',
      en: 'Chapter I: Human Civilization in General',
      ar: 'الباب الأول: في العمران البشري على الجملة',
    },
    introduction: {
      ml: 'ചരിത്രശാസ്ത്രത്തിനുള്ള ആമുഖത്തിന് ശേഷം, മനുഷ്യ സമൂഹത്തിന്റെ അടിസ്ഥാന ആവശ്യകതകളും ഭൂമിശാസ്ത്രപരവും പാരിസ്ഥിതികവുമായ ഘടകങ്ങളും ഈ ഒന്നാം അധ്യായത്തിൽ വിശദീകരിക്കുന്നു.',
      en: 'Opens the systematic science of human society (Ilm al-Umran), establishing why human social organization is necessary and how geography, climate, and sustenance shape human life.',
      ar: 'يؤسس هذا الباب لعلم العمران البشري، مبيّناً ضرورة الاجتماع الإنساني وتأثير الجغرافيا والمناخ والغذاء في حياة البشر.',
    },
    detailedSummary: [
      {
        ml: 'മനുഷ്യൻ ഒറ്റയ്ക്ക് അതിജീവിക്കാൻ കഴിയാത്ത ജീവിയാണെന്നും, ഭക്ഷണം, പാർപ്പിടം, പ്രതിരോധം എന്നിവയ്ക്കായി സമൂഹമായി ജീവിക്കുകയും തൊഴിൽ വിഭജനം നടത്തുകയും വേണമെന്നും ഒന്നാമത്തെ മുഖവുരയിൽ വ്യക്തമാക്കുന്നു. സമൂഹത്തിലെ സംഘർഷങ്ങൾ തടയാൻ ഒരു നിയന്ത്രണ അധികാരം (വാസിഅ്) അനിവാര്യമാണ്.',
        en: 'In the six prefatory discussions, Ibn Khaldun argues that individuals cannot secure food or defense alone, making cooperation and a restraining sovereign authority (wazi’) essential.',
        ar: 'يؤكد في المقدمات الست أن الفرد عاجز بمفرده عن تأمين غذائه ودفاعه، مما يوجب التعاون الاجتماعي ووجود وازع سلطاني يمنع العدوان.',
      },
      {
        ml: 'തുടർന്ന് ഭൂമിയെ ഏഴ് കാലാവസ്ഥാ മേഖലകളായി വിഭജിച്ച്, ഭക്ഷണ സമൃദ്ധിയും ക്ഷാമവും മനുഷ്യന്റെ ശാരീരികവും മാനസികവുമായ സ്വഭാവങ്ങളെ എങ്ങനെ സ്വാധീനിക്കുന്നു എന്ന് വിശകലനം ചെയ്യുന്നു.',
        en: 'He surveys the seven geographical climes, examines the effects of abundance vs. scarcity on human health and character, and concludes with a discussion on prophecy and spiritual perception.',
        ar: 'ثم يستعرض الأقاليم الجغرافية السبعة وأثر الخصب والقحط في الأخلاق والبدن، ويختم بالحديث عن النبوة والإدراك الروحي.',
      },
    ],
    themes: [
      { ml: 'മനുഷ്യൻ പ്രകൃത്യാ സാമൂഹിക ജീവിയാണ്', en: 'Necessity of Human Social Organization', ar: 'الاجتماع الإنساني ضروري' },
      { ml: 'നിയന്ത്രണ അധികാരത്തിന്റെ (വാസിഅ്) അനിവാര്യത', en: 'Need for Restraining Authority (Al-Wazi’)', ar: 'ضرورة الوازع الحاكم' },
      { ml: 'ഭൂമിശാസ്ത്രവും പരിസ്ഥിതിയും', en: 'Geography, Climate & Sustenance', ar: 'أثر البيئة والمناخ والغذاء' },
    ],
    subtopics: [
      { ml: '1.1 മനുഷ്യ സമൂഹത്തിന്റെ അനിവാര്യത', en: '1.1 Necessity of Cooperation & Society', ar: '١.١ ضرورة التعاون البشري' },
      { ml: '1.2 ഭൂമിയുടെ ഏഴ് മേഖലകൾ', en: '1.2 The Seven Geographical Climes', ar: '١.٢ الأقاليم السبعة' },
      { ml: '1.3 ഭക്ഷണവും സ്വഭാവരൂപീകരണവും', en: '1.3 Abundance, Scarcity & Character', ar: '١.٣ أثر الخصب والجوع في الطبائع' },
    ],
    quotation: {
      arabic: 'إن الإنسان مدني بالطبع، أي لا بد له من الاجتماع الذي هو المدنية في اصطلاحهم، وهو معنى العمران.',
      malayalamTranslation: 'മനുഷ്യൻ പ്രകൃത്യാ സാമൂഹിക ജീവിയാണ്; അതായത് സമൂഹമായി ഒത്തുചേരൽ അവന് അനിവാര്യമാണ് — ഇതാണ് ഉംറാൻ (നാഗരികത) എന്നതുകൊണ്ട് അർത്ഥമാക്കുന്നത്.',
      malayalamExplanation: 'മനുഷ്യന് ഒറ്റയ്ക്ക് ഭക്ഷണമോ സുരക്ഷയോ നേടാനാവില്ല. പരസ്പര സഹകരണത്തിലൂടെ മാത്രമേ നാഗരികതയും സംസ്കാരവും വളരുകയുള്ളൂ എന്ന സാമൂഹ്യശാസ്ത്രത്തിന്റെ അടിസ്ഥാന തത്ത്വമാണിത്.',
      context: {
        ml: 'അധ്യായം 1-ലെ ഒന്നാമത്തെ മുഖവുരയിൽ (Prefatory Discussion 1) സാമൂഹിക ജീവിതത്തിന്റെ അനിവാര്യത സ്ഥാപിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 1, First Prefatory Discussion establishing the foundation of Ilm al-Umran.',
        ar: 'المقدمة الأولى من الباب الأول في تأسيس علم العمران البشري.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 1 (Arabic Wikisource; Rosenthal Vol. 1, p. 89)',
      sourceUrl: 'https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86',
    },
    practicalExample: {
      ml: 'ഒരു റൊട്ടി ഉണ്ടാക്കാൻ തന്നെ കൃഷി, ധാന്യം പൊടിക്കൽ, അടുപ്പ് നിർമ്മാണം എന്നിങ്ങനെ നിരവധി ആളുകളുടെ സഹകരണം ആവശ്യമാണെന്ന് അദ്ദേഹം ഉദാഹരിക്കുന്നു.',
      en: 'Ibn Khaldun notes that producing a single loaf of bread requires blacksmiths, carpenters, farmers, and bakers working in cooperation.',
      ar: 'يضرب مثالاً بصناعة الرغيف الواحد التي تستلزم تعاون الحداد والنجار والفلاح والخباز.',
    },
    modernRelevance: {
      ml: 'ആധുനിക സോഷ്യോളജി, ഹ്യൂമൻ ഇക്കോളജി, ഇൻസ്റ്റിറ്റ്യൂഷണൽ ഇക്കണോമിക്സ് എന്നിവയുടെ പ്രാഥമിക ആശയങ്ങളോട് ചേർന്നുനിൽക്കുന്നു.',
      en: 'Lays the conceptual groundwork for human ecology, social contract theory, and institutional economics.',
      ar: 'يمهد لنظريات البيئة البشرية والعقد الاجتماعي وعلم الاجتماع المؤسسي.',
    },
    scholarlyInterpretation: {
      ml: 'മുഹ്സിൻ മഹ്ദിയും സയ്യിദ് ഫരീദ് അലാത്താസും ഈ അധ്യായത്തെ സ്വതന്ത്രമായ സാമൂഹ്യശാസ്ത്രത്തിന്റെ ജനനമായി വിലയിരുത്തുന്നു; എന്നാൽ അദ്ദേഹത്തിന്റെ കാലാവസ്ഥാ വാദങ്ങൾ മധ്യകാല ഭൂമിശാസ്ത്ര സങ്കൽപ്പങ്ങളിൽ നിന്ന് കടംകൊണ്ടതാണെന്നും പണ്ഡിതർ ചൂണ്ടിക്കാട്ടുന്നു.',
      en: 'Scholars like Muhsin Mahdi view Chapter I as the philosophical anchor of Ilm al-Umran, while noting its climatic generalizations reflect medieval Ptolemaic-Idrisi geography.',
      ar: 'يرى محسن مهدي وآخرون أن هذا الباب يمثل الأساس الفلسفي لعلم العمران، مع الإشارة إلى تأثره بالجغرافيا الوسيطة.',
    },
    references: [
      {
        citation: 'Ibn Khaldun, Al-Muqaddimah, Book I, Chapter 1 (Arabic Wikisource).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86',
      },
      {
        citation: 'Madrasa Discourses (Notre Dame) — Ibn Khaldun’s Muqaddima Module.',
        sourceType: 'University Module',
        access: 'open',
        url: 'https://madrasadiscourses.nd.edu/module_attachments/1-3-7-ibn-khaldun-muqaddima/',
      },
    ],
  },
  {
    number: 2,
    id: 'chapter-2',
    arabicTitle: 'الباب الثاني: في العمران البدوي والأمم الوحشية والقبائل',
    title: {
      ml: 'അധ്യായം 2: ഗ്രാമീണ-നാടോടി നാഗരികതയും അസ്വബിയ്യയും (ബദവി)',
      en: 'Chapter II: Bedouin Civilization, Tribes & Asabiyyah',
      ar: 'الباب الثاني: في العمران البدوي والأمم الوحشية والقبائل',
    },
    introduction: {
      ml: 'ഗ്രാമീണ-നാടോടി സമൂഹങ്ങളുടെ (ബദവി) ജീവിതരീതി, ധൈര്യം, സാമൂഹിക ഐക്യം (അസ്വബിയ്യ), നഗര ജീവിതവുമായുള്ള ബന്ധം എന്നിവയാണ് രണ്ടാം അധ്യായത്തിലെ കേന്ദ്രവിഷയം.',
      en: 'Examines rural and nomadic societies (al-umran al-badawi), contrasting their austerity, courage, and intense group solidarity (Asabiyyah) with urban softness.',
      ar: 'يدرس العمران البدوي والقبائل، محللاً بساطة العيش والشجاعة وقوة العصبية مقارنة بحياة المدن.',
    },
    detailedSummary: [
      {
        ml: 'നാഗരികതയുടെ ആദ്യരൂപം ഗ്രാമീണ ജീവിതമാണെന്നും നഗരങ്ങൾ പിന്നീടുണ്ടായതാണെന്നും ഇബ്നു ഖൽദൂൻ സമർത്ഥിക്കുന്നു. അടിസ്ഥാന ആവശ്യങ്ങളിൽ (ളറൂരി) ഒതുങ്ങി ജീവിക്കുന്ന ബദവി സമൂഹങ്ങൾ ശാരീരികമായി കരുത്തരും ധൈര്യശാലികളുമായിരിക്കും.',
        en: 'Ibn Khaldun demonstrates that rural life chronologically and sociologically precedes urban life. Living near subsistence fosters self-reliance, courage, and fierce mutual protection.',
        ar: 'يثبت أن البداوة أصل الحضارة ومقدمة لها، وأن الاقتصار على الضروري يربي الشجاعة والتكافل.',
      },
      {
        ml: 'രക്തബന്ധത്തിലൂടെയോ സഖ്യങ്ങളിലൂടെയോ രൂപപ്പെടുന്ന "അസ്വബിയ്യ" ആണ് രാഷ്ട്രീയ അധികാരത്തിലേക്ക് (മുൽക്ക്) നയിക്കുന്ന ചാലകശക്തി. എന്നാൽ നഗരങ്ങളിലെ അധികാരവും ആഡംബരവും കൈവരിക്കുന്നതോടെ അസ്വബിയ്യ ദുർബലമാകുന്നു.',
        en: 'Asabiyyah—rooted in kinship or sworn alliance—is the sole force capable of forging political sovereignty (mulk). Once a tribe settles into urban luxury, its cohesion erodes.',
        ar: 'العصبية القائمة على النسب أو الحلف هي المحرك نحو الملك، لكنها تضعف تدريجياً عند الاستقرار في الترف الحضري.',
      },
    ],
    themes: [
      { ml: 'ബദവിയും ഹളരിയും തമ്മിലുള്ള വ്യത്യാസം', en: 'Rural Priority Over Urban Life', ar: 'البداوة أصل الحضارة' },
      { ml: 'അസ്വബിയ്യയും അധികാരലബ്ധിയും', en: 'Asabiyyah as Engine of Sovereignty', ar: 'العصبية وغايتها الملك' },
      { ml: 'ഗോത്രവർഗ്ഗ നേതൃത്വവും ആഡംബരവും', en: 'Chieftainship vs. Urban Luxury', ar: 'الرئاسة وأثر الترف' },
    ],
    subtopics: [
      { ml: '2.1 ബദവി ജീവിതത്തിന്റെ മുൻഗണന', en: '2.1 Priority of Bedouin Civilization', ar: '٢.١ البداوة أقدم من الحضارة' },
      { ml: '2.2 അസ്വബിയ്യയുടെ സ്വഭാവവും ഘടകങ്ങളും', en: '2.2 Nature & Sources of Asabiyyah', ar: '٢.٢ حقيقة العصبية ومصادرها' },
      { ml: '2.3 അധികാരത്തിലേക്കുള്ള അസ്വബിയ്യയുടെ ലക്ഷ്യം', en: '2.3 Goal of Asabiyyah is Royal Authority', ar: '٢.٣ الغاية التي تجري إليها العصبية هي الملك' },
    ],
    quotation: {
      arabic: 'إن الغاية التي تجري إليها العصبية هي الملك.',
      malayalamTranslation: 'അസ്വബിയ്യ (കൂട്ടായ്മയുടെ ശക്തി) ലക്ഷ്യമാക്കുന്നത് രാഷ്ട്രീയ അധികാരത്തെയാണ് (മുൽക്ക്).',
      malayalamExplanation: 'ശക്തമായ സാമൂഹിക ഐക്യമുള്ള ഒരു വിഭാഗം സ്വാഭാവികമായും ആഭ്യന്തര സുരക്ഷയും നേതൃത്വവും നേടിയെടുത്ത് ഭരണകൂടമായി മാറുന്നു എന്നതാണ് ഈ തത്ത്വത്തിന്റെ കാതൽ.',
      context: {
        ml: 'അധ്യായം 2-ൽ സാമൂഹിക ഐക്യവും രാഷ്ട്രീയ അധികാരവും തമ്മിലുള്ള ബന്ധം വിവരിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 2, Section 17 analyzing the political trajectory of group solidarity.',
        ar: 'الباب الثاني، الفصل السابع عشر في أن الغاية التي تجري إليها العصبية هي الملك.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 2 (Rosenthal Vol. 1, p. 284)',
      sourceUrl: 'https://archive.org/details/muqaddimahintrod0001ibnk',
    },
    practicalExample: {
      ml: 'ഉത്തര ആഫ്രിക്കയിലെ അൽ-മുറാബിതൂൻ (Almoravids), അൽ-മുവഹ്ഹിദൂൻ (Almohads) പ്രസ്ഥാനങ്ങൾ മരുഭൂമി-പർവ്വത ഗോത്രങ്ങളുടെ ശക്തമായ ഐക്യത്തിലൂടെ വൻ സാമ്രാജ്യങ്ങൾ സ്ഥാപിച്ചത്.',
      en: 'The rise of the Almoravid and Almohad empires from cohesive Saharan and Atlas mountain confederations.',
      ar: 'قيام دولتي المرابطين والموحدين انطلاقاً من عصبية قبلية ودعوة إصلاحية متماسكة.',
    },
    modernRelevance: {
      ml: 'ആധുനിക സമൂഹങ്ങളിലെ സോഷ്യൽ ക്യാപിറ്റൽ (Social Capital), രാഷ്ട്രീയ പ്രസ്ഥാനങ്ങളുടെ സംഘടനാ ശക്തി, ആഭ്യന്തര ധ്രുവീകരണം എന്നിവ പഠിക്കാൻ സഹായിക്കുന്നു.',
      en: 'Directly informs contemporary studies of social capital, civil society cohesion, and political mobilization.',
      ar: 'يفيد في فهم رأس المال الاجتماعي وقوة التماسك الحزبي والمدني.',
    },
    scholarlyInterpretation: {
      ml: 'ഇബ്നു ഖൽദൂന്റെ നിരീക്ഷണം 14-ാം നൂറ്റാണ്ടിലെ ഗോത്ര സമൂഹങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ളതാണെന്നും ആധുനിക നഗരങ്ങളിലും ശക്തമായ കൂട്ടായ്മകൾ രൂപപ്പെടാമെന്നും സമകാലിക പണ്ഡിതർ വ്യക്തമാക്കുന്നു.',
      en: 'Contemporary scholars caution that while Asabiyyah brilliantly explains Maghribi tribal dynamics, modern urban institutions can also generate durable civic solidarity.',
      ar: 'ينبه الباحثون المعاصرون إلى أن المؤسسات المدنية الحديثة قادرة أيضاً على إنتاج تضامن اجتماعي مستدام.',
    },
    references: [
      {
        citation: 'Stanford Encyclopedia of Philosophy — "Medieval Political Philosophy", Sec. 15.',
        sourceType: 'Encyclopedia',
        access: 'open',
        url: 'https://plato.stanford.edu/entries/medieval-political/',
      },
    ],
  },
  {
    number: 3,
    id: 'chapter-3',
    arabicTitle: 'الباب الثالث: في الدول العامة والملك والخلافة والمراتب السلطانية',
    title: {
      ml: 'അധ്യായം 3: രാജവംശങ്ങൾ, അധികാരം, ഖിലാഫത്ത്, ഭരണകൂട സ്ഥാപനങ്ങൾ',
      en: 'Chapter III: Dynasties, Royal Authority, Caliphate & Institutions',
      ar: 'الباب الثالث: في الدول العامة والملك والخلافة والمراتب السلطانية',
    },
    introduction: {
      ml: 'അൽ-മുഖദ്ദിമയിലെ ഏറ്റവും ദൈർഘ്യമേറിയ രാഷ്ട്രീയ അധ്യായമാണിത്. ഭരണകൂടത്തിന്റെ അഞ്ച് ഘട്ടങ്ങൾ, മൂന്ന് തലമുറ സിദ്ധാന്തം, ഖിലാഫത്തും രാജാധികാരവും, നികുതി, അനീതിയുടെ പ്രത്യാഘാതങ്ങൾ എന്നിവ ഇതിൽ ചർച്ച ചെയ്യുന്നു.',
      en: 'The longest political treatise in Al-Muqaddimah—detailing the five stages of a dynasty, the three-generation lifespan, Caliphate vs. Kingship, state bureaucracy, taxation, and why injustice ruins civilization.',
      ar: 'أطول أبواب المقدمة، يتناول أطوار الدولة الخمسة، ونظرية الأجيال الثلاثة، والخلافة والملك، والدواوين والجباية، وأثر الظلم في خراب العمران.',
    },
    detailedSummary: [
      {
        ml: 'രാജവംശങ്ങൾ അഞ്ച് ഘട്ടങ്ങളിലൂടെയാണ് കടന്നുപോകുന്നത്: (1) വിജയം, (2) ഏകാധിപത്യം, (3) സമൃദ്ധി, (4) സംതൃപ്തി, (5) ധൂർത്തും പതനവും. ഒരു ഭരണകൂടത്തിന്റെ ശരാശരി ആയുസ്സ് മൂന്ന് തലമുറകൾ (ഏകദേശം 120 വർഷം) ആണെന്ന് അദ്ദേഹം നിരീക്ഷിച്ചു.',
        en: 'Dynasties pass through five stages—conquest, autocracy, leisure, complacency, and waste—spanning roughly three generations (~120 years) as founding vigor gives way to extravagance.',
        ar: 'تمر الدولة بخمسة أطوار: الظفر، الاستبداد، الفراغ والدعة، القنوع، ثم الإسراف والهرم، وذلك غالباً عبر ثلاثة أجيال (نحو ١٢٠ عاماً).',
      },
      {
        ml: 'ഭരണകൂടം നികുതി അമിതമായി ഉയർത്തുമ്പോഴും, ഭരണാധികാരി സ്വന്തമായി കച്ചവടം (കുത്തക) നടത്തുമ്പോഴും, ജനങ്ങളുടെ സ്വത്ത് അപഹരിക്കുമ്പോഴും സമ്പദ്‌വ്യവസ്ഥ തകരുകയും നാഗരികത നശിക്കുകയും ചെയ്യുന്നുവെന്ന് അദ്ദേഹം മുന്നറിയിപ്പ് നൽകി.',
        en: 'He warned that excessive taxation, state commercial monopolies, and confiscation of property destroy economic incentives and bring down the state.',
        ar: 'حذّر من أن الضرائب الجائرة ومزاحمة السلطان للرعية في التجارة ومصادرة الأموال تؤدي إلى كساد الأسواق وخراب الدولة.',
      },
    ],
    themes: [
      { ml: 'ഭരണകൂടത്തിന്റെ അഞ്ച് ഘട്ടങ്ങൾ', en: 'Five Stages of Dynastic Lifecycle', ar: 'أطوار الدولة الخمسة' },
      { ml: 'നികുതിയും ഭരണവരുമാനവും', en: 'Taxation Rate vs. State Revenue', ar: 'الجباية وأثرها في العمران' },
      { ml: 'അനീതി നാഗരികതയെ നശിപ്പിക്കുന്നു', en: 'Injustice Ruins Civilization', ar: 'الظلم مؤذن بخراب العمران' },
    ],
    subtopics: [
      { ml: '3.1 മൂന്ന് തലമുറ സിദ്ധാന്തം', en: '3.1 Three-Generation Lifespan of States', ar: '٣.١ عمر الدولة الطبيعي (ثلاثة أجيال)' },
      { ml: '3.2 ഖിലാഫത്തിൽ നിന്ന് രാജാധികാരത്തിലേക്കുള്ള മാറ്റം', en: '3.2 Transition from Caliphate to Kingship', ar: '٣.٢ انقلاب الخلافة إلى ملك' },
      { ml: '3.3 ഭരണാധികാരിയുടെ കച്ചവട ഇടപെടലിന്റെ ദോഷം', en: '3.3 Harm of Ruler Entering Commerce', ar: '٣.٣ تجارة السلطان مضرة بالرعية' },
    ],
    quotation: {
      arabic: 'الظلم مؤذن بخراب العمران.',
      malayalamTranslation: 'അനീതി നാഗരികതയുടെ നാശത്തിന് മുന്നറിയിപ്പാണ്.',
      malayalamExplanation: 'ജനങ്ങളുടെ സ്വത്തവകാശം ലംഘിക്കപ്പെടുകയും അന്യായ നികുതിയും അഴിമതിയും നടമാടുകയും ചെയ്യുമ്പോൾ, ജനങ്ങൾക്ക് അധ്വാനിക്കാനുള്ള ഉത്സാഹം നഷ്ടപ്പെടുകയും രാഷ്ട്രം തകരുകയും ചെയ്യുന്നു.',
      context: {
        ml: 'അധ്യായം 3, ഭാഗം 43-ൽ ഭരണകൂട തകർച്ചയുടെ സാമ്പത്തിക-ധാർമ്മിക കാരണങ്ങൾ വിവരിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 3, Section 43 ("Injustice brings about the ruin of civilization").',
        ar: 'الباب الثالث، الفصل الثالث والأربعون: في أن الظلم مؤذن بخراب العمران.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 3, Sec. 43 (Rosenthal Vol. 2, p. 103)',
      sourceUrl: 'https://archive.org/details/muqaddimahintrod0001ibnk',
    },
    practicalExample: {
      ml: 'ഭരണകൂടം നേരിട്ട് വിപണിയിൽ കുത്തക സൃഷ്ടിക്കുമ്പോൾ സ്വകാര്യ വ്യാപാരികൾക്ക് മത്സരിക്കാൻ കഴിയാതെ വരുന്നത് സമ്പദ്‌വ്യവസ്ഥയെ തകർക്കുമെന്ന് അദ്ദേഹം ഉദാഹരിച്ചു.',
      en: 'When rulers monopolize grain or textile trade using state power, private merchants exit the market and tax revenues collapse.',
      ar: 'مثال مزاحمة السلطان للتجار في الأسواق، مما يضطرهم للتوقف عن العمل وتضيع الجباية.',
    },
    modernRelevance: {
      ml: 'സദ്ഭരണം, സ്വത്തവകാശ സംരക്ഷണം, അഴിമതി വിരുദ്ധ നയങ്ങൾ, സപ്ലൈ-സൈഡ് നികുതി നയം എന്നിവയ്ക്ക് ഇന്നും അടിസ്ഥാന പ്രമാണമാണ്.',
      en: 'Foundational to modern governance theory, property rights economics, and anti-corruption policy.',
      ar: 'مرجع أساسي في نظريات الحوكمة الرشيدة وحماية الملكية والسياسات الضريبية.',
    },
    scholarlyInterpretation: {
      ml: 'ആർതർ ലാഫർ, ജോസഫ് സ്പെംഗ്ലർ, ഗബ്രിയേൽ മാർട്ടിനെസ്-ഗ്രോസ് തുടങ്ങിയ പണ്ഡിതർ ഈ അധ്യായത്തെ മധ്യകാല പൊളിറ്റിക്കൽ ഇക്കണോമിയുടെ ഏറ്റവും ഉയർന്ന നേട്ടമായി കാണുന്നു.',
      en: 'Highlighted by Jean David Boulakia (1971) and Gabriel Martinez-Gros (Cambridge) as a masterwork of pre-modern political economy.',
      ar: 'يعده المؤرخون والاقتصاديون ذروة الفكر السياسي والاقتصادي في العصور الوسطى.',
    },
    references: [
      {
        citation: 'Boulakia, Jean David C. (1971). "Ibn Khaldun: A Fourteenth-Century Economist", JPE.',
        sourceType: 'Journal Article',
        access: 'paywalled',
        url: 'https://www.jstor.org/stable/1830276',
      },
      {
        citation: 'Ibn Khaldun, The Muqaddimah, Vol. 2 (Internet Archive).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://archive.org/details/muqaddimahintrod0001ibnk',
      },
    ],
  },
  {
    number: 4,
    id: 'chapter-4',
    arabicTitle: 'الباب الرابع: في البلدان والأمصار وسائر العمران',
    title: {
      ml: 'അധ്യായം 4: നഗരങ്ങൾ, രാജ്യങ്ങൾ, നാഗരിക ജീവിതം (ഹളരി)',
      en: 'Chapter IV: Countries, Cities & Sedentary Civilization',
      ar: 'الباب الرابع: في البلدان والأمصار وسائر العمران',
    },
    introduction: {
      ml: 'നഗരങ്ങളുടെ ഉത്ഭവം, നഗരാസൂത്രണം, വാസ്തുവിദ്യ, നഗരങ്ങളിലെ വിലക്കയറ്റം, ജനസംഖ്യാ വളർച്ചയും നഗരങ്ങളുടെ തകർച്ചയും എന്നിവയാണ് നാലാം അധ്യായത്തിൽ ചർച്ച ചെയ്യുന്നത്.',
      en: 'Explores the founding of cities, urban planning criteria, monumental architecture, urban market dynamics, and why cities flourish or decay alongside dynasties.',
      ar: 'يتناول نشأة المدن والأمصار، وشروط تخطيطها، والعمارة، وغلاء الأسعار في الحواضر، وأسباب خراب المدن.',
    },
    detailedSummary: [
      {
        ml: 'വലിയ സാമ്രാജ്യങ്ങൾക്കേ മഹാനഗരങ്ങളും വൻ നിർമ്മിതികളും സൃഷ്ടിക്കാൻ കഴിയൂ എന്ന് അദ്ദേഹം വാദിക്കുന്നു. നഗരം സ്ഥാപിക്കുമ്പോൾ വെള്ളം, ശുദ്ധവായു, കൃഷിഭൂമി, പ്രതിരോധം എന്നിവ ഉറപ്പാക്കണം.',
        en: 'Great monuments and cities require sustained dynastic capital and coordinated labor. City siting must prioritize pure air, fresh water, arable land, and defensibility.',
        ar: 'يشترط لاختطاط المدن توفر المياه والهواء النقي والمراعي والتحصين، ويربط ضخامة العمران باتساع الدولة.',
      },
      {
        ml: 'വലിയ നഗരങ്ങളിൽ ജനസംഖ്യ കൂടുമ്പോൾ ഭക്ഷണത്തിന്റെയും ആഡംബര വസ്തുക്കളുടെയും വിലയും തൊഴിലാളികളുടെ വേതനവും ഉയരുന്നു. എന്നാൽ രാജവംശം തകരുമ്പോൾ നഗരങ്ങളും ക്രമേണ ശൂന്യമാകുന്നു.',
        en: 'High population density in capitals raises both demand for luxury goods and wages for skilled labor, whereas dynastic collapse drains urban vitality.',
        ar: 'ارتفاع الكثافة السكانية في المدن الكبرى يرفع الطلب والأجور، بينما يؤدي سقوط الدولة إلى تراجع العمران الحضري.',
      },
    ],
    themes: [
      { ml: 'നഗരാസൂത്രണ മാനദണ്ഡങ്ങൾ', en: 'Principles of Urban Planning', ar: 'شروط اختطاط المدن' },
      { ml: 'ജനസംഖ്യയും വിപണി വലുപ്പവും', en: 'Population Density & Market Scale', ar: 'الكثافة السكانية واتساع الأسواق' },
      { ml: 'നാഗരികതയുടെ ഉച്ചസ്ഥായിയും തകർച്ചയും', en: 'Peak & Decay of Sedentary Culture', ar: 'بلوغ الحضارة غايتها ثم انحلالها' },
    ],
    subtopics: [
      { ml: '4.1 നഗരങ്ങൾ രാജവംശങ്ങളെ ആശ്രയിച്ചിരിക്കുന്നു', en: '4.1 Cities Depend on Dynasties', ar: '٤.١ الدول أقدم من المدن والأمصار' },
      { ml: '4.2 നഗരങ്ങളിലെ വിലനിർണ്ണയം', en: '4.2 Prices & Wages in Large Cities', ar: '٤.٢ تفاوت الأسعار والأجور في الأمصار' },
      { ml: '4.3 ആഡംബരവും നാഗരിക നാശവും', en: '4.3 Sedentary Luxury & Moral Decay', ar: '٤.٣ الحضارة غاية العمران ونهاية عمره' },
    ],
    quotation: {
      arabic: 'الحضارة هي نهاية العمران وخروجه إلى الفساد ونهاية الشر والبعد عن الخير.',
      malayalamTranslation: 'അമിതമായ ആഡംബര നാഗരികത (ഹളാറത്ത്) നാഗരികതയുടെ അവസാന ഘട്ടവും ധാർമ്മിക ജീർണ്ണതയിലേക്കുള്ള പോക്കുമാണ്.',
      malayalamExplanation: 'നഗര ജീവിതം കലയും ശാസ്ത്രവും വളർത്തുമെങ്കിലും, പരിധിവിട്ട ആഡംബരവും ഉപഭോഗാസക്തിയും സമൂഹത്തിന്റെ കരുത്തും മൂല്യങ്ങളും നശിപ്പിക്കുമെന്ന് അദ്ദേഹം നിരീക്ഷിക്കുന്നു.',
      context: {
        ml: 'അധ്യായം 4, ഭാഗം 18-ൽ നഗരവൽക്കരണത്തിന്റെ അന്തിമ പരിണാമം വിവരിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 4, Section 18 on sedentary culture as the final stage of civilization.',
        ar: 'الباب الرابع، الفصل الثامن عشر: في أن الحضارة غاية العمران.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 4, Sec. 18 (Rosenthal Vol. 2, p. 285)',
      sourceUrl: 'https://archive.org/details/muqaddimahintrod0001ibnk',
    },
    practicalExample: {
      ml: 'ബാഗ്ദാദ്, കെയ്‌റോ, കൊർദോവ തുടങ്ങിയ മഹാനഗരങ്ങൾ അതത് ഖിലാഫത്തുകളുടെ പ്രതാപകാലത്ത് വളർന്നതും രാഷ്ട്രീയ അസ്ഥിരതയിൽ ക്ഷയിച്ചതും.',
      en: 'The flourishing and later contraction of Baghdad, Cordoba, and Qayrawan tied to imperial stability.',
      ar: 'ازدهار بغداد وقرطبة والقيروان في ظل استقرار دولها وتراجعها عند الاضطراب السياسي.',
    },
    modernRelevance: {
      ml: 'ആധുനിക അർബൻ പ്ലാനിംഗ്, മെഗാസിറ്റികളുടെ സുസ്ഥിരത, ഉപഭോഗസംസ്കാര വിമർശനം എന്നിവയിൽ പ്രസക്തമാണ്.',
      en: 'Relevant to urban economics, sustainable city planning, and critiques of hyper-consumerism.',
      ar: 'مرتبط بدراسات التخطيط الحضري واستدامة المدن الكبرى ونقد النزعة الاستهلاكية.',
    },
    scholarlyInterpretation: {
      ml: 'നഗരവൽക്കരണത്തെ സാമ്പത്തിക-സാമൂഹിക ശക്തികളുടെ ഉൽപ്പന്നമായി കണ്ട ഇബ്നു ഖൽദൂന്റെ രീതി ആധുനിക അർബൻ സോഷ്യോളജിയോട് ചേർന്നുനിൽക്കുന്നു.',
      en: 'Recognized by urban historians as one of the earliest systematic theories of urbanization.',
      ar: 'يعده مؤرخو العمران من أوائل من قدموا نظرية متكاملة في نشأة المدن وتطورها.',
    },
    references: [
      {
        citation: 'Ibn Khaldun, Al-Muqaddimah, Book I, Ch. 4 (Arabic Wikisource).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://ar.wikisource.org/wiki/%D9%85%D9%82%D8%AF%D9%85%D8%A9_%D8%A7%D8%A8%D9%86_%D8%AE%D9%84%D8%AF%D9%88%D9%86',
      },
    ],
  },
  {
    number: 5,
    id: 'chapter-5',
    arabicTitle: 'الباب الخامس: في المعاش ووجوهه من الكسب والصنائع',
    title: {
      ml: 'അധ്യായം 5: ഉപജീവനമാർഗ്ഗങ്ങൾ, അധ്വാനം, വ്യാപാരം, തൊഴിലുകൾ',
      en: 'Chapter V: Means of Livelihood, Labor, Value & Crafts',
      ar: 'الباب الخامس: في المعاش ووجوهه من الكسب والصنائع',
    },
    introduction: {
      ml: 'ഇബ്നു ഖൽദൂന്റെ സാമ്പത്തിക ശാസ്ത്രത്തിന്റെ ഹൃദയഭാഗമാണ് അഞ്ചാം അധ്യായം. അധ്വാന-മൂല്യ സിദ്ധാന്തം, തൊഴിൽ വിഭജനം, വിപണി വിലകൾ, കച്ചവടം, കൃഷി, വിവിധ കരകൗശല വിദ്യകൾ എന്നിവ ഇതിൽ വിശദീകരിക്കുന്നു.',
      en: 'The core economic book of Al-Muqaddimah—analyzing human labor as the source of value, division of labor, supply and demand, trade, agriculture, and specialized crafts.',
      ar: 'قلب الفكر الاقتصادي الخلدوني؛ يحلل فيه العمل بوصفه مصدر القيمة، وتقسيم العمل، والعرض والطلب، والتجارة، والفلاحة، والصنائع.',
    },
    detailedSummary: [
      {
        ml: 'മനുഷ്യന്റെ അധ്വാനമാണ് (അഅ്മാൽ) എല്ലാ സമ്പത്തിന്റെയും ലാഭത്തിന്റെയും അടിസ്ഥാനം. കൃഷി, കരകൗശല വിദ്യകൾ, കച്ചവടം എന്നിവയാണ് സ്വാഭാവിക ഉപജീവനമാർഗ്ഗങ്ങൾ. നിധി തേടൽ പോലുള്ള അന്ധവിശ്വാസങ്ങളെ അദ്ദേഹം യുക്തിപരമായി തള്ളിക്കളയുന്നു.',
        en: 'Ibn Khaldun establishes that human labor creates all economic value and profit. He analyzes agriculture, crafts, and commerce while debunking treasure-hunting superstitions.',
        ar: 'يقرر أن العمل الإنساني هو أصل المكاسب والقيم، ويحلل الفلاحة والصناعة والتجارة، مفنداً خرافة الكنوز.',
      },
      {
        ml: 'സാധനങ്ങളുടെ വില നിശ്ചയിക്കുന്നത് വിപണിയിലെ ആവശ്യകതയും ലഭ്യതയുമാണെന്നും (Supply & Demand), ഉൽപ്പാദനച്ചെലവും ഗതാഗതവും വിലയെ ബാധിക്കുമെന്നും അദ്ദേഹം വ്യക്തമാക്കി.',
        en: 'He explains market price fluctuations through supply and demand, transportation costs, and hoarding risks, and catalogs essential and luxury crafts.',
        ar: 'يشرح تقلبات الأسعار بقانون العرض والطلب وتكاليف النقل، ويصنّف الصنائع الضرورية والكمالية.',
      },
    ],
    themes: [
      { ml: 'അധ്വാന-മൂല്യ സിദ്ധാന്തം', en: 'Labor Theory of Value', ar: 'العمل مصدر القيمة' },
      { ml: 'വിതരണവും ആവശ്യകതയും', en: 'Supply, Demand & Market Prices', ar: 'العرض والطلب والأسعار' },
      { ml: 'തൊഴിലുകളുടെ വർഗ്ഗീകരണം', en: 'Classification of Crafts & Industries', ar: 'أصناف الصنائع' },
    ],
    subtopics: [
      { ml: '5.1 ഉപജീവനവും ലാഭവും അധ്വാനത്തിന്റെ ഫലമാണ്', en: '5.1 Profit & Capital Come from Labor', ar: '٥.١ الكسب قيمة الأعمال البشرية' },
      { ml: '5.2 കച്ചവടത്തിന്റെ സ്വഭാവവും വിപണി നിയമങ്ങളും', en: '5.2 Commerce, Transport & Market Laws', ar: '٥.٢ حقيقة التجارة وقوانين السوق' },
      { ml: '5.3 പ്രധാന കരകൗശല വിദ്യകൾ', en: '5.3 Agriculture, Architecture, Weaving, Medicine', ar: '٥.٣ أمهات الصنائع' },
    ],
    quotation: {
      arabic: 'اعلم أن المكاسب إنما هي قيم الأعمال.',
      malayalamTranslation: 'അറിയുക, എല്ലാ സമ്പാദ്യങ്ങളും ലാഭവും മനുഷ്യന്റെ അധ്വാനത്തിന്റെ മൂല്യമാണ്.',
      malayalamExplanation: 'പ്രകൃതിവിഭവങ്ങൾ പോലും മനുഷ്യന്റെ അധ്വാനവും നൈപുണ്യവും ചേരുമ്പോഴാണ് സാമ്പത്തിക മൂല്യമുള്ള സമ്പത്തായി മാറുന്നത് എന്ന് ഇബ്നു ഖൽദൂൻ വ്യക്തമാക്കുന്നു.',
      context: {
        ml: 'അധ്യായം 5, ഭാഗം 1-ൽ സമ്പത്തിന്റെയും ലാഭത്തിന്റെയും യഥാർത്ഥ ഉറവിടം വിശദീകരിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 5, Section 1 defining the real nature of profit and economic value.',
        ar: 'الباب الخامس، الفصل الأول: في حقيقة الرزق والكسب.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 5, Sec. 1 (Rosenthal Vol. 2, p. 313)',
      sourceUrl: 'https://archive.org/details/muqaddimahintrod0001ibnk',
    },
    practicalExample: {
      ml: 'കൈത്തൊഴിലാളികൾ നഗരങ്ങളിൽ കേന്ദ്രീകരിക്കുമ്പോൾ തൊഴിൽ വൈദഗ്ധ്യം കൂടുകയും സാധനങ്ങളുടെ ഗുണമേന്മ വർദ്ധിക്കുകയും ചെയ്യുന്നത്.',
      en: 'Specialized artisans in Cairo or Damascus achieving far higher output and quality than isolated rural workers.',
      ar: 'تفوق الحرفيين في القاهرة ودمشق بفضل التخصص وتقسيم العمل واتساع السوق.',
    },
    modernRelevance: {
      ml: 'ആധുനിക തൊഴിൽ സാമ്പത്തിക ശാസ്ത്രം, മൂല്യ സിദ്ധാന്തം, നൈപുണ്യ വികസനം എന്നിവയുമായി നേരിട്ട് ബന്ധപ്പെട്ടിരിക്കുന്നു.',
      en: 'Widely studied in the history of economic thought alongside Adam Smith and classical value theory.',
      ar: 'يحظى باهتمام كبير في تاريخ الفكر الاقتصادي ومقارنات تقسيم العمل والقيمة.',
    },
    scholarlyInterpretation: {
      ml: 'ജോസഫ് സ്പെംഗ്ലറും (1964) കരത്താഷ്ലി-ക്ലാർക്കും (2024) ഇബ്നു ഖൽദൂന്റെ അധ്വാന-മൂല്യ സിദ്ധാന്തത്തെ സാമ്പത്തിക ശാസ്ത്ര ചരിത്രത്തിലെ നാഴികക്കല്ലായി വിലയിരുത്തുന്നു.',
      en: 'Analyzed in detail by Joseph Spengler (1964) and Karataşli & Clark (2024) in the Journal of World-Systems Research.',
      ar: 'درسه سبينغلر وكاراتاشلي وكلارك بوصفه علامة فارقة في تاريخ الاقتصاد السياسي.',
    },
    references: [
      {
        citation: 'Karataşli, Ş. S., & Clark, D. (2024). "Ibn Khaldun’s Labor Theory of Value", JWSR.',
        doi: '10.5195/jwsr.2024.1195',
        sourceType: 'Journal Article',
        access: 'open',
        url: 'https://doi.org/10.5195/jwsr.2024.1195',
      },
    ],
  },
  {
    number: 6,
    id: 'chapter-6',
    arabicTitle: 'الباب السادس: في العلوم وأصنافها والتعليم وطرقه',
    title: {
      ml: 'അധ്യായം 6: വിവിധ ശാസ്ത്രങ്ങൾ, വിദ്യാഭ്യാസ രീതികൾ, ഭാഷാശാസ്ത്രം',
      en: 'Chapter VI: The Sciences, Pedagogy & Linguistic Studies',
      ar: 'الباب السادس: في العلوم وأصنافها والتعليم وطرقه',
    },
    introduction: {
      ml: 'വിജ്ഞാനത്തിന്റെ വർഗ്ഗീകരണം, മതശാസ്ത്രങ്ങളും യുക്തിശാസ്ത്രങ്ങളും, ആൽക്കെമി-ജ്യോതിഷ വിമർശനം, അധ്യാപന മനഃശാസ്ത്രം, ഭാഷാ-സാഹിത്യ പഠനം എന്നിവയാണ് ആറാം അധ്യായത്തിന്റെ ഉള്ളടക്കം.',
      en: 'A monumental encyclopedia of knowledge—classifying religious and rational sciences, refuting pseudosciences (astrology/alchemy), and formulating a humane, gradual pedagogy.',
      ar: 'موسوعة معرفية كبرى تصنّف العلوم النقلية والعقلية، وتنقد الخرافات كالتنجيم والسيمياء، وتضع منهجاً تربوياً متكاملاً.',
    },
    detailedSummary: [
      {
        ml: 'ശാസ്ത്രങ്ങളെ പ്രമാണാധിഷ്ഠിതം (നഖ്‌ലിയ്യ), യുക്തിപരം (അഖ്‌ലിയ്യ) എന്നിങ്ങനെ വിഭജിക്കുന്നു. തത്ത്വചിന്തകരുടെ അതിഭൗതിക വാദങ്ങളെയും ജ്യോതിഷത്തെയും രസവാദത്തെയും യുക്തിപരമായി ഖണ്ഡിക്കുന്നു.',
        en: 'Divides knowledge into transmitted and rational sciences, critiques speculative metaphysics overstepping empirical limits, and refutes astrology and alchemy.',
        ar: 'يصنف العلوم إلى نقلية وعقلية، وينقد غلو الفلاسفة في الميتافيزيقا، ويفند التنجيم والسيمياء.',
      },
      {
        ml: 'അധ്യാപനം ഒരു വൈദഗ്ധ്യമാണെന്നും, മൂന്ന് ഘട്ടങ്ങളിലായി (തദ്രീജ്) പഠിപ്പിക്കണമെന്നും, കഠിനമായ ശിക്ഷ ഒഴിവാക്കണമെന്നും, ഭാഷയും അറിവും പ്രായോഗിക നൈപുണ്യമായി (മലക) വളർത്തണമെന്നും വ്യക്തമാക്കുന്നു.',
        en: 'Outlines his three-pass gradual teaching method (tadrij), condemns corporal punishment, critiques excessive abridgments, and defines mastery (malakah) in sciences and language.',
        ar: 'يعرض منهج التدرج التعليمي في ثلاث مراحل، ويحذر من الشدة على المتعلمين والمختصرات المخلّة، ويؤصل لمفهوم الملكة العلمية واللغوية.',
      },
    ],
    themes: [
      { ml: 'ശാസ്ത്രങ്ങളുടെ വർഗ്ഗീകരണം', en: 'Classification of Naqli & Aqli Sciences', ar: 'تصنيف العلوم النقلية والعقلية' },
      { ml: 'തദ്രീജ് & മലക (വിദ്യാഭ്യാസ രീതി)', en: 'Tadrij (Gradualism) & Malakah (Mastery)', ar: 'التدرج والملكة العلمية' },
      { ml: 'അറബി ഭാഷയും സാഹിത്യവും', en: 'Arabic Linguistics, Rhetoric & Poetry', ar: 'علوم اللسان والبلاغة والشعر' },
    ],
    subtopics: [
      { ml: '6.1 മനുഷ്യ ചിന്തയുടെ മൂന്ന് തലങ്ങൾ', en: '6.1 Three Levels of Human Intellect', ar: '٦.١ أصناف الفكر الإنساني' },
      { ml: '6.2 ജ്യോതിഷ-രസവാദ ഖണ്ഡനം', en: '6.2 Refutation of Astrology & Alchemy', ar: '٦.٢ إبطال صناعة التنجيم والكيمياء' },
      { ml: '6.3 അധ്യാപനത്തിലെ ശരിയായ രീതികൾ', en: '6.3 Proper Methods of Instruction', ar: '٦.٣ في وجه الصواب في تعليم العلوم' },
    ],
    quotation: {
      arabic: 'إن الشدة على المتعلمين مضرة بهم، وخصوصاً في أصاغر الولد، لأنها من سوء الملكة.',
      malayalamTranslation: 'വിദ്യാർത്ഥികളോടുള്ള കഠിനമായ പെരുമാറ്റം അവർക്ക് ദോഷകരമാണ്, പ്രത്യേകിച്ച് ചെറിയ കുട്ടികൾക്ക്; കാരണം അത് അവരിൽ മോശം സ്വഭാവങ്ങൾ വളർത്തുന്നു.',
      malayalamExplanation: 'ഭയത്തിന്റെ അന്തരീക്ഷത്തിൽ വളരുന്ന കുട്ടികളിൽ സത്യസന്ധതയും പഠനതാല്പര്യവും നശിക്കുമെന്നും, സ്നേഹവും സംവാദവുമാണ് യഥാർത്ഥ അധ്യാപന മാർഗ്ഗമെന്നും ഇബ്നു ഖൽദൂൻ പഠിപ്പിക്കുന്നു.',
      context: {
        ml: 'അധ്യായം 6, ഭാഗം 37-ൽ ശിശുസൗഹൃദ വിദ്യാഭ്യാസത്തിന്റെ പ്രാധാന്യം വിവരിക്കുമ്പോൾ.',
        en: 'Book I, Chapter 6, Section 37 ("Severe punishment is harmful to students").',
        ar: 'الباب السادس، الفصل السابع والثلاثون: في أن الشدة على المتعلمين مضرة بهم.',
      },
      reference: 'Al-Muqaddimah, Book I, Ch. 6, Sec. 37 (Rosenthal Vol. 3, p. 305)',
      sourceUrl: 'https://archive.org/details/muqaddimahintrod0001ibnk',
    },
    practicalExample: {
      ml: 'ഒരു വിഷയം തുടക്കത്തിൽ തന്നെ സങ്കീർണ്ണമായ സംഗ്രഹങ്ങളിലൂടെ പഠിപ്പിക്കുന്നതിന് പകരം ലളിതമായ അടിസ്ഥാനത്തിൽ നിന്ന് ഘട്ടം ഘട്ടമായി പഠിപ്പിക്കുന്നത്.',
      en: 'Teaching a student foundational concepts in jurisprudence or grammar before introducing advanced scholarly controversies.',
      ar: 'تدريس الفقه أو النحو بالتدرج من القواعد الكلية إلى التفصيلات والخلافات العلمية.',
    },
    modernRelevance: {
      ml: 'ആധുനിക ശിശുസൗഹൃദ വിദ്യാഭ്യാസം, സ്കാഫോൾഡിംഗ് (Scaffolding), സ്കിൽ-അധിഷ്ഠിത പഠനം, കപടശാസ്ത്ര വിമർശനം എന്നിവയ്ക്ക് മാതൃകയാണ്.',
      en: 'Aligns with modern constructivist pedagogy, cognitive load management, and scientific skepticism.',
      ar: 'يتقاطع مع أصول التربية الحديثة وتنمية المهارات والنقد العلمي للخرافات.',
    },
    scholarlyInterpretation: {
      ml: 'യുനെസ്കോ (UNESCO) പ്രസിദ്ധീകരണങ്ങളിൽ അബ്ദുസ്സലാം ശദ്ദാദി ഈ അധ്യായത്തെ മധ്യകാല ഇസ്ലാമിക വിദ്യാഭ്യാസ ചിന്തയിലെ ഏറ്റവും പ്രായോഗികവും മാനവികവുമായ രേഖയായി വിലയിരുത്തുന്നു.',
      en: 'Assessed by Abdesselam Cheddadi (UNESCO, 1994) as one of the most humane and methodologically coherent pedagogical treatises of the medieval era.',
      ar: 'وصفه عبد السلام شدادي في دراسة اليونسكو بأنه من أكثر النصوص التربوية إنسانية ومنهجية في التراث.',
    },
    references: [
      {
        citation: 'Cheddadi, Abdesselam (1994). "Ibn Khaldun (1332–1406)", UNESCO Prospects.',
        sourceType: 'Journal Article',
        access: 'open',
        url: 'https://unesdoc.unesco.org/ark:/48223/pf0000103468',
      },
      {
        citation: 'Ibn Khaldun, The Muqaddimah, Vol. 3 (Internet Archive).',
        sourceType: 'Primary Source',
        access: 'open',
        url: 'https://archive.org/details/muqaddimahintrod0001ibnk',
      },
    ],
  },
];
