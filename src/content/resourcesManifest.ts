import { booksData } from './books/booksData';
import { pdfStudyManifest } from './materials/pdfStudyManifest';
import { researchPapers } from './research/researchData';
import { theoriesData } from './theories/theoriesData';
import { videosData } from './videos/videosData';

export type ResourceType = 'book' | 'pdf' | 'video' | 'documentary' | 'research' | 'study_material';

export type ResourceCategory =
  | 'original_works'
  | 'books_about'
  | 'research_papers'
  | 'historical_documents'
  | 'educational_videos'
  | 'ai_documentary'
  | 'study_materials';

export interface EncyclopediaResource {
  id: string;
  title: string;
  arabicTitle?: string;
  malayalamTitle: string;
  description: {
    ml: string;
    en: string;
    ar: string;
  };
  author: string;
  language: 'English' | 'Arabic' | 'Malayalam' | 'Turkish' | 'Indonesian' | 'Multilingual';
  category: ResourceCategory;
  resourceType: ResourceType;
  googleDriveFileId?: string;
  previewUrl?: string;
  downloadUrl?: string;
  driveViewUrl?: string;
  youtubeVideoId?: string;
  thumbnail?: string;
  sourceUrl: string;
  coverColor?: string;
}

/**
 * Verified Google Drive Books & PDFs from:
 * https://drive.google.com/drive/folders/1jph4pkAgprKutx89NSHvozsDlUaK8yP0
 * Duplicate file (15IDFRJtPHHirkYtG7J_MtMsExemFSfO9) excluded.
 */
export const driveResources: EncyclopediaResource[] = [
  {
    id: 'gd-muqaddimah-en',
    title: 'The Muqaddimah: An Introduction to History (PDF Edition)',
    arabicTitle: 'مقدمة ابن خلدون',
    malayalamTitle: 'അൽ-മുഖദ്ദിമ: ചരിത്രത്തിനുള്ള ആമുഖം (PDF പതിപ്പ്)',
    description: {
      ml: 'ഇബ്നു ഖൽദൂന്റെ വിഖ്യാത കൃതിയായ അൽ-മുഖദ്ദിമയുടെ സമ്പൂർണ്ണ ഇംഗ്ലീഷ് PDF പതിപ്പ്. വെബ്സൈറ്റിനുള്ളിൽ തന്നെ നേരിട്ട് വായിക്കാനും ഡൗൺലോഡ് ചെയ്യാനും ലഭ്യമാണ്.',
      en: 'Complete digital PDF edition of Ibn Khaldun’s landmark work The Muqaddimah: An Introduction to History.',
      ar: 'نسخة PDF رقمية من كتاب «المقدمة» لابن خلدون باللغة الإنجليزية.',
    },
    author: 'Ibn Khaldun (Trans. Franz Rosenthal)',
    language: 'English',
    category: 'original_works',
    resourceType: 'book',
    googleDriveFileId: '13K05vXAScppXG54Fi4Rr_USPn8XE_QU9',
    previewUrl: 'https://drive.google.com/file/d/13K05vXAScppXG54Fi4Rr_USPn8XE_QU9/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=13K05vXAScppXG54Fi4Rr_USPn8XE_QU9',
    driveViewUrl: 'https://drive.google.com/file/d/13K05vXAScppXG54Fi4Rr_USPn8XE_QU9/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=13K05vXAScppXG54Fi4Rr_USPn8XE_QU9&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/13K05vXAScppXG54Fi4Rr_USPn8XE_QU9/view',
    coverColor: '#0F3D2E',
  },
  {
    id: 'gd-asabiyyah-ummah',
    title: 'Asabiyyah, Ibn Khaldun and the Muslim Ummah',
    arabicTitle: 'العصبية عند ابن خلدون والأمة المسلمة',
    malayalamTitle: 'അസ്വബിയ്യ, ഇബ്നു ഖൽദൂൻ, മുസ്‌ലിം ഉമ്മത്ത്',
    description: {
      ml: 'അസ്വബിയ്യ (സാമൂഹിക ഐക്യം) എന്ന സങ്കൽപ്പത്തെ സമകാലിക മുസ്‌ലിം സമൂഹത്തിന്റെ പശ്ചാത്തലത്തിൽ വിശകലനം ചെയ്യുന്ന ഗവേഷണ പ്രബന്ധം.',
      en: 'Academic study analyzing Ibn Khaldun’s concept of Asabiyyah (social cohesion) and its relevance to the Muslim Ummah.',
      ar: 'دراسة أكاديمية تحلل مفهوم العصبية عند ابن خلدون وعلاقته بواقع الأمة المسلمة.',
    },
    author: 'Amru Hakeem (PDF Archive)',
    language: 'English',
    category: 'research_papers',
    resourceType: 'pdf',
    googleDriveFileId: '1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC',
    previewUrl: 'https://drive.google.com/file/d/1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC',
    driveViewUrl: 'https://drive.google.com/file/d/1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/1Si-0I7EZWhWzeZO-se9HGqVKCOubBUQC/view',
    coverColor: '#165440',
  },
  {
    id: 'gd-forgotten-sociologist',
    title: 'Ibn Khaldun: A Forgotten Sociologist',
    arabicTitle: 'ابن خلدون: عالم اجتماع منسي',
    malayalamTitle: 'ഇബ്നു ഖൽദൂൻ: വിസ്മരിക്കപ്പെട്ട ഒരു സാമൂഹ്യശാസ്ത്രജ്ഞൻ',
    description: {
      ml: 'ആധുനിക സാമൂഹ്യശാസ്ത്രത്തിന്റെ വികാസത്തിൽ ഇബ്നു ഖൽദൂന്റെ ഇൽമുൽ ഉംറാൻ എങ്ങനെ മുൻഗാമിയായി എന്ന് പരിശോധിക്കുന്ന അക്കാദമിക ലേഖനം.',
      en: 'Scholarly paper examining Ibn Khaldun’s pioneering sociological contributions and why his work was overlooked in early Western sociology.',
      ar: 'بحث أكاديمي يتناول ريادة ابن خلدون في علم الاجتماع وأسباب تغييبه في السرديات الغربية المبكرة.',
    },
    author: 'Academic Paper (Google Drive Archive)',
    language: 'English',
    category: 'research_papers',
    resourceType: 'pdf',
    googleDriveFileId: '11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB',
    previewUrl: 'https://drive.google.com/file/d/11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB',
    driveViewUrl: 'https://drive.google.com/file/d/11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/11nIAH6hhwXfzn_ffwOweZvaarzoPcBQB/view',
    coverColor: '#2C1E16',
  },
  {
    id: 'gd-thought-review',
    title: 'Ibn Khaldun’s Thought: A Review of Al-Muqaddimah',
    arabicTitle: 'فكر ابن خلدون: قراءة في المقدمة',
    malayalamTitle: 'ഇബ്നു ഖൽദൂന്റെ ചിന്തകൾ: അൽ-മുഖദ്ദിമയുടെ അവലോകനം',
    description: {
      ml: 'അൽ-മുഖദ്ദിമയിലെ പ്രധാന ചരിത്ര-സാമൂഹിക-രാഷ്ട്രീയ ആശയങ്ങളുടെ സമഗ്ര അവലോകനം.',
      en: 'Comprehensive academic review of Ibn Khaldun’s core theories in Al-Muqaddimah.',
      ar: 'مراجعة أكاديمية شاملة للأفكار الرئيسية في مقدمة ابن خلدون.',
    },
    author: 'Academic Review (Google Drive Archive)',
    language: 'English',
    category: 'books_about',
    resourceType: 'pdf',
    googleDriveFileId: '17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8',
    previewUrl: 'https://drive.google.com/file/d/17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8',
    driveViewUrl: 'https://drive.google.com/file/d/17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/17YpNwvSHmjAbI0oUZrEdLPgByfM_aGT8/view',
    coverColor: '#4A3528',
  },
  {
    id: 'gd-modern-economics',
    title: 'Ibn Khaldun’s Contribution on Modern Economics Development',
    arabicTitle: 'إسهام ابن خلدون في تطور الاقتصاد الحديث',
    malayalamTitle: 'ആധുനിക സാമ്പത്തിക ശാസ്ത്ര വികസനത്തിൽ ഇബ്നു ഖൽദൂന്റെ സംഭാവന',
    description: {
      ml: 'തൊഴിൽ വിഭജനം, മൂല്യ സിദ്ധാന്തം, നികുതി, വിപണി എന്നിവയിൽ ഇബ്നു ഖൽദൂന്റെ സംഭാവനകൾ വിലയിരുത്തുന്ന പ്രബന്ധം.',
      en: 'Research paper evaluating Ibn Khaldun’s contributions to labor value, division of labor, taxation, and economic development.',
      ar: 'ورقة بحثية تقيم إسهامات ابن خلدون في تقسيم العمل والقيمة والضرائب والتنمية الاقتصادية.',
    },
    author: 'Economic Research Archive',
    language: 'English',
    category: 'research_papers',
    resourceType: 'pdf',
    googleDriveFileId: '1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3',
    previewUrl: 'https://drive.google.com/file/d/1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3',
    driveViewUrl: 'https://drive.google.com/file/d/1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/1QAgQcQTwGDWsIlJugxh_3VSN5YFM83B3/view',
    coverColor: '#1F3A3D',
  },
  {
    id: 'gd-sbfder-paper',
    title: 'Ankara University SBF Journal: Ibn Khaldun Study (10.1501/SBFder)',
    arabicTitle: 'دراسة أكاديمية حول ابن خلدون (مجلة جامعة أنقرة)',
    malayalamTitle: 'അങ്കാറ യൂണിവേഴ്സിറ്റി ജേണൽ: ഇബ്നു ഖൽദൂൻ പഠനം',
    description: {
      ml: 'അങ്കാറ സർവകലാശാലയുടെ പൊളിറ്റിക്കൽ സയൻസ് ജേണലിൽ പ്രസിദ്ധീകരിച്ച ഇബ്നു ഖൽദൂനെക്കുറിച്ചുള്ള അക്കാദമിക പഠനം.',
      en: 'Peer-reviewed academic article published in the Ankara University Faculty of Political Sciences Journal.',
      ar: 'مقالة أكاديمية محكمة منشورة في مجلة كلية العلوم السياسية بجامعة أنقرة.',
    },
    author: 'Ankara University SBF Dergisi',
    language: 'Turkish',
    category: 'research_papers',
    resourceType: 'pdf',
    googleDriveFileId: '1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub',
    previewUrl: 'https://drive.google.com/file/d/1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub',
    driveViewUrl: 'https://drive.google.com/file/d/1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/1_NvF0mU-qYcadQpAVN_3i75ZZF3B3yub/view',
    coverColor: '#3B2838',
  },
  {
    id: 'gd-asabiyyah-modern-crisis',
    title: 'Membaca Ulang Asabiyyah Ibnu Khaldun sebagai Kritik atas Krisis Peradaban Modern',
    arabicTitle: 'إعادة قراءة العصبية عند ابن خلدون كنقد لأزمة الحضارة الحديثة',
    malayalamTitle: 'ആധുനിക നാഗരിക പ്രതിസന്ധിയുടെ വിമർശനമായി ഇബ്നു ഖൽദൂന്റെ അസ്വബിയ്യ',
    description: {
      ml: 'ആധുനിക നാഗരികതയിലെ സാമൂഹിക പ്രതിസന്ധികളെ ഇബ്നു ഖൽദൂന്റെ അസ്വബിയ്യ സിദ്ധാന്തത്തിലൂടെ വിലയിരുത്തുന്ന പ്രബന്ധം.',
      en: 'Academic paper rereading Ibn Khaldun’s Asabiyyah as a critique of the crisis of modern civilization (Indonesian).',
      ar: 'دراسة أكاديمية باللغة الإندونيسية تعيد قراءة مفهوم العصبية كنقد لأزمة الحضارة الحديثة.',
    },
    author: 'Academic Journal Archive',
    language: 'Indonesian',
    category: 'research_papers',
    resourceType: 'pdf',
    googleDriveFileId: '14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh',
    previewUrl: 'https://drive.google.com/file/d/14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh',
    driveViewUrl: 'https://drive.google.com/file/d/14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/14Y61bZ6zcA1otR-S6uHpaSd5KShuhPrh/view',
    coverColor: '#2E3B28',
  },
  {
    id: 'gd-muhammad-khais-doc',
    title: 'Curated YouTube Video Links Document (Muhammad Khais Ck)',
    arabicTitle: 'قائمة روابط الفيديو التعليمية الموثقة',
    malayalamTitle: 'ഇബ്നു ഖൽദൂൻ വീഡിയോ ലിങ്കുകളുടെ ശേഖരം (PDF)',
    description: {
      ml: 'അൽ-ജസീറ ഡോക്യുമെന്ററി, ടി.ആർ.ടി വേൾഡ്, നിദാൽ ഗസ്സൂം, മലയാളം UGC NET പ്രഭാഷണം എന്നിവയുടെ YouTube ലിങ്കുകൾ അടങ്ങിയ രേഖ.',
      en: 'Curated PDF document containing five verified YouTube lecture and documentary links on Ibn Khaldun.',
      ar: 'مستند PDF يضم خمسة روابط يوتيوب موثقة لمحاضرات وأفلام وثائقية عن ابن خلدون.',
    },
    author: 'Muhammad Khais Ck',
    language: 'Multilingual',
    category: 'historical_documents',
    resourceType: 'pdf',
    googleDriveFileId: '14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0',
    previewUrl: 'https://drive.google.com/file/d/14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0/preview',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0',
    driveViewUrl: 'https://drive.google.com/file/d/14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0/view',
    thumbnail: 'https://drive.google.com/thumbnail?id=14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0&sz=w400',
    sourceUrl: 'https://drive.google.com/file/d/14kgMhNgP2HHhZyHvpqIUgi-aV8Uuaa_0/view',
    coverColor: '#5C3A21',
  },
];

/**
 * Dynamic counts computed directly from actual project data (zero fabricated numbers).
 */
export function getDynamicResourceCounts() {
  return {
    booksAndPdfs: booksData.length + driveResources.length,
    videos: videosData.length,
    theories: theoriesData.length,
    researchPapers: researchPapers.length + driveResources.filter((r) => r.category === 'research_papers').length,
    studyMaterials: pdfStudyManifest.length,
  };
}
