import { FaqItem, Flashcard, GlossaryTerm, QuizQuestion } from '../../types/content';

export const flashcardsData: Flashcard[] = [
  {
    id: 'fc-1',
    arabicTerm: 'العصبية',
    front: { ml: 'എന്താണ് "അസ്വബിയ്യ" (Asabiyyah)?', en: 'What is Asabiyyah?', ar: 'ما هي العصبية عند ابن خلدون؟' },
    back: {
      ml: 'ഒരു സമൂഹത്തെയോ ഗോത്രത്തെയോ ഒന്നിപ്പിച്ചു നിർത്തുന്ന കൂട്ടായ്മയുടെയും പരസ്പര സംരക്ഷണത്തിന്റെയും സാമൂഹിക ഐക്യബോധം.',
      en: 'Social cohesion, group solidarity, and mutual loyalty that empowers a community to establish and defend political authority.',
      ar: 'التلاحم الجماعي والتضامن الاجتماعي الذي يمكّن الجماعة من التناصر وبناء الدولة.',
    },
  },
  {
    id: 'fc-2',
    arabicTerm: 'علم العمران',
    front: { ml: 'എന്താണ് "ഇൽമുൽ ഉംറാൻ" (Ilm al-Umran)?', en: 'What is Ilm al-Umran?', ar: 'ما هو علم العمران البشري؟' },
    back: {
      ml: 'മനുഷ്യ സമൂഹത്തെയും നാഗരികതയുടെ നിയമങ്ങളെയും ശാസ്ത്രീയമായി പഠിക്കുന്നതിന് ഇബ്നു ഖൽദൂൻ രൂപം നൽകിയ പുതിയ ശാസ്ത്രം (സാമൂഹ്യശാസ്ത്രത്തിന്റെ മുൻഗാമി).',
      en: 'The science of human civilization and social organization founded by Ibn Khaldun in Al-Muqaddimah.',
      ar: 'العلم المستقل الذي أسسه ابن خلدون لدراسة القوانين الموضوعية للمجتمع البشري والحضارة.',
    },
  },
  {
    id: 'fc-3',
    arabicTerm: 'المقدمة',
    front: { ml: 'അൽ-മുഖദ്ദിമ എവിടെ വെച്ചാണ് രചിക്കപ്പെട്ടത്?', en: 'Where was Al-Muqaddimah first drafted?', ar: 'أين أُلّفت المسودة الأولى للمقدمة؟' },
    back: {
      ml: '1377-ൽ അൾജീരിയയിലെ ഖൽഅത്ത് ഇബ്നു സലാമ കോട്ടയിൽ വെച്ച് വെറും 5 മാസം കൊണ്ട് രചിച്ചു.',
      en: 'At Qal’at Ibn Salama (western Algeria) in 1377, completed in a five-month burst of writing.',
      ar: 'في قلعة ابن سلامة بالجزائر عام ١٣٧٧م، وأُنجزت مسودتها الأولى في خمسة أشهر.',
    },
  },
  {
    id: 'fc-4',
    arabicTerm: 'التدرج في التعليم',
    front: { ml: 'വിദ്യാഭ്യാസത്തിൽ "തദ്രീജ്" (Tadrij) എന്നാൽ എന്ത്?', en: 'What is Tadrij in Ibn Khaldun’s pedagogy?', ar: 'ما المقصود بالتدرج التعليمي؟' },
    back: {
      ml: 'ലളിതമായ ആമുഖത്തിൽ നിന്ന് ഘട്ടം ഘട്ടമായി ആഴത്തിലുള്ള അറിവിലേക്ക് വിദ്യാർത്ഥിയെ നയിക്കുന്ന മൂന്ന് ഘട്ടങ്ങളുള്ള അധ്യാപന രീതി.',
      en: 'A three-stage gradual teaching method moving from simple overview to detailed explanation and full mastery.',
      ar: 'منهج تعليمي يقوم على نقل المتعلم في ثلاث مراحل من الإجمال البسيط إلى التعمق والتمكن.',
    },
  },
  {
    id: 'fc-5',
    arabicTerm: 'قانون الجباية',
    front: { ml: 'നികുതിയും വരുമാനവും തമ്മിലുള്ള ഇബ്നു ഖൽദൂന്റെ നിയമം എന്താണ്?', en: 'What is Ibn Khaldun’s taxation principle?', ar: 'ما قاعدة ابن خلدون في الجباية والضرائب؟' },
    back: {
      ml: 'രാജ്യത്തിന്റെ തുടക്കത്തിൽ കുറഞ്ഞ നികുതി നിരക്കിൽ കൂടുതൽ വരുമാനം ലഭിക്കുന്നു; അമിത നികുതി ചുമത്തുമ്പോൾ ഉൽപ്പാദനം നശിക്കുകയും വരുമാനം കുറയുകയും ചെയ്യുന്നു.',
      en: 'Low tax rates stimulate enterprise and yield high total revenue; excessive taxes discourage work and shrink state revenue.',
      ar: 'الضرائب المعتدلة تنشط الإنتاج وتزيد الإيرادات، بينما الضرائب المفرطة تقتل الحافز وتقلص الحصيلة.',
    },
  },
  {
    id: 'fc-6',
    arabicTerm: 'العمران البدوي والحضري',
    front: { ml: 'ബദവിയും ഹളരിയും തമ്മിലുള്ള വ്യത്യാസം എന്ത്?', en: 'What distinguishes Badawi from Hadari civilization?', ar: 'ما الفرق بين العمران البدوي والعمران الحضري؟' },
    back: {
      ml: 'ബദവി (ഗ്രാമീണ/നാടോടി) സമൂഹം അടിസ്ഥാന ആവശ്യങ്ങളിലും ശക്തമായ കൂട്ടായ്മയിലും ജീവിക്കുന്നു; ഹളരി (നഗര) സമൂഹത്തിൽ തൊഴിൽ വിഭജനവും കലയും ശാസ്ത്രവും ആഡംബരവും വളരുന്നു.',
      en: 'Badawi (rural/nomadic) life centers on necessities and strong solidarity; Hadari (sedentary urban) life develops division of labor, crafts, sciences, and luxury.',
      ar: 'العمران البدوي يقتصر على الضروري ويتميز بقوة العصبية، بينما العمران الحضري يزدهر فيه تقسيم العمل والعلوم والترف.',
    },
  },
  {
    id: 'fc-7',
    arabicTerm: 'الظلم مؤذن بخراب العمران',
    front: { ml: 'ഭരണനീതിയെക്കുറിച്ചുള്ള ഇബ്നു ഖൽദൂന്റെ പ്രസിദ്ധ വാക്യം എന്ത്?', en: 'What is Ibn Khaldun’s famous maxim on injustice?', ar: 'ما معنى قاعدة «الظلم مؤذن بخراب العمران»؟' },
    back: {
      ml: 'അനീതിയും സ്വത്ത് അപഹരണവും ജനങ്ങളുടെ അധ്വാനോത്സാഹം നശിപ്പിക്കുകയും നാഗരികതയുടെ തകർച്ചയ്ക്ക് വഴിയൊരുക്കുകയും ചെയ്യുന്നു.',
      en: 'Injustice—especially confiscation of property and forced labor—destroys economic incentive and leads directly to the ruin of civilization.',
      ar: 'الظلم ومصادرة الأموال يقتلان حافز العمل والإنتاج، مما يؤدي حتماً إلى انهيار العمران.',
    },
  },
  {
    id: 'fc-8',
    arabicTerm: 'ظاهر التاريخ وباطنه',
    front: { ml: 'ചരിത്രത്തിന്റെ "ളാഹിറും" "ബാത്വിനും" എന്താണ്?', en: 'What are the outer (Zahir) and inner (Batin) dimensions of history?', ar: 'ما الفرق بين ظاهر التاريخ وباطنه؟' },
    back: {
      ml: 'ളാഹിർ എന്നത് സംഭവങ്ങളുടെയും രാജവംശങ്ങളുടെയും ബാഹ്യ വിവരണമാണ്; ബാത്വിൻ എന്നത് സംഭവങ്ങളുടെ സാമൂഹികവും സാമ്പത്തികവുമായ കാരണങ്ങളുടെ ശാസ്ത്രീയ അന്വേഷണമാണ്.',
      en: 'Zahir is the surface chronicle of events and dynasties; Batin is the critical, causal investigation of social and economic laws.',
      ar: 'الظاهر هو مجرد سرد الأخبار، أما الباطن فهو التحقيق والتعليل لأسباب الوقائع وطبائع العمران.',
    },
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      ml: 'ഇബ്നു ഖൽദൂൻ ഏത് വർഷമാണ് ടുണീസിൽ ജനിച്ചത്?',
      en: 'In what year was Ibn Khaldun born in Tunis?',
      ar: 'في أي عام وُلد ابن خلدون في تونس؟',
    },
    options: [
      { ml: '1332', en: '1332', ar: '١٣٣٢ م' },
      { ml: '1377', en: '1377', ar: '١٣٧٧ م' },
      { ml: '1406', en: '1406', ar: '١٤٠٦ م' },
      { ml: '1295', en: '1295', ar: '١٢٩٥ م' },
    ],
    correctIndex: 0,
    explanation: {
      ml: 'ഇബ്നു ഖൽദൂൻ 1332 മെയ് 27-ന് (ഹിജ്‌റ 732 റമദാൻ 1) ടുണീസിൽ ജനിച്ചു.',
      en: 'Ibn Khaldun was born on May 27, 1332 (1 Ramadan 732 AH) in Tunis.',
      ar: 'وُلد ابن خلدون في ٢٧ مايو ١٣٣٢م (غرة رمضان ٧٣٢ هـ) في تونس.',
    },
  },
  {
    id: 'q2',
    question: {
      ml: '1401-ൽ ഡമാസ്കസ് ഉപരോധത്തിനിടെ ഇബ്നു ഖൽദൂൻ കൂടിക്കാഴ്ച നടത്തിയ വിഖ്യാത ജേതാവ് ആരായിരുന്നു?',
      en: 'Which famous conqueror did Ibn Khaldun meet outside besieged Damascus in 1401?',
      ar: 'من القائد الفاتح الذي التقاه ابن خلدون خارج أسوار دمشق عام ١٤٠١م؟',
    },
    options: [
      { ml: 'ചെങ്കിസ് ഖാൻ', en: 'Genghis Khan', ar: 'جنكيز خان' },
      { ml: 'തൈമൂർ (Tamerlane)', en: 'Timur (Tamerlane)', ar: 'تيمورلنك' },
      { ml: 'സുൽത്താൻ ബർഖൂഖ്', en: 'Sultan Barquq', ar: 'السلطان برقوق' },
      { ml: 'പെദ്രോ ഒന്നാമൻ', en: 'King Pedro I', ar: 'بطرس الأول' },
    ],
    correctIndex: 1,
    explanation: {
      ml: '1401 ജനുവരിയിൽ ഡമാസ്കസ് കോട്ടമതിലിൽ നിന്ന് കയറിൽ താഴെയിറങ്ങി ഇബ്നു ഖൽദൂൻ തൈമൂറുമായി 35 ദിവസം ചർച്ച നടത്തി.',
      en: 'In January 1401, Ibn Khaldun was lowered over the Damascus walls and spent ~35 days conversing with Timur.',
      ar: 'في يناير ١٤٠١م دُلّي من فوق أسوار دمشق والتقى بتيمورلنك لمدة ٣٥ يوماً.',
    },
  },
  {
    id: 'q3',
    question: {
      ml: 'ഇബ്നു ഖൽദൂന്റെ അഭിപ്രായത്തിൽ ഒരു രാജവംശത്തിന്റെ സാധാരണ ആയുസ്സ് എത്ര തലമുറകളാണ്?',
      en: 'According to Ibn Khaldun, how many generations does a typical dynasty last?',
      ar: 'كم جيلاً يستغرق العمر الطبيعي للدولة عند ابن خلدون غالباً؟',
    },
    options: [
      { ml: '1 തലമുറ', en: '1 generation', ar: 'جيل واحد' },
      { ml: '3 മുതൽ 4 തലമുറകൾ', en: '3 to 4 generations', ar: '٣ إلى ٤ أجيال' },
      { ml: '10 തലമുറകൾ', en: '10 generations', ar: '١٠ أجيال' },
      { ml: 'അനന്തകാലം', en: 'Indefinitely', ar: 'إلى الأبد' },
    ],
    correctIndex: 1,
    explanation: {
      ml: 'സാമൂഹിക ഐക്യവും (അസ്വബിയ്യ) ആഡംബരവും തമ്മിലുള്ള സംഘർഷത്തിൽ ഒരു രാജവംശം സാധാരണയായി 3 മുതൽ 4 തലമുറകൾ (ഏകദേശം 120 വർഷം) നിലനിൽക്കുന്നു.',
      en: 'A dynasty typically lasts three to four generations (~120 years) as founding solidarity erodes into urban luxury.',
      ar: 'تستمر الدولة غالباً ثلاثة إلى أربعة أجيال (نحو ١٢٠ عاماً) حتى يستهلك الترف عصبيتها.',
    },
  },
  {
    id: 'q4',
    question: {
      ml: 'ചെറിയ കുട്ടികളോട് കഠിനമായ ശിക്ഷ ഉപയോഗിക്കുന്നതിനെക്കുറിച്ച് ഇബ്നു ഖൽദൂൻ എന്താണ് അഭിപ്രായപ്പെട്ടത്?',
      en: 'What was Ibn Khaldun’s view on harsh physical punishment of students?',
      ar: 'ما موقف ابن خلدون من الشدة والعقاب القاسي على المتعلمين؟',
    },
    options: [
      { ml: 'അത് അനിവാര്യമാണ്', en: 'It is strictly necessary', ar: 'ضروري للانضباط' },
      { ml: 'അത് ദോഷകരവും കപടത വളർത്തുന്നതുമാണ്', en: 'It is harmful and breeds deceit and timidity', ar: 'مضرة بهم وتدفعهم إلى الكذب والخمول' },
      { ml: 'ഗണിതത്തിന് മാത്രം നല്ലതാണ്', en: 'Only useful for mathematics', ar: 'مفيد في الرياضيات فقط' },
      { ml: 'അദ്ദേഹം അതിനെക്കുറിച്ച് എഴുതിയിട്ടില്ല', en: 'He never wrote about it', ar: 'لم يكتب في هذا الموضوع' },
    ],
    correctIndex: 1,
    explanation: {
      ml: 'കഠിന ശിക്ഷ വിദ്യാർത്ഥികളുടെ ആത്മവീര്യം തകർക്കുമെന്നും ഭയത്താൽ കള്ളത്തരം പറയാൻ പ്രേരിപ്പിക്കുമെന്നും അൽ-മുഖദ്ദിമയിൽ അദ്ദേഹം വ്യക്തമാക്കി.',
      en: 'In Book VI of Al-Muqaddimah, he dedicated a chapter arguing that severity harms students and destroys their spirit.',
      ar: 'أفرد فصلاً في المقدمة بعنوان «إن الشدة على المتعلمين مضرة بهم».',
    },
  },
  {
    id: 'q5',
    question: {
      ml: 'ഏത് ആധുനിക സാമ്പത്തിക ശാസ്ത്രജ്ഞനാണ് തന്റെ നികുതി വക്രത്തിന് ഇബ്നു ഖൽദൂന്റെ ആശയത്തോട് പരസ്യമായി കടപ്പാട് രേഖപ്പെടുത്തിയത്?',
      en: 'Which modern economist publicly credited Ibn Khaldun for articulating the tax rate–revenue curve?',
      ar: 'أي اقتصادي معاصر اعترف صراحة بسبق ابن خلدون في العلاقة بين الضريبة والإيرادات؟',
    },
    options: [
      { ml: 'ആർതർ ലാഫർ', en: 'Arthur Laffer', ar: 'آرثر لافر' },
      { ml: 'ജോൺ മെയ്നാർഡ് കെയ്ൻസ്', en: 'John Maynard Keynes', ar: 'جون ماينارد كينز' },
      { ml: 'മിൽട്ടൺ ഫ്രീഡ്മാൻ', en: 'Milton Friedman', ar: 'ميلتون فريدمان' },
      { ml: 'തോമസ് പിക്കറ്റി', en: 'Thomas Piketty', ar: 'توماس بيكيتي' },
    ],
    correctIndex: 0,
    explanation: {
      ml: 'ആർതർ ലാഫർ തന്റെ പ്രബന്ധത്തിൽ ഇബ്നു ഖൽദൂനെ ഉദ്ധരിച്ചുകൊണ്ട്, നികുതിയും വരുമാനവും തമ്മിലുള്ള ബന്ധം 14-ാം നൂറ്റാണ്ടിൽ തന്നെ അദ്ദേഹം വിശദീകരിച്ചിരുന്നുവെന്ന് വ്യക്തമാക്കി.',
      en: 'Arthur Laffer explicitly cited Ibn Khaldun in his 2004 essay on the Laffer Curve.',
      ar: 'استشهد آرثر لافر بابن خلدون صراحة في مقالته حول منحنى لافر عام ٢٠٠٤.',
    },
  },
  {
    id: 'q6',
    question: {
      ml: 'തത്ത്വചിന്തയിലും തർക്കശാസ്ത്രത്തിലും ഇബ്നു ഖൽദൂന്റെ ഏറ്റവും പ്രധാനപ്പെട്ട ഗുരു ആരായിരുന്നു?',
      en: 'Who was Ibn Khaldun’s foremost teacher in logic, mathematics, and philosophy?',
      ar: 'من كان أبرز شيوخ ابن خلدون في المنطق والرياضيات والفلسفة؟',
    },
    options: [
      { ml: 'മുഹമ്മദ് ഇബ്നു ഇബ്രാഹിം അൽ-ആബിലി', en: 'Muhammad ibn Ibrahim al-Abili', ar: 'محمد بن إبراهيم الآبلي' },
      { ml: 'ഇബ്നു സീന', en: 'Ibn Sina', ar: 'ابن سينا' },
      { ml: 'അൽ-ഗസ്സാലി', en: 'Al-Ghazali', ar: 'الغزالي' },
      { ml: 'അൽ-ബിറൂനി', en: 'Al-Biruni', ar: 'البيروني' },
    ],
    correctIndex: 0,
    explanation: {
      ml: '1347-ൽ ടുണീസിൽ എത്തിയ പ്രശസ്ത പണ്ഡിതൻ അൽ-ആബിലിയാണ് ഇബ്നു ഖൽദൂനെ തർക്കശാസ്ത്രവും ഗണിതവും തത്ത്വചിന്തയും പഠിപ്പിച്ചത്.',
      en: 'Al-Abili mentored Ibn Khaldun in Tunis for three years after 1347.',
      ar: 'تتلمذ ابن خلدون في تونس على يد العلامة محمد بن إبراهيم الآبلي.',
    },
  },
  {
    id: 'q7',
    question: {
      ml: 'ഈജിപ്തിൽ ഇബ്നു ഖൽദൂൻ ഏത് ഉന്നത ന്യായാധിപ പദവിയാണ് ആറ് തവണ വഹിച്ചത്?',
      en: 'Which high judicial office did Ibn Khaldun hold six times in Mamluk Cairo?',
      ar: 'ما المنصب القضائي الرفيع الذي تولاه ابن خلدون ست مرات في القاهرة المملوكية؟',
    },
    options: [
      { ml: 'ഹനഫി മുഖ്യ ഖാളി', en: 'Chief Hanafi Judge', ar: 'قاضي قضاة الحنفية' },
      { ml: 'മാലികി മുഖ്യ ന്യായാധിപൻ (ഖാളി അൽ-ഖുളാത്ത്)', en: 'Chief Maliki Judge (Qadi al-Qudat)', ar: 'قاضي قضاة المالكية' },
      { ml: 'സുൽത്താന്റെ സൈനിക മേധാവി', en: 'Commander of the Army', ar: 'قائد الجيش' },
      { ml: 'ട്യൂണിസ് ഗവർണർ', en: 'Governor of Tunis', ar: 'والي تونس' },
    ],
    correctIndex: 1,
    explanation: {
      ml: '1384 മുതൽ 1406 വരെയുള്ള കാലയളവിൽ സുൽത്താൻ ബർഖൂഖും പിൻഗാമികളും അദ്ദേഹത്തെ ആറ് തവണ മാലികി മുഖ്യ ഖാളിയായി നിയമിച്ചു.',
      en: 'Between 1384 and 1406, Ibn Khaldun served six terms as Chief Maliki Judge of Egypt.',
      ar: 'تولى منصب قاضي قضاة المالكية في مصر ست مرات بين عامي ١٣٨٤ و١٤٠٦م.',
    },
  },
  {
    id: 'q8',
    question: {
      ml: 'അൽ-മുഖദ്ദിമയെ "എക്കാലത്തെയും ഏതൊരു മനസ്സും സൃഷ്ടിച്ചതിൽ വെച്ച് ഏറ്റവും മഹത്തായ ചരിത്രതത്ത്വചിന്താ കൃതി" എന്ന് പ്രശംസിച്ച ചരിത്രകാരൻ ആരാണ്?',
      en: 'Which 20th-century historian called Al-Muqaddimah "the greatest work of its kind ever created by any mind in any time or place"?',
      ar: 'من المؤرخ البريطاني الذي وصف «المقدمة» بأنها أعظم عمل في فلسفة التاريخ أبدعه عقل بشري؟',
    },
    options: [
      { ml: 'ആർനോൾഡ് ടോയ്ൻബി', en: 'Arnold J. Toynbee', ar: 'أرنولد توينبي' },
      { ml: 'എഡ്വേർഡ് ഗിബ്ബൺ', en: 'Edward Gibbon', ar: 'إدوارد جيبون' },
      { ml: 'ലിയോപോൾഡ് വോൺ റാങ്കെ', en: 'Leopold von Ranke', ar: 'ليوبولد فون رانكه' },
      { ml: 'ഹെറോഡോട്ടസ്', en: 'Herodotus', ar: 'هيرودوت' },
    ],
    correctIndex: 0,
    explanation: {
      ml: 'ബ്രിട്ടീഷ് ചരിത്രകാരനായ ആർനോൾഡ് ടോയ്ൻബി തന്റെ "എ സ്റ്റഡി ഓഫ് ഹിസ്റ്ററി" എന്ന കൃതിയിലാണ് ഈ പ്രശംസ രേഖപ്പെടുത്തിയത്.',
      en: 'British historian Arnold J. Toynbee wrote this famous tribute in A Study of History.',
      ar: 'أشاد المؤرخ أرنولد توينبي بمقدمة ابن خلدون في موسوعته «دراسة للتاريخ».',
    },
  },
];

export const faqData: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      ml: 'എന്തുകൊണ്ടാണ് ഇബ്നു ഖൽദൂനെ "സാമൂഹ്യശാസ്ത്രത്തിന്റെ പിതാവ്" എന്ന് വിളിക്കുന്നത്?',
      en: 'Why is Ibn Khaldun called a pioneer of sociology?',
      ar: 'لماذا يُلقب ابن خلدون بمؤسس علم الاجتماع؟',
    },
    answer: {
      ml: 'മനുഷ്യ സമൂഹത്തെയും അതിന്റെ മാറ്റങ്ങളെയും ദൈവശാസ്ത്രപരമായോ സാഹിത്യപരമായോ മാത്രം കാണാതെ, കാരണ-കാര്യ ബന്ധങ്ങളുള്ള ഒരു സ്വതന്ത്ര ശാസ്ത്രമായി (ഇൽമുൽ ഉംറാൻ) 1377-ൽ തന്നെ അദ്ദേഹം പഠിച്ചതുകൊണ്ടാണ്.',
      en: 'Because in 1377 he systematically defined Ilm al-Umran (the science of human society) as an independent discipline governed by observable social, economic, and geographic laws—centuries before modern sociology.',
      ar: 'لأنه أسس في عام ١٣٧٧م «علم العمران البشري» كعلم مستقل يدرس القوانين الموضوعية التي تحكم الاجتماع الإنساني وتطوره.',
    },
  },
  {
    id: 'faq-2',
    question: {
      ml: 'ഈ വെബ്സൈറ്റിലെ ഇബ്നു ഖൽദൂന്റെ ചിത്രം യഥാർത്ഥ ഫോട്ടോയാണോ?',
      en: 'Is the portrait of Ibn Khaldun on this website a real historical photograph?',
      ar: 'هل صورة ابن خلدون في هذه الموسوعة صورة تاريخية حقيقية؟',
    },
    answer: {
      ml: 'അല്ല. ഇബ്നു ഖൽദൂൻ ജീവിച്ചിരുന്ന 14-ാം നൂറ്റാണ്ടിൽ ക്യാമറയോ സമകാലിക ഛായാചിത്രമോ ഉണ്ടായിരുന്നില്ല. ചരിത്രപരമായ വസ്ത്രധാരണവും സാംസ്കാരിക പശ്ചാത്തലവും ആധാരമാക്കി തയ്യാറാക്കിയ കലാപരമായ പുനർനിർമ്മാണമാണിത്.',
      en: 'No. No contemporary portraits of Ibn Khaldun survive from the 14th century. The portrait is clearly labelled as a historically inspired artistic reconstruction.',
      ar: 'لا، لم تصلنا صور معاصرة لابن خلدون من القرن الرابع عشر؛ واللوحة المعروضة هي إعادة تصور فنية مستوحاة من الزي والبيئة التاريخية.',
    },
  },
  {
    id: 'faq-3',
    question: {
      ml: 'അൽ-മുഖദ്ദിമ സൗജന്യമായി ഓൺലൈനിൽ വായിക്കാൻ കഴിയുമോ?',
      en: 'Can I read Al-Muqaddimah online for free?',
      ar: 'هل يمكن قراءة «المقدمة» مجاناً عبر الإنترنت؟',
    },
    answer: {
      ml: 'അതെ. ഡിജിറ്റൽ ലൈബ്രറി വിഭാഗത്തിൽ അറബി മൂലകൃതിയുടെ (വിക്കിസോഴ്സ്) ലിങ്കും ഫ്രാൻസ് റോസെന്താലിന്റെ ഇംഗ്ലീഷ് വിവർത്തനത്തിന്റെ (ഇന്റർനെറ്റ് ആർക്കൈവ്) ലിങ്കും നൽകിയിട്ടുണ്ട്.',
      en: 'Yes. Our Digital Library links to verified public-domain Arabic editions on Wikisource and Franz Rosenthal’s complete English translation on Internet Archive.',
      ar: 'نعم، يوفر قسم المكتبة الرقمية روابط موثوقة للنص العربي الكامل على ويكي مصدر والترجمة الإنجليزية على أرشيف الإنترنت.',
    },
  },
];

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'g-asabiyyah',
    term: 'Asabiyyah',
    arabic: 'العصبية',
    transliteration: '‘Aṣabiyyah',
    title: { ml: 'അസ്വബിയ്യ (സാമൂഹിക ഐക്യം)', en: 'Social Cohesion / Group Solidarity', ar: 'العصبية (التضامن الجماعي)' },
    definition: {
      ml: 'കുടുംബ-ഗോത്ര ബന്ധങ്ങളിലൂടെയോ പൊതുലക്ഷ്യങ്ങളിലൂടെയോ രൂപപ്പെടുന്ന കൂട്ടായ്മയുടെയും പരസ്പര സംരക്ഷണത്തിന്റെയും ശക്തി.',
      en: 'Group solidarity and mutual loyalty that binds a community together and enables collective political action.',
      ar: 'الرابطة المعنوية والمادية التي توحّد الجماعة وتمنحها القدرة على الدفاع والغلبة.',
    },
  },
  {
    id: 'g-umran',
    term: 'Ilm al-Umran',
    arabic: 'علم العمران',
    transliteration: '‘Ilm al-‘Umrān',
    title: { ml: 'ഇൽമുൽ ഉംറാൻ (നാഗരികതയുടെ ശാസ്ത്രം)', en: 'Science of Human Civilization', ar: 'علم العمران البشري' },
    definition: {
      ml: 'മനുഷ്യ സമൂഹത്തിന്റെയും സംസ്കാരത്തിന്റെയും ഉത്ഭവവും വളർച്ചയും തകർച്ചയും പഠിക്കാൻ ഇബ്നു ഖൽദൂൻ സ്ഥാപിച്ച ശാസ്ത്രം.',
      en: 'The scientific study of human social organization, economy, and civilization founded by Ibn Khaldun.',
      ar: 'العلم الذي ابتكره ابن خلدون لدراسة أحوال الاجتماع الإنساني وظواهر الحضارة.',
    },
  },
  {
    id: 'g-badawi',
    term: 'Al-Umran al-Badawi',
    arabic: 'العمران البدوي',
    transliteration: 'al-‘Umrān al-Badawī',
    title: { ml: 'ബദവി നാഗരികത (ഗ്രാമീണ-നാടോടി ജീവിതം)', en: 'Rural / Nomadic Society', ar: 'العمران البدوي' },
    definition: {
      ml: 'അടിസ്ഥാന ആവശ്യങ്ങളിൽ ഒതുങ്ങി ജീവിക്കുന്നതും ശക്തമായ സാമൂഹിക ഐക്യമുള്ളതുമായ ഗ്രാമീണ-മരുഭൂമി സമൂഹം.',
      en: 'Austere rural or pastoral life focused on necessities, marked by courage and strong Asabiyyah.',
      ar: 'حياة البادية والريف القائمة على الضروري من العيش والشجاعة وقوة العصبية.',
    },
  },
  {
    id: 'g-hadari',
    term: 'Al-Umran al-Hadari',
    arabic: 'العمران الحضري',
    transliteration: 'al-‘Umrān al-Ḥaḍarī',
    title: { ml: 'ഹളരി നാഗരികത (നഗര ജീവിതം)', en: 'Sedentary / Urban Civilization', ar: 'العمران الحضري' },
    definition: {
      ml: 'തൊഴിൽ വിഭജനം, കല, ശാസ്ത്രം, ആഡംബരം എന്നിവ വികസിച്ച നഗര സമൂഹം.',
      en: 'Complex city life characterized by specialization, crafts, sciences, and eventual luxury.',
      ar: 'حياة المدن والأمصار التي تزدهر فيها الصنائع والعلوم والكمالات، ثم يدركها الترف.',
    },
  },
  {
    id: 'g-malakah',
    term: 'Malakah',
    arabic: 'الملكة',
    transliteration: 'Malakah',
    title: { ml: 'മലക (ബൗദ്ധിക നൈപുണ്യം)', en: 'Acquired Cognitive Habit / Mastery', ar: 'الملكة العلمية' },
    definition: {
      ml: 'നിരന്തരമായ പരിശീലനത്തിലൂടെയും ചിന്തയിലൂടെയും ഒരു ശാസ്ത്രത്തിലോ കലയിലോ കൈവരിക്കുന്ന ആഴത്തിലുള്ള നൈപുണ്യം.',
      en: 'A deeply rooted intellectual or practical faculty acquired through gradual practice and comprehension.',
      ar: 'صفة راسخة تحصل للنفس بتكرار الفعل والممارسة حتى تصبح سجية وإتقاناً.',
    },
  },
  {
    id: 'g-wazi',
    term: 'Al-Wazi’',
    arabic: 'الوازع',
    transliteration: 'al-Wāzi‘',
    title: { ml: 'അൽ-വാസിഅ് (നിയന്ത്രണ അധികാരം)', en: 'Restraining Political Authority', ar: 'الوازع (السلطة الحاكمة)' },
    definition: {
      ml: 'സമൂഹത്തിലെ അക്രമവും അരാജകത്വവും തടയാൻ ആവശ്യമായ ഭരണകൂട അധികാരം.',
      en: 'A sovereign restraining authority necessary to prevent mutual aggression and maintain order in society.',
      ar: 'السلطة الحاكمة التي تمنع عدوان الناس بعضهم على بعض وتحفظ نظام الاجتماع.',
    },
  },
  {
    id: 'g-tadrij',
    term: 'Tadrij',
    arabic: 'التدرج',
    transliteration: 'al-Tadrīj',
    title: { ml: 'തദ്രീജ് (ക്രമാനുഗത പഠനം)', en: 'Gradual Pedagogical Progression', ar: 'التدرج في التعليم' },
    definition: {
      ml: 'വിദ്യാർഥിയുടെ ഗ്രഹണശേഷി അനുസരിച്ച് ലളിതമായ ആമുഖത്തിൽ നിന്ന് ഘട്ടം ഘട്ടമായി ആഴത്തിലുള്ള അറിവിലേക്ക് നയിക്കുന്ന രീതി.',
      en: 'Three-stage teaching progression from general overview to detailed analysis and mastery.',
      ar: 'الانتقال بالمتعلم في ثلاث مراحل من الإجمال إلى التفصيل والتمكن.',
    },
  },
  {
    id: 'g-mulk',
    term: 'Mulk',
    arabic: 'الملك',
    transliteration: 'al-Mulk',
    title: { ml: 'മുൽക്ക് (രാജാധികാരം)', en: 'Royal / Sovereign Authority', ar: 'الملك والسلطة السياسية' },
    definition: {
      ml: 'അസ്വബിയ്യയിലൂടെ നേടിയെടുക്കുന്ന പരമാധികാരവും ഭരണകൂട നേതൃത്വവും.',
      en: 'Sovereign political rule achieved through superior Asabiyyah and institutional authority.',
      ar: 'السلطة السياسية العليا التي تتحقق عبر العصبية الغالبة.',
    },
  },
  {
    id: 'g-naqli',
    term: 'Al-Ulum al-Naqliyyah',
    arabic: 'العلوم النقلية',
    transliteration: 'al-‘Ulūm al-Naqliyyah',
    title: { ml: 'നഖ്‌ലിയ്യ (പ്രമാണാധിഷ്ഠിത വിജ്ഞാനം)', en: 'Transmitted Religious Sciences', ar: 'العلوم النقلية' },
    definition: {
      ml: 'ഖുർആൻ, ഹദീസ്, ഫിഖ്ഹ് തുടങ്ങിയ മതപ്രമാണങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ള വിജ്ഞാന ശാഖകൾ.',
      en: 'Knowledge grounded in revelation and authoritative transmission (Quran, Hadith, Fiqh).',
      ar: 'العلوم المستندة إلى الوحي والنقل الصحيح كالتفسير والحديث والفقه.',
    },
  },
  {
    id: 'g-aqli',
    term: 'Al-Ulum al-Aqliyyah',
    arabic: 'العلوم العقلية',
    transliteration: 'al-‘Ulūm al-‘Aqliyyah',
    title: { ml: 'അഖ്‌ലിയ്യ (യുക്തിപരമായ വിജ്ഞാനം)', en: 'Rational & Empirical Sciences', ar: 'العلوم العقلية' },
    definition: {
      ml: 'തർക്കശാസ്ത്രം, ഗണിതം, പ്രകൃതിശാസ്ത്രം, വൈദ്യശാസ്ത്രം തുടങ്ങിയ യുക്തിചിന്തയിലൂടെ നേടുന്ന ശാസ്ത്രങ്ങൾ.',
      en: 'Universal sciences accessible through human reason and empirical observation (logic, math, physics).',
      ar: 'العلوم المشتركة بين البشر عبر النظر العقلي والتجربة كالمنطق والرياضيات والطب.',
    },
  },
];
