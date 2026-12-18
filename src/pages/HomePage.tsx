import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookMarked,
  BookOpen,
  Compass,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Film,
  GraduationCap,
  Landmark,
  Library,
  Play,
  Search,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Video,
  Youtube,
} from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { booksData } from '../content/books/booksData';
import { getDynamicResourceCounts } from '../content/resourcesManifest';
import { theoriesData } from '../content/theories/theoriesData';
import { timelineEvents } from '../content/timeline/timelineData';
import { ui } from '../content/translations/ui';
import { videosData } from '../content/videos/videosData';

const theoryIcons: Record<string, React.ReactNode> = {
  Users: <Users className="h-5 w-5" />,
  TrendingUp: <TrendingUp className="h-5 w-5" />,
  BookOpen: <BookOpen className="h-5 w-5" />,
  Landmark: <Landmark className="h-5 w-5" />,
  GraduationCap: <GraduationCap className="h-5 w-5" />,
  Compass: <Compass className="h-5 w-5" />,
};

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const counts = getDynamicResourceCounts();
  const { documentary } = siteConfig;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(searchQuery.trim() ? `/search?q=${encodeURIComponent(searchQuery.trim())}` : '/search');
  };

  const quickCards = [
    {
      to: '/biography',
      icon: <User className="h-5 w-5" />,
      label: { ml: 'ജീവിതവും ചരിത്രവും', en: 'Life & History', ar: 'السيرة والتاريخ' },
      count: `${timelineEvents.length} milestones`,
      color: 'bg-emerald-deep',
    },
    {
      to: '/library',
      icon: <BookMarked className="h-5 w-5" />,
      label: { ml: 'കിതാബുകളും ഗ്രന്ഥങ്ങളും', en: 'Books & Texts', ar: 'الكتب والمؤلفات' },
      count: `${counts.booksAndPdfs}`,
      color: 'bg-brown-medium',
    },
    {
      to: '/videos',
      icon: <Video className="h-5 w-5" />,
      label: { ml: 'വീഡിയോകൾ', en: 'Videos', ar: 'الفيديوهات' },
      count: `${counts.videos}`,
      color: 'bg-emerald-rich',
    },
    {
      to: '/documentary',
      icon: <Film className="h-5 w-5" />,
      label: { ml: 'AI ഡോക്യുമെന്ററി', en: 'AI Documentary', ar: 'الوثائقي' },
      count: documentary.duration,
      color: 'bg-gold-muted',
    },
    {
      to: '/theories',
      icon: <Sparkles className="h-5 w-5" />,
      label: { ml: 'ആശയങ്ങളും സിദ്ധാന്തങ്ങളും', en: 'Ideas & Theories', ar: 'الأفكار والنظريات' },
      count: `${counts.theories}`,
      color: 'bg-emerald-deep',
    },
    {
      to: '/research',
      icon: <FileText className="h-5 w-5" />,
      label: { ml: 'ഗവേഷണ പഠനങ്ങൾ', en: 'Research Studies', ar: 'الأبحاث والدراسات' },
      count: `${counts.researchPapers}`,
      color: 'bg-brown-dark',
    },
    {
      to: '/library',
      icon: <Library className="h-5 w-5" />,
      label: { ml: 'ഡിജിറ്റൽ ലൈബ്രറി', en: 'Digital Library', ar: 'المكتبة الرقمية' },
      count: `${counts.booksAndPdfs} PDFs & Books`,
      color: 'bg-emerald-muted',
    },
    {
      to: '/materials',
      icon: <FileSpreadsheet className="h-5 w-5" />,
      label: ui.nav.materials,
      count: `${counts.studyMaterials} PDFs`,
      color: 'bg-brown-medium',
    },
  ];

  const featuredTimeline = [timelineEvents[0], timelineEvents[4], timelineEvents[6], timelineEvents[9]];
  const featuredBooks = booksData.slice(0, 3);
  const featuredVideos = videosData.slice(0, 3);

  return (
    <div>
      <PageHead title={t(ui.siteName)} description={t(ui.hero.intro)} />

      {/* HERO SECTION */}
      <section className="islamic-pattern relative overflow-hidden border-b border-gold-antique/25 py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="manuscript-card mx-auto max-w-sm overflow-hidden p-3">
              <div className="relative overflow-hidden rounded-xl border border-gold-antique/30">
                <img
                  src="./images/ibn-khaldun-portrait.jpg"
                  alt="Artistic reconstruction portrait of Ibn Khaldun (1332–1406)"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-3 text-center">
                  <p className="text-[11px] font-medium text-ivory-warm/95">
                    {t(ui.hero.portraitCaption)}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="inline-block rounded-full border border-gold-antique/40 bg-gold-soft/70 px-3.5 py-1 text-xs font-semibold text-brown-dark dark:bg-night-card dark:text-gold-antique">
              {t(ui.hero.badge)}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-emerald-deep dark:text-ivory-warm sm:text-4xl">
              ഇബ്നു ഖൽദൂൻ <span className="text-gold-antique">|</span> Ibn Khaldun{' '}
              <span className="text-gold-antique">|</span>{' '}
              <span className="font-arabic">ابن خلدون</span>
            </h1>

            <p className="mt-2 text-lg font-bold tracking-widest text-gold-muted dark:text-gold-antique">
              1332 – 1406
            </p>

            <p className="mt-4 text-base leading-relaxed text-brown-medium dark:text-ivory-parchment/85 sm:text-lg">
              {t(ui.hero.intro)}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/biography"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-deep px-5 py-3 text-sm font-semibold text-ivory-warm shadow-sm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg dark:hover:bg-gold-bright"
              >
                <BookOpen className="h-4 w-4" />
                {t(ui.hero.exploreBtn)}
              </Link>
              <Link
                to="/documentary"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-deep/30 bg-ivory-card px-5 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-emerald-tint dark:border-gold-antique/35 dark:bg-night-card dark:text-gold-antique dark:hover:bg-night-surface"
              >
                <Film className="h-4 w-4" />
                {t(ui.hero.watchDocBtn)}
              </Link>
              <Link
                to="/library"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-antique/40 bg-gold-soft/60 px-5 py-3 text-sm font-semibold text-brown-dark transition hover:bg-gold-soft dark:border-night-border dark:bg-night-surface dark:text-ivory-warm"
              >
                <Library className="h-4 w-4" />
                {t(ui.hero.libraryBtn)}
              </Link>
            </div>

            {/* Global Search Bar */}
            <form onSubmit={handleSearch} className="mt-7">
              <div className="relative flex items-center">
                <Search className="absolute start-4 h-5 w-5 text-brown-light" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(ui.hero.searchPlaceholder)}
                  className="w-full rounded-2xl border border-gold-antique/40 bg-ivory-card py-3.5 pe-24 ps-12 text-sm text-brown-dark shadow-manuscript focus:border-emerald-deep focus:outline-none dark:border-night-border dark:bg-night-card dark:text-ivory-warm"
                />
                <button
                  type="submit"
                  className="absolute end-2 rounded-xl bg-emerald-deep px-4 py-2 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
                >
                  {t(ui.nav.search)}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* QUICK NAVIGATION CARDS WITH DYNAMIC COUNTS */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 className="mb-6 text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
          {t(ui.sections.quickNav)}
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {quickCards.map((card, idx) => (
            <Link
              key={`${card.to}-${idx}`}
              to={card.to}
              className="manuscript-card group flex flex-col items-center justify-center p-4 text-center hover:-translate-y-0.5 hover:border-emerald-deep/40"
            >
              <div className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl ${card.color} text-ivory-warm shadow-sm`}>
                {card.icon}
              </div>
              <span className="text-xs font-semibold text-brown-dark dark:text-ivory-warm">
                {t(card.label)}
              </span>
              <span className="mt-1 rounded-full bg-gold-soft/80 px-2 py-0.5 text-[10px] font-bold text-brown-medium dark:bg-night-surface dark:text-gold-antique">
                {card.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED AI DOCUMENTARY SECTION */}
      <section className="border-y border-gold-antique/20 bg-ivory-parchment/55 py-12 dark:border-night-border dark:bg-night-surface/50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
              <Film className="h-3.5 w-3.5" />
              AI Documentary • {documentary.duration}
            </span>
            <h2 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
              {t(documentary.title)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brown-medium dark:text-ivory-parchment/85 sm:text-base">
              {language === 'ml'
                ? 'ഇബ്നു ഖൽദൂന്റെ ജീവിതം, അൽ-മുഖദ്ദിമയുടെ രചന, സാമൂഹ്യശാസ്ത്ര-സാമ്പത്തിക ചിന്തകൾ എന്നിവ ലളിതമായി അവതരിപ്പിക്കുന്ന മലയാളം AI ഡോക്യുമെന്ററി നേരിട്ട് കാണുക.'
                : language === 'ar'
                ? 'شاهد الفيلم الوثائقي التعريفي باللغة المالايالامية حول حياة ابن خلدون وإسهاماته الفكرية الخالدة.'
                : 'Watch our featured Malayalam AI documentary introducing Ibn Khaldun’s life, travels, and intellectual legacy directly within the encyclopedia.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/documentary"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-deep px-5 py-2.5 text-xs font-bold text-ivory-warm transition hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
              >
                <Film className="h-4 w-4" />
                {language === 'ml' ? 'ഡോക്യുമെന്ററി പേജ് & സ്ക്രിപ്റ്റ്' : language === 'ar' ? 'صفحة الوثائقي والنص' : 'Full Documentary & Transcript'}
              </Link>
              <a
                href={documentary.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-antique/40 bg-ivory-card px-4 py-2.5 text-xs font-bold text-brown-dark hover:bg-gold-soft dark:border-night-border dark:bg-night-card dark:text-gold-antique"
              >
                <Youtube className="h-4 w-4 text-red-600" />
                {language === 'ml' ? 'YouTube-ൽ കാണുക' : language === 'ar' ? 'شاهد على يوتيوب' : 'Watch on YouTube'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="manuscript-card w-full max-w-[300px] overflow-hidden p-2.5">
              <iframe
                src={documentary.youtubeEmbedUrl}
                title={t(documentary.title)}
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                className="aspect-[9/16] w-full rounded-xl bg-black"
              />
            </div>
          </div>
        </div>
      </section>

      {/* MAJOR INTELLECTUAL CONTRIBUTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
            {t(ui.sections.intellectualContributions)}
          </h2>
          <Link
            to="/theories"
            className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold-antique"
          >
            {t(ui.sections.viewAll)} →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {theoriesData.map((th) => (
            <Link
              key={th.slug}
              to={`/theories/${th.slug}`}
              className="manuscript-card group flex flex-col justify-between p-6 hover:-translate-y-0.5 hover:border-emerald-deep/45"
            >
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-tint text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                  {theoryIcons[th.icon] || <BookOpen className="h-5 w-5" />}
                </div>
                <h3 className="text-lg font-bold text-brown-dark group-hover:text-emerald-deep dark:text-ivory-warm dark:group-hover:text-gold-antique">
                  {t(th.title)}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-brown-medium dark:text-ivory-parchment/80">
                  {t(th.beginnerSummary)}
                </p>
              </div>
              <span className="mt-4 inline-block text-xs font-bold text-emerald-deep dark:text-gold-antique">
                {t(ui.sections.readMore)} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LIFE TIMELINE PREVIEW */}
      <section className="border-y border-gold-antique/20 bg-ivory-parchment/55 py-14 dark:border-night-border dark:bg-night-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
              {t(ui.sections.timelinePreview)}
            </h2>
            <Link to="/timeline" className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold-antique">
              {t(ui.sections.viewAll)} →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTimeline.map((ev) => (
              <Link
                key={ev.id}
                to="/timeline"
                className="manuscript-card p-5 hover:border-emerald-deep/45"
              >
                <span className="inline-block rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                  {ev.year}
                </span>
                <h3 className="mt-2.5 text-base font-bold text-brown-dark dark:text-ivory-warm">
                  {t(ev.title)}
                </h3>
                <p className="mt-1 text-xs font-medium text-emerald-deep dark:text-gold-antique/85">
                  {t(ev.location)}
                </p>
                <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/80">
                  {t(ev.summary)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED BOOKS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
            {t(ui.sections.featuredBooks)}
          </h2>
          <Link to="/library" className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold-antique">
            {t(ui.sections.viewAll)} →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredBooks.map((book) => (
            <div key={book.id} className="manuscript-card flex flex-col justify-between p-6">
              <div>
                <div
                  className="mb-4 flex h-28 items-center justify-center rounded-xl p-4 text-center text-ivory-warm shadow-inner"
                  style={{ backgroundColor: book.coverColor }}
                >
                  <p className="font-arabic text-xl font-bold text-gold-soft">{book.arabicTitle}</p>
                </div>
                <h3 className="text-base font-bold text-brown-dark dark:text-ivory-warm">
                  {t(book.title)}
                </h3>
                <p className="mt-1 text-xs text-brown-light dark:text-ivory-parchment/70">
                  {t(book.author)} • {book.year}
                </p>
                <p className="mt-2.5 line-clamp-3 text-sm text-brown-medium dark:text-ivory-parchment/80">
                  {t(book.description)}
                </p>
              </div>
              <Link
                to="/library"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:underline dark:text-gold-antique"
              >
                {t(ui.sections.readMore)} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED VIDEOS */}
      <section className="border-t border-gold-antique/20 bg-ivory-parchment/55 py-14 dark:border-night-border dark:bg-night-surface/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-emerald-deep dark:text-gold-antique sm:text-2xl">
              {t(ui.sections.featuredVideos)}
            </h2>
            <Link to="/videos" className="text-sm font-semibold text-emerald-deep hover:underline dark:text-gold-antique">
              {t(ui.sections.viewAll)} →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredVideos.map((vid) => (
              <Link
                key={vid.id}
                to="/videos"
                className="manuscript-card group overflow-hidden hover:border-emerald-deep/45"
              >
                <div className="relative aspect-video bg-night-surface">
                  {vid.youtubeId && (
                    <img
                      src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt={t(vid.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-antique text-night-bg shadow-lg">
                      <Play className="h-5 w-5 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full bg-emerald-tint px-2.5 py-0.5 text-[11px] font-bold text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                    {vid.category} • {vid.language.toUpperCase()}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-brown-dark dark:text-ivory-warm">
                    {t(vid.title)}
                  </h3>
                  {vid.channel && (
                    <p className="mt-1 text-xs text-brown-light dark:text-ivory-parchment/70">{vid.channel}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
