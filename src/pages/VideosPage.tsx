import React, { useState } from 'react';
import { ExternalLink, Play, Video } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../content/translations/ui';
import { videoCategories, videosData } from '../content/videos/videosData';

export const VideosPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [langFilter, setLangFilter] = useState<'all' | 'ml' | 'en' | 'ar'>('all');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [playingId, setPlayingId] = useState<string | null>(null);

  const visible = videosData.filter((v) => {
    const langOk = langFilter === 'all' || v.language === langFilter;
    const catOk = catFilter === 'All' || v.category === catFilter;
    return langOk && catOk;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.videos)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <Video className="h-4 w-4" />
          <span>Verified YouTube Lectures & Audiobooks</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.videos)}
        </h1>

        {/* Language Filter */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {(['all', 'en', 'ar', 'ml'] as const).map((lf) => (
            <button
              key={lf}
              type="button"
              onClick={() => setLangFilter(lf)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                langFilter === lf
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {lf === 'all'
                ? language === 'ml'
                  ? 'എല്ലാ ഭാഷകളും'
                  : language === 'ar'
                  ? 'كل اللغات'
                  : 'All Languages'
                : lf.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Topic Filter */}
        <div className="mt-3 flex flex-wrap gap-2">
          {videoCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                catFilter === cat
                  ? 'bg-gold-antique text-night-bg font-bold'
                  : 'bg-ivory-parchment text-brown-medium hover:bg-gold-soft dark:bg-night-surface dark:text-ivory-parchment/75'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((vid) => {
          const isPlaying = playingId === vid.id;
          return (
            <div key={vid.id} className="manuscript-card flex flex-col justify-between overflow-hidden">
              <div>
                <div className="relative aspect-video bg-black">
                  {isPlaying && vid.embedAllowed && vid.youtubeId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?autoplay=1`}
                      title={t(vid.title)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(vid.id)}
                      className="group relative h-full w-full"
                      aria-label={`Play ${t(vid.title)}`}
                    >
                      {vid.youtubeId && (
                        <img
                          src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                          alt={t(vid.title)}
                          loading="lazy"
                          className="h-full w-full object-cover transition group-hover:opacity-90"
                        />
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-antique text-night-bg shadow-lg transition group-hover:scale-110">
                          <Play className="h-5 w-5 fill-current" />
                        </div>
                      </div>
                    </button>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span className="rounded-full bg-emerald-tint px-2.5 py-0.5 text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                      {vid.language.toUpperCase()}
                    </span>
                    <span className="text-gold-muted dark:text-gold-antique">{vid.category}</span>
                  </div>
                  <h2 className="mt-2 text-base font-bold text-brown-dark dark:text-ivory-warm">
                    {t(vid.title)}
                  </h2>
                  {vid.channel && (
                    <p className="mt-1 text-xs font-medium text-brown-light dark:text-ivory-parchment/70">
                      {vid.channel}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/80">
                    {t(vid.description)}
                  </p>
                </div>
              </div>

              <div className="border-t border-gold-antique/20 px-5 py-3">
                <a
                  href={vid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:underline dark:text-gold-antique"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {language === 'ml'
                    ? 'YouTube-ൽ കാണുക'
                    : language === 'ar'
                    ? 'شاهد على يوتيوب'
                    : 'Watch on YouTube'}
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Malayalam YouTube Search Helper */}
      <div className="manuscript-card mt-8 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-emerald-deep dark:text-gold-antique">
            {language === 'ml'
              ? 'മലയാളം പ്രഭാഷണങ്ങൾക്കായി YouTube-ൽ തിരയുക'
              : language === 'ar'
              ? 'البحث عن محاضرات باللغة المالايالامية على يوتيوب'
              : 'Explore Malayalam Lectures on YouTube'}
          </h3>
          <p className="mt-1 text-xs text-brown-medium dark:text-ivory-parchment/80">
            {language === 'ml'
              ? 'ഇബ്നു ഖൽദൂനെക്കുറിച്ചുള്ള പുതിയ മലയാളം ക്ലാസുകളും ഡോക്യുമെന്ററികളും നേരിട്ട് കാണുക.'
              : 'Open curated YouTube search results for Malayalam academic lectures on Ibn Khaldun.'}
          </p>
        </div>
        <a
          href="https://www.youtube.com/results?search_query=Ibn+Khaldun+Malayalam"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-deep px-4 py-2.5 text-xs font-bold text-ivory-warm dark:bg-gold-antique dark:text-night-bg"
        >
          <ExternalLink className="h-4 w-4" />
          YouTube (Malayalam)
        </a>
      </div>
    </div>
  );
};
