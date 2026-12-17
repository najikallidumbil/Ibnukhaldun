import { ContemporaryThinker } from '../../types/content';

export const contemporaryAreas = [
  {
    id: 'rel-sociology',
    title: { ml: 'ആധുനിക സാമൂഹ്യശാസ്ത്രം & സാമൂഹിക ഐക്യം', en: 'Modern Sociology & Social Cohesion', ar: 'علم الاجتماع الحديث والتماسك الاجتماعي' },
    summary: {
      ml: 'ധ്രുവീകരിക്കപ്പെട്ട ആധുനിക സമൂഹങ്ങളിൽ സാമൂഹിക ഐക്യം (Social Cohesion) എങ്ങനെ രാഷ്ട്രീയ സ്ഥിരതയെ നിർണ്ണയിക്കുന്നു എന്ന് മനസ്സിലാക്കാൻ അസ്വബിയ്യ സിദ്ധാന്തം സഹായിക്കുന്നു.',
      en: 'Asabiyyah illuminates how trust, civic solidarity, and social capital sustain or fracture modern democracies and institutions.',
      ar: 'يساعد مفهوم العصبية على فهم دور التماسك الاجتماعي والثقة المدنية في استقرار المجتمعات الحديثة.',
    },
  },
  {
    id: 'rel-economics',
    title: { ml: 'നികുതി നയവും സാമ്പത്തിക വളർച്ചയും', en: 'Taxation Policy & Economic Development', ar: 'السياسة الضريبية والتنمية الاقتصادية' },
    summary: {
      ml: 'മിതമായ നികുതിയും സർക്കാർ ചെലവും വിപണിയെ എങ്ങനെ ഉത്തേജിപ്പിക്കുന്നു എന്ന അദ്ദേഹത്തിന്റെ വിശകലനം ആധുനിക ധനനയങ്ങളിൽ ഇന്നും ചർച്ച ചെയ്യപ്പെടുന്നു.',
      en: 'His analysis of tax rates, productive incentives, labor value, and public expenditure remains central to fiscal policy debates.',
      ar: 'تظل تحليلاته حول اعتدال الضرائب وقيمة العمل والإنفاق العام حاضرة في نقاشات السياسة المالية المعاصرة.',
    },
  },
  {
    id: 'rel-governance',
    title: { ml: 'ഭരണകൂട അസ്ഥിരതയും സദ്ഭരണവും', en: 'Political Instability & Good Governance', ar: 'عدم الاستقرار السياسي والحوكمة الرشيدة' },
    summary: {
      ml: '"അനീതി നാഗരികതയുടെ നാശത്തിന് കാരണമാകുന്നു" എന്ന തത്ത്വം അഴിമതിക്കും സ്വേച്ഛാധിപത്യത്തിനും എതിരായ ശക്തമായ മുന്നറിയിപ്പാണ്.',
      en: 'His maxim "Injustice brings about the ruin of civilization" directly addresses corruption, weak rule of law, and institutional decay.',
      ar: 'تؤكد قاعدته «الظلم مؤذن بخراب العمران» على خطورة الفساد وغياب سيادة القانون في العصر الحديث.',
    },
  },
  {
    id: 'rel-education',
    title: { ml: 'ആധുനിക വിദ്യാഭ്യാസവും നഗരവൽക്കരണവും', en: 'Education & Urbanization Studies', ar: 'التعليم الحديث ودراسات التحضر' },
    summary: {
      ml: 'ശിശുസൗഹൃദ വിദ്യാഭ്യാസം, വിമർശനാത്മക ചിന്ത, മെഗാസിറ്റികളുടെ വളർച്ചയും പരിസ്ഥിതി വെല്ലുവിളികളും മനസ്സിലാക്കാൻ അദ്ദേഹത്തിന്റെ നിരീക്ഷണങ്ങൾ പ്രസക്തമാണ്.',
      en: 'His humane, gradual pedagogy and observations on urban density, specialization, and environmental strain speak directly to 21st-century cities and schools.',
      ar: 'تتلاقى رؤيته التربوية الرفيقة ودراسته للعمران الحضري مع تحديات المدارس والمدن الكبرى المعاصرة.',
    },
  },
];

export const thinkerComparisons: ContemporaryThinker[] = [
  {
    id: 'adam-smith',
    name: 'Adam Smith',
    era: '1723–1790',
    field: { ml: 'ക്ലാസിക്കൽ സാമ്പത്തിക ശാസ്ത്രം', en: 'Classical Economics', ar: 'الاقتصاد الكلاسيكي' },
    similarities: {
      ml: 'തൊഴിൽ വിഭജനം (Division of Labor), വിതരണവും ആവശ്യകതയും, അമിത സർക്കാർ ഇടപെടലിനോടുള്ള വിമർശനം.',
      en: 'Both emphasized the division of labor as the engine of productivity, supply and demand, and the harm of state monopolies.',
      ar: 'اتفقا على أن تقسيم العمل أساس الإنتاجية، وعلى أهمية العرض والطلب وخطر الاحتكار.',
    },
    differences: {
      ml: 'സ്മിത്ത് വ്യക്തിഗത സ്വാർത്ഥതാല്പര്യത്തിൽ (Invisible Hand) ശ്രദ്ധ കേന്ദ്രീകരിച്ചപ്പോൾ, ഇബ്നു ഖൽദൂൻ സാമൂഹിക ഐക്യത്തെയും (അസ്വബിയ്യ) നാഗരിക ചക്രത്തെയുമാണ് അടിസ്ഥാനമാക്കിയത്.',
      en: 'Smith grounded markets in individual self-interest and perpetual growth; Ibn Khaldun embedded economics within cyclical social solidarity (Asabiyyah).',
      ar: 'ركز سميث على المصلحة الفردية والنمو المستمر، بينما ربط ابن خلدون الاقتصاد بدورة العمران والعصبية.',
    },
    intellectualInfluence: {
      ml: 'പ്രത്യക്ഷമായ സ്വാധീനം രേഖപ്പെടുത്തിയിട്ടില്ല; സ്മിത്തിന്റെ കാലത്ത് അൽ-മുഖദ്ദിമ യൂറോപ്പിൽ വിവർത്തനം ചെയ്യപ്പെട്ടിരുന്നില്ല.',
      en: 'No documented direct influence; Al-Muqaddimah was not yet translated into English or French during Smith’s lifetime.',
      ar: 'لا يوجد تأثير مباشر موثق؛ إذ لم تكن «المقدمة» مترجمة في أوروبا خلال حياة سميث.',
    },
  },
  {
    id: 'karl-marx',
    name: 'Karl Marx',
    era: '1818–1883',
    field: { ml: 'ചരിത്രപരമായ ഭൗതികവാദം', en: 'Historical Materialism & Political Economy', ar: 'المادية التاريخية والاقتصاد السياسي' },
    similarities: {
      ml: 'സാമ്പത്തിക ഘടകങ്ങൾ ചരിത്രത്തെയും സാമൂഹിക ബന്ധങ്ങളെയും സ്വാധീനിക്കുന്നുവെന്ന തിരിച്ചറിവ്; അധ്വാന-മൂല്യ സിദ്ധാന്തം.',
      en: 'Both recognized that material conditions, modes of production, and human labor shape social structures and historical change.',
      ar: 'أدرك كلاهما أن الظروف المادية وأنماط الإنتاج والعمل البشري تشكّل البنية الاجتماعية وحركة التاريخ.',
    },
    differences: {
      ml: 'മാർക്സ് വർഗ്ഗസമരത്തെയും (Class Struggle) ലീനിയർ പുരോഗതിയെയും മുന്നോട്ടുവെച്ചപ്പോൾ, ഇബ്നു ഖൽദൂൻ ഗോത്ര-രാഷ്ട്രീയ ചക്രങ്ങളിലും ധാർമ്മിക-മത മൂല്യങ്ങളിലും ഊന്നി.',
      en: 'Marx posited linear class struggle culminating in communism; Ibn Khaldun proposed recurring dynastic cycles driven by Asabiyyah and urban luxury.',
      ar: 'تبنى ماركس الصراع الطبقي الخطي، بينما رأى ابن خلدون حركة دائرية للدول تحكمها العصبية والترف.',
    },
    intellectualInfluence: {
      ml: 'നേരിട്ടുള്ള സ്വാധീനം രേഖപ്പെടുത്തിയിട്ടില്ല, എങ്കിലും 20-ാം നൂറ്റാണ്ടിലെ മാർക്സിസ്റ്റ് പണ്ഡിതർ (ഉദാ: ഈവ്സ് ലാക്കോസ്റ്റ്) ഇബ്നു ഖൽദൂനെ ആഴത്തിൽ പഠിച്ചു.',
      en: 'No documented direct influence on Marx, though 20th-century scholars like Yves Lacoste later analyzed Ibn Khaldun alongside historical materialism.',
      ar: 'لا تأثير مباشر موثق على ماركس، لكن باحثين في القرن العشرين قارنوا منهجه بالمادية التاريخية.',
    },
  },
  {
    id: 'max-weber',
    name: 'Max Weber',
    era: '1864–1920',
    field: { ml: 'സാമൂഹ്യശാസ്ത്രവും രാഷ്ട്രീയ അധികാരവും', en: 'Sociology & Authority', ar: 'علم الاجتماع والسلطة' },
    similarities: {
      ml: 'ചരിത്രപരമായ സാമൂഹ്യശാസ്ത്രം, അധികാരത്തിന്റെ സ്വഭാവം, നഗരവൽക്കരണം, മൂല്യങ്ങളും സാമ്പത്തിക ഘടനയും തമ്മിലുള്ള ബന്ധം.',
      en: 'Both practiced comparative historical sociology and analyzed how charisma/solidarity transitions into routinized bureaucracy.',
      ar: 'اشتركا في علم الاجتماع التاريخي المقارن وتحليل تحول السلطة من الكاريزما والتضامن إلى البيروقراطية.',
    },
    differences: {
      ml: 'വെബർ പ്രൊട്ടസ്റ്റന്റ് നൈതികതയും ആധുനിക യുക്തിവൽക്കരണവും പഠിച്ചപ്പോൾ, ഇബ്നു ഖൽദൂൻ മധ്യകാല ഇസ്ലാമിക-ഗോത്ര സമൂഹങ്ങളെയാണ് വിശകലനം ചെയ്തത്.',
      en: 'Weber focused on modern rationalization and Western capitalism; Ibn Khaldun focused on agrarian/pastoral empires.',
      ar: 'ركّز فيبر على العقلنة الحديثة والرأسمالية، بينما درس ابن خلدون إمبراطوريات ما قبل الحداثة.',
    },
    intellectualInfluence: {
      ml: 'വെബറിന്റെ കാലത്ത് അൽ-മുഖദ്ദിമയുടെ ഫ്രഞ്ച് വിവർത്തനം (de Slane, 1863) ലഭ്യമായിരുന്നുവെങ്കിലും വെബർ ഇബ്നു ഖൽദൂനെ നേരിട്ട് ഉദ്ധരിച്ചിട്ടില്ല.',
      en: 'Though de Slane’s French translation (1863) existed, Weber does not cite Ibn Khaldun directly.',
      ar: 'رغم توفر الترجمة الفرنسية للمقدمة (١٨٦٣م)، لا توجد إحالة مباشرة لابن خلدون في أعمال فيبر.',
    },
  },
  {
    id: 'emile-durkheim',
    name: 'Émile Durkheim',
    era: '1858–1917',
    field: { ml: 'സാമൂഹിക ഐക്യ സിദ്ധാന്തം', en: 'Sociology & Social Solidarity', ar: 'علم الاجتماع والتضامن' },
    similarities: {
      ml: 'ഡർഖൈമിന്റെ "മെക്കാനിക്കൽ സോളിഡാരിറ്റി"യും "ഓർഗാനിക് സോളിഡാരിറ്റി"യും ഇബ്നു ഖൽദൂന്റെ "ബദവി" - "ഹളരി" സമൂഹ വിഭജനവുമായി ശ്രദ്ധേയമായി സാമ്യപ്പെടുന്നു.',
      en: 'Durkheim’s Mechanical vs. Organic Solidarity closely parallels Ibn Khaldun’s Badawi (kinship cohesion) vs. Hadari (complex division of labor).',
      ar: 'يتشابه تمييز دوركايم بين التضامن الآلي والعضوي مع ثنائية البداوة والحضارة عند ابن خلدون.',
    },
    differences: {
      ml: 'ഡർഖൈം ആധുനിക വ്യാവസായിക സമൂഹത്തിലെ സാമൂഹിക വസ്തുതകളെ (Social Facts) കേന്ദ്രീകരിച്ചപ്പോൾ ഇബ്നു ഖൽദൂൻ രാഷ്ട്രീയ ചക്രങ്ങളിൽ ഊന്നി.',
      en: 'Durkheim emphasized industrial social facts and anomie; Ibn Khaldun tied solidarity to state formation and dynastic cycles.',
      ar: 'اهتم دوركايم بالظواهر الاجتماعية الصناعية، بينما ربط ابن خلدون التضامن بنشأة الدولة وسقوطها.',
    },
    intellectualInfluence: {
      ml: 'ഇബ്നു ഖൽദൂനെക്കുറിച്ച് ഡർഖൈമിന് അറിവുണ്ടായിരുന്നോ എന്നതിൽ പണ്ഡിതർക്കിടയിൽ വ്യക്തമായ തെളിവുകളില്ല; ഇരുവരും സ്വതന്ത്രമായി സമാന നിഗമനങ്ങളിലെത്തി.',
      en: 'No confirmed direct influence, though French Orientalist translations circulated in Paris during Durkheim’s career.',
      ar: 'لا يوجد دليل قاطع على تأثير مباشر، رغم انتشار الترجمة الفرنسية في باريس آنذاك.',
    },
  },
  {
    id: 'auguste-comte',
    name: 'Auguste Comte',
    era: '1798–1857',
    field: { ml: 'സാമൂഹ്യശാസ്ത്രത്തിന്റെ ആധുനിക നാമകരണം', en: 'Positivism & Sociology', ar: 'الوضعية وعلم الاجتماع' },
    similarities: {
      ml: 'മനുഷ്യ സമൂഹത്തെ പ്രകൃതിശാസ്ത്രം പോലെ നിയമങ്ങളാൽ നിയന്ത്രിക്കപ്പെടുന്ന ഒരു സ്വതന്ത്ര ശാസ്ത്രമായി പഠിക്കണമെന്ന കാഴ്ചപ്പാട്.',
      en: 'Both championed a dedicated empirical science of human society governed by discoverable laws.',
      ar: 'دعا كلاهما إلى تأسيس علم مستقل لدراسة المجتمع البشري وفق قوانين موضوعية.',
    },
    differences: {
      ml: 'കോംതെ "സോഷ്യോളജി" എന്ന പദം രൂപീകരിക്കുന്നതിന് 450 വർഷം മുമ്പ് തന്നെ ഇബ്നു ഖൽദൂൻ "ഇൽമുൽ ഉംറാൻ" സ്ഥാപിച്ചു.',
      en: 'Ibn Khaldun established Ilm al-Umran roughly 450 years before Comte coined "sociology," without Comte’s rigid three-stage positivism.',
      ar: 'أسس ابن خلدون علم العمران قبل صياغة كونت لمصطلح «السوسيولوجيا» بنحو ٤٥٠ عاماً.',
    },
    intellectualInfluence: {
      ml: 'നേരിട്ടുള്ള സ്വാധീനം സ്ഥിരീകരിക്കപ്പെട്ടിട്ടില്ല.',
      en: 'No documented direct influence.',
      ar: 'لا يوجد تأثير مباشر موثق.',
    },
  },
  {
    id: 'arnold-toynbee',
    name: 'Arnold J. Toynbee',
    era: '1889–1975',
    field: { ml: 'നാഗരികതാ പഠനങ്ങൾ', en: 'Comparative Civilization Studies', ar: 'دراسات الحضارات المقارنة' },
    similarities: {
      ml: 'നാഗരികതകളുടെ ഉത്ഥാനപതനങ്ങളെ (Challenge and Response) താരതമ്യപരമായി പഠിച്ചു.',
      en: 'Shared focus on the comparative rise, flourishing, and breakdown of entire civilizations.',
      ar: 'اهتما بالدراسة المقارنة لصعود الحضارات وازدهارها وتفككها.',
    },
    differences: {
      ml: 'ടോയ്ൻബി ആഗോള-മത നാഗരികതകളെ (20+ നാഗരികതകൾ) പഠിച്ചപ്പോൾ, ഇബ്നു ഖൽദൂൻ പ്രധാനമായും ഇസ്ലാമിക-മെഡിറ്ററേനിയൻ ലോകത്തെയാണ് വിശകലനം ചെയ്തത്.',
      en: 'Toynbee surveyed over twenty world civilizations; Ibn Khaldun focused primarily on Islamic and Mediterranean history.',
      ar: 'درس توينبي أكثر من عشرين حضارة عالمية، بينما ركز ابن خلدون على التاريخ الإسلامي والمتوسطي.',
    },
    intellectualInfluence: {
      ml: 'വ്യക്തമായ സ്വാധീനം: അൽ-മുഖദ്ദിമയെ "എക്കാലത്തെയും ഏതൊരു മനസ്സും സൃഷ്ടിച്ചതിൽ വെച്ച് ഏറ്റവും മഹത്തായ ചരിത്രതത്ത്വചിന്താ കൃതി" എന്ന് ടോയ്ൻബി പ്രശംസിച്ചു.',
      en: 'Documented direct admiration: Toynbee famously called Al-Muqaddimah "undoubtedly the greatest work of its kind that has ever yet been created by any mind in any time or place."',
      ar: 'تأثير وإعجاب صريح وموثق؛ فقد وصف توينبي «المقدمة» بأنها أعظم عمل في فلسفة التاريخ أبدعه عقل بشري.',
    },
  },
  {
    id: 'arthur-laffer',
    name: 'Arthur Laffer',
    era: 'b. 1940',
    field: { ml: 'സപ്ലൈ-സൈഡ് ഇക്കണോമിക്സ്', en: 'Supply-Side Economics', ar: 'اقتصاد جانب العرض' },
    similarities: {
      ml: 'നികുതി നിരക്കും മൊത്തം നികുതി വരുമാനവും തമ്മിലുള്ള വക്രബന്ധം (മിതമായ നികുതി കൂടുതൽ വരുമാനം നൽകുന്നു).',
      en: 'Both articulated the inverted-U relationship between tax rates and total government tax revenue.',
      ar: 'توصلا إلى العلاقة العكسية بين الإفراط في الضرائب وإجمالي حصيلة الدولة.',
    },
    differences: {
      ml: 'ലാഫർ ആധുനിക ഗണിത-സാമ്പത്തിക മാതൃകകളിൽ ശ്രദ്ധിച്ചപ്പോൾ, ഇബ്നു ഖൽദൂൻ അതിനെ രാഷ്ട്രീയ ചക്രങ്ങളുമായി ബന്ധിപ്പിച്ചു.',
      en: 'Laffer framed it for modern fiscal policy; Ibn Khaldun integrated it into a broader sociological theory of dynastic decay.',
      ar: 'صاغها لافر ضمن السياسة المالية الحديثة، بينما ربطها ابن خلدون بدورة الدولة العمرانية.',
    },
    intellectualInfluence: {
      ml: 'രേഖപ്പെടുത്തിയ ബൗദ്ധിക കടപ്പാട്: "ലാഫർ കർവ്" താൻ കണ്ടുപിടിച്ചതല്ലെന്നും 14-ാം നൂറ്റാണ്ടിൽ ഇബ്നു ഖൽദൂൻ ഇത് വ്യക്തമായി വിവരിച്ചിട്ടുണ്ടെന്നും ആർതർ ലാഫർ പരസ്യമായി സമ്മതിച്ചിട്ടുണ്ട്.',
      en: 'Documented acknowledgment: Arthur Laffer explicitly credited Ibn Khaldun (alongside Keynes) in his 2004 essay "The Laffer Curve: Past, Present, and Future," noting he did not invent the concept.',
      ar: 'اعتراف موثق: أقرّ آرثر لافر صراحة في مقالاته بأن ابن خلدون سبقه إلى هذه النظرية في القرن الرابع عشر.',
    },
  },
];
