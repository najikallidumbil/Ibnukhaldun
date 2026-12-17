import { StudyMaterial } from '../../types/content';

/**
 * To add a downloadable PDF or PPTX:
 * 1. Place the file inside `public/materials/` (e.g., `public/materials/biography.pdf`).
 * 2. Set `fileUrl: './materials/biography.pdf'` and `status: 'available'`.
 * Items with `status: 'pending'` will display a clean "Upload Pending" notice without broken links.
 */
export const studyMaterials: StudyMaterial[] = [
  {
    id: 'mat-bio',
    topic: 'Biography',
    title: { ml: 'ഇബ്നു ഖൽദൂൻ: സമ്പൂർണ്ണ ജീവചരിത്ര പഠനക്കുറിപ്പ്', en: 'Ibn Khaldun: Complete Biography Study Notes', ar: 'ملخص السيرة الذاتية الكاملة لابن خلدون' },
    description: { ml: 'ടുണീസ് മുതൽ കെയ്‌റോ വരെയുള്ള ജീവിതം, രാഷ്ട്രീയ ദൗത്യങ്ങൾ, തൈമൂറുമായുള്ള കൂടിക്കാഴ്ച.', en: 'Detailed lecture notes covering Tunis, Fez, Granada, Cairo, and the meeting with Timur.', ar: 'مذكرات دراسية مفصلة حول مراحل حياته من تونس إلى القاهرة ولقائه بتيمورلنك.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-edu',
    topic: 'Education',
    title: { ml: 'വിദ്യാഭ്യാസവും ഗുരുക്കന്മാരും (സ്ലൈഡുകൾ)', en: 'Education & Teachers in Medieval North Africa (Slides)', ar: 'التعليم والشيوخ في المغرب الإسلامي (عرض تقديمي)' },
    description: { ml: 'ഖുർആൻ, ഹദീസ്, തർക്കശാസ്ത്രം, അൽ-ആബിലി എന്നിവയെക്കുറിച്ചുള്ള അവതരണം.', en: 'Presentation deck on Ibn Khaldun’s classical training and al-Abili’s mentorship.', ar: 'عرض تقديمي حول تكوينه الشرعي والعقلي وأثر شيخه الآبلي.' },
    format: 'PPTX',
    status: 'pending',
  },
  {
    id: 'mat-travels',
    topic: 'Travels',
    title: { ml: 'യാത്രാ ഭൂപടവും ചരിത്ര നഗരങ്ങളും', en: 'Historical Travels & Cities Study Guide', ar: 'دليل الرحلات والمدن التاريخية' },
    description: { ml: '11 പ്രധാന നഗരങ്ങളുടെ ചരിത്ര പശ്ചാത്തലം.', en: 'Chronological guide to all 11 cities from Seville to Mecca and Damascus.', ar: 'دليل زمني للمدن الإحدى عشرة من إشبيلية إلى مكة ودمشق.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-books',
    topic: 'Books',
    title: { ml: 'അൽ-മുഖദ്ദിമയും പ്രധാന കൃതികളും', en: 'Al-Muqaddimah & Major Works Overview', ar: 'نظرة شاملة على المقدمة وكتاب العبر' },
    description: { ml: 'അൽ-മുഖദ്ദിമയിലെ ആറ് അധ്യായങ്ങളുടെ സംഗ്രഹം.', en: 'Structured outline of the six books of Al-Muqaddimah and Kitab al-Ibar.', ar: 'ملخص منهجي لأبواب المقدمة الستة وكتاب العبر.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-sociology',
    topic: 'Sociology',
    title: { ml: 'അസ്വബിയ്യയും ഇൽമുൽ ഉംറാനും', en: 'Asabiyyah & Ilm al-Umran (Sociology Deck)', ar: 'العصبية وعلم العمران البشري' },
    description: { ml: 'ബദവി-ഹളരി സമൂഹങ്ങളും നാഗരിക ചക്രവും.', en: 'Visual seminar slides on social solidarity, rural vs. urban life, and dynastic cycles.', ar: 'شرائح تعليمية حول التضامن الاجتماعي والعمران البدوي والحضري.' },
    format: 'PPTX',
    status: 'pending',
  },
  {
    id: 'mat-economics',
    topic: 'Economics',
    title: { ml: 'ഇബ്നു ഖൽദൂന്റെ സാമ്പത്തിക ശാസ്ത്രം', en: 'Ibn Khaldun’s Economic Theories', ar: 'النظريات الاقتصادية عند ابن خلدون' },
    description: { ml: 'തൊഴിൽ വിഭജനം, മൂല്യ സിദ്ധാന്തം, നികുതി നയം.', en: 'Study handout on division of labor, supply & demand, and the taxation curve.', ar: 'ملف دراسي حول تقسيم العمل والعرض والطلب ومنحنى الجباية.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-historiography',
    topic: 'Historiography',
    title: { ml: 'ചരിത്രവിജ്ഞാനീയവും വിമർശന രീതിയും', en: 'Scientific Historiography & Source Criticism', ar: 'منهجية النقد التاريخي' },
    description: { ml: 'ചരിത്രപരമായ പിഴവുകളുടെ 7 കാരണങ്ങൾ.', en: 'Breakdown of Ibn Khaldun’s seven causes of historical error.', ar: 'تحليل أسباب أخطاء المؤرخين السبعة ومعيار العمران.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-politics',
    topic: 'Political Science',
    title: { ml: 'രാഷ്ട്രമീമാംസയും ഭരണകൂട സിദ്ധാന്തവും', en: 'Political Science & Five Stages of the State', ar: 'العلوم السياسية وأطوار الدولة' },
    description: { ml: 'രാജവംശങ്ങളുടെ അഞ്ച് ഘട്ടങ്ങളും അധികാര ഘടനയും.', en: 'Seminar slides on state formation, justice, and political decay.', ar: 'عرض حول نشأة الدولة والعدل وأسباب الانهيار السياسي.' },
    format: 'PPTX',
    status: 'pending',
  },
  {
    id: 'mat-pedagogy',
    topic: 'Educational Theories',
    title: { ml: 'വിദ്യാഭ്യാസ തത്ത്വചിന്ത (തദ്രീജ് & മലക)', en: 'Educational Philosophy & Pedagogy', ar: 'فلسفة التربية والتدرج التعليمي' },
    description: { ml: 'അധ്യാപന രീതികളും വിദ്യാർത്ഥി മനഃശാസ്ത്രവും.', en: 'Notes on gradual learning, language acquisition, and humane teaching.', ar: 'مذكرات حول التدرج التعليمي ونفسية المتعلمين.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-philosophy',
    topic: 'Philosophy',
    title: { ml: 'തത്ത്വചിന്ത, മതം, ശാസ്ത്ര വർഗ്ഗീകരണം', en: 'Philosophy, Religion & Classification of Sciences', ar: 'الفلسفة والدين وتصنيف العلوم' },
    description: { ml: 'നഖ്‌ലി - അഖ്‌ലി ശാസ്ത്രങ്ങളുടെ വിശകലനം.', en: 'Guide to transmitted vs. rational sciences and critique of pseudoscience.', ar: 'دليل تصنيف العلوم النقلية والعقلية ونقد التنجيم.' },
    format: 'PDF',
    status: 'pending',
  },
  {
    id: 'mat-relevance',
    topic: 'Contemporary Relevance',
    title: { ml: 'സമകാലിക പ്രസക്തിയും താരതമ്യ പഠനവും', en: 'Contemporary Relevance & Thinker Comparisons', ar: 'الأهمية المعاصرة والمقارنات الفكرية' },
    description: { ml: 'ആധുനിക ചിന്തകരുമായുള്ള താരതമ്യ വിശകലനം.', en: 'Comparative matrix with Smith, Marx, Weber, Durkheim, Toynbee, and Laffer.', ar: 'مقارنة أكاديمية مسؤولة مع سميث وماركس وفيبر ودوركايم وتوينبي ولافر.' },
    format: 'PPTX',
    status: 'pending',
  },
];
