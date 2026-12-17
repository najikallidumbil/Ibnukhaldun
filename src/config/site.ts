/**
 * Central site configuration.
 * Update `productionUrl` before printing exhibition QR codes.
 * Never use localhost for final printed QR codes.
 */
export const siteConfig = {
  productionUrl: 'https://najikallidumbil.github.io/Ibnukhaldun/',
  repoUrl: 'https://github.com/najikallidumbil/Ibnukhaldun',
  googleDriveFolderUrl: 'https://drive.google.com/drive/folders/1jph4pkAgprKutx89NSHvozsDlUaK8yP0',
  title: {
    ml: 'ഇബ്നു ഖൽദൂൻ – ഡിജിറ്റൽ എൻസൈക്ലോപീഡിയ',
    en: 'Ibn Khaldun – Digital Encyclopedia',
    ar: 'ابن خلدون – الموسوعة الرقمية',
  },
  dates: '1332–1406',
  documentary: {
    title: {
      ml: 'ഇബ്നു ഖൽദൂൻ: ജീവിതവും സംഭാവനകളും',
      en: 'Ibn Khaldun: Life and Intellectual Legacy',
      ar: 'ابن خلدون: حياته وإسهاماته الفكرية',
    },
    localVideoUrl: './videos/Ibnukhaldun.mp4',
    youtubeId: 'VwOgB6Xue0E',
    youtubeUrl: 'https://youtube.com/shorts/VwOgB6Xue0E',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/VwOgB6Xue0E',
    posterImage: './images/ibn-khaldun-portrait.jpg',
    duration: '2:30',
    status: 'available' as const,
    subtitles: {
      en: '',
      ar: '',
    },
  },
};
