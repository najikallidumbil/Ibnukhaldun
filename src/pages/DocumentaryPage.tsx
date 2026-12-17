import React, { useEffect, useState } from 'react';
import { ExternalLink, Film, Subtitles, Youtube } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { documentaryTranscript } from '../content/documentaryData';
import { ui } from '../content/translations/ui';
import { Language } from '../types/content';

export const DocumentaryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [transcriptLang, setTranscriptLang] = useState<Language>(language);
  const [localVideoAvailable, setLocalVideoAvailable] = useState(false);
  const [playerMode, setPlayerMode] = useState<'youtube' | 'local'>('youtube');
  const { documentary } = siteConfig;

  useEffect(() => {
    let active = true;
    fetch(documentary.localVideoUrl, { method: 'HEAD' })
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (active && res.ok && ct.includes('video')) {
          setLocalVideoAvailable(true);
          setPlayerMode('local');
        }
      })
      .catch(() => {
        // Local MP4 not present; YouTube embed remains active
      });
    return () => {
      active = false;
    };
  }, [documentary.localVideoUrl]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageHead title={t(documentary.title)} />

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
            <Film className="h-4 w-4" />
            <span>Malayalam AI Documentary • {documentary.duration}</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
            {t(documentary.title)}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {localVideoAvailable && (
            <div className="flex rounded-xl border border-gold-antique/35 bg-ivory-card p-1 dark:border-night-border dark:bg-night-card">
              <button
                type="button"
                onClick={() => setPlayerMode('local')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  playerMode === 'local'
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'text-brown-medium dark:text-ivory-parchment/80'
                }`}
              >
                MP4 (Local)
              </button>
              <button
                type="button"
                onClick={() => setPlayerMode('youtube')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  playerMode === 'youtube'
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'text-brown-medium dark:text-ivory-parchment/80'
                }`}
              >
                YouTube
              </button>
            </div>
          )}

          <a
            href={documentary.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-deep px-4 py-2.5 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
          >
            <Youtube className="h-4 w-4" />
            {language === 'ml' ? 'YouTube-ൽ കാണുക' : language === 'ar' ? 'شاهد على يوتيوب' : 'Watch on YouTube'}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Video Player preserving original aspect ratio (no cropping/stretching, no autoplay) */}
      <div className="manuscript-card flex flex-col items-center justify-center p-4 sm:p-6">
        {playerMode === 'local' && localVideoAvailable ? (
          <video
            controls
            preload="metadata"
            playsInline
            poster={documentary.posterImage}
            className="max-h-[75vh] w-auto max-w-full rounded-xl bg-black object-contain"
          >
            <source src={documentary.localVideoUrl} type="video/mp4" />
            {documentary.subtitles.en && (
              <track kind="subtitles" src={documentary.subtitles.en} srcLang="en" label="English" />
            )}
            {documentary.subtitles.ar && (
              <track kind="subtitles" src={documentary.subtitles.ar} srcLang="ar" label="Arabic" />
            )}
          </video>
        ) : (
          <div className="w-full max-w-[380px] overflow-hidden rounded-xl border border-gold-antique/30 bg-black shadow-lg">
            <iframe
              src={documentary.youtubeEmbedUrl}
              title={t(documentary.title)}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              className="aspect-[9/16] w-full"
            />
          </div>
        )}

        <p className="mt-4 text-center text-xs text-brown-light dark:text-ivory-parchment/70">
          {language === 'ml'
            ? 'യഥാർത്ഥ വീഡിയോ അനുപാതത്തിലും ശബ്ദത്തിലും പ്ലേബാക്ക് ലഭ്യമാണ്. ഫുൾസ്ക്രീൻ ബട്ടൺ ഉപയോഗിച്ച് വലുതായി കാണാം.'
            : language === 'ar'
            ? 'يُعرض الفيديو بأبعاده الأصلية وجودته الكاملة مع دعم ملء الشاشة.'
            : 'Displayed in its original aspect ratio without cropping or autoplay. Use player controls for volume and fullscreen.'}
        </p>
      </div>

      {/* Multilingual Transcript & Subtitles */}
      <div className="manuscript-card mt-8 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-antique/20 pb-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-deep dark:text-gold-antique">
            <Subtitles className="h-5 w-5" />
            {language === 'ml'
              ? 'ഡോക്യുമെന്ററി സ്ക്രിപ്റ്റും സബ്ടൈറ്റിലുകളും'
              : language === 'ar'
              ? 'النص الكامل والترجمة'
              : 'Documentary Transcript & Subtitles'}
          </h2>
          <div className="flex gap-1.5">
            {(['ml', 'en', 'ar'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setTranscriptLang(code)}
                className={`rounded-lg px-3 py-1 text-xs font-bold ${
                  transcriptLang === code
                    ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                    : 'bg-ivory-parchment text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/75'
                }`}
              >
                {code === 'ml' ? 'മലയാളം' : code === 'en' ? 'English' : 'العربية'}
              </button>
            ))}
          </div>
        </div>

        <div
          dir={transcriptLang === 'ar' ? 'rtl' : 'ltr'}
          className="mt-5 space-y-4 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85"
        >
          {documentaryTranscript[transcriptLang].map((line, i) => (
            <p key={i} className="rounded-xl bg-ivory-parchment/50 p-3.5 dark:bg-night-surface">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
