import { GalleryItem } from '../../types/content';

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-portrait',
    category: 'illustration',
    title: {
      ml: 'ഇബ്നു ഖൽദൂൻ – കലാപരമായ പുനർനിർമ്മാണം',
      en: 'Ibn Khaldun – Historically Inspired Portrait Reconstruction',
      ar: 'ابن خلدون – لوحة فنية مستوحاة تاريخياً',
    },
    caption: {
      ml: '14-ാം നൂറ്റാണ്ടിലെ മഗ്‌രിബി-മംലൂക്ക് പണ്ഡിത വേഷത്തിൽ കൈയെഴുത്തുപ്രതിയുമായി ഇരിക്കുന്ന ഇബ്നു ഖൽദൂന്റെ കലാപരമായ ചിത്രീകരണം (യഥാർത്ഥ ഫോട്ടോഗ്രാഫ് അല്ല).',
      en: 'Artistic reconstruction depicting Ibn Khaldun in 14th-century Maghribi/Mamluk scholarly attire beside a manuscript and reed pen (not a historical photograph).',
      ar: 'إعادة تصور فنية لابن خلدون بزي العلماء في القرن الرابع عشر الميلادي (لوحة توضيحية وليست صورة تاريخية).',
    },
    imageUrl: './images/ibn-khaldun-portrait.jpg',
    isReconstruction: true,
    attribution: 'Digital Encyclopedia Historical Illustration',
  },
  {
    id: 'gal-manuscript',
    category: 'manuscript',
    title: {
      ml: 'അൽ-മുഖദ്ദിമ കൈയെഴുത്തുപ്രതി – കലാപരമായ ചിത്രീകരണം',
      en: 'Al-Muqaddimah Illuminated Manuscript – Illustration',
      ar: 'مخطوطة المقدمة – لوحة توضيحية',
    },
    caption: {
      ml: '14-ാം നൂറ്റാണ്ടിലെ മഗ്‌രിബി കാലിഗ്രാഫിയും സ്വർണ്ണ-പച്ച അലങ്കാരങ്ങളുമുള്ള അൽ-മുഖദ്ദിമ കൈയെഴുത്തുപ്രതിയുടെ മാതൃക.',
      en: 'Artistic depiction of a 14th-century Maghrebi Arabic manuscript of Al-Muqaddimah with illuminated geometric headpiece (unwan) on a wooden rahle.',
      ar: 'تصوير فني لمخطوطة مغربية من القرن الرابع عشر للمقدمة مع زخرفة هندسية مذهبة.',
    },
    imageUrl: './images/muqaddimah-manuscript.jpg',
    isReconstruction: true,
    attribution: 'Digital Encyclopedia Historical Illustration',
  },
  {
    id: 'gal-courtyard',
    category: 'city',
    title: {
      ml: 'മധ്യകാല മഗ്‌രിബി മദ്രസയും സൈതൂന ശൈലിയിലുള്ള അങ്കണവും',
      en: 'Medieval Maghrebi Madrasa Courtyard – Artistic Reconstruction',
      ar: 'فناء مدرسة مغربية في العصور الوسطى – لوحة توضيحية',
    },
    caption: {
      ml: '14-ാം നൂറ്റാണ്ടിലെ ടുണീസിലെയും ഫെസിലെയും വൈജ്ഞാനിക കേന്ദ്രങ്ങളുടെ വാസ്തുവിദ്യാ പശ്ചാത്തലം.',
      en: 'Artistic reconstruction of a 14th-century Tunis/Fez scholarly courtyard with zellij tilework and carved sandstone arches.',
      ar: 'تصور فني لأجواء المدارس العلمية في تونس وفاس في القرن الرابع عشر.',
    },
    imageUrl: './images/maghrebi-courtyard.jpg',
    isReconstruction: true,
    attribution: 'Digital Encyclopedia Historical Illustration',
  },
];

export const externalArchiveLinks = [
  {
    title: {
      ml: 'വിക്കിമീഡിയ കോമൺസ്: ഇബ്നു ഖൽദൂൻ ചരിത്ര ചിത്രങ്ങളും പ്രതിമകളും',
      en: 'Wikimedia Commons: Ibn Khaldun Statues, Stamps & Portraits',
      ar: 'ويكيميديا كومنز: تماثيل وصور ابن خلدون',
    },
    url: 'https://commons.wikimedia.org/wiki/Category:Ibn_Khaldun',
  },
  {
    title: {
      ml: 'വിക്കിമീഡിയ കോമൺസ്: അൽ-മുഖദ്ദിമ കൈയെഴുത്തുപ്രതികൾ (MS Atıf Efendi 1936 ഉൾപ്പെടെ)',
      en: 'Wikimedia Commons: Al-Muqaddimah Manuscripts & Historic Editions',
      ar: 'ويكيميديا كومنز: مخطوطات وطبعات مقدمة ابن خلدون',
    },
    url: 'https://commons.wikimedia.org/wiki/Category:Muqaddima',
  },
];
