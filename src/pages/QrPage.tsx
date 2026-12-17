import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Printer, QrCode, Share2 } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { ui } from '../content/translations/ui';

const sectionTargets = [
  { id: 'home', label: { ml: 'ഹോംപേജ് (പ്രധാന QR)', en: 'Homepage (Main QR)', ar: 'الصفحة الرئيسية' }, hash: '' },
  { id: 'biography', label: { ml: 'ജീവചരിത്രം', en: 'Biography', ar: 'السيرة الذاتية' }, hash: '#/biography' },
  { id: 'map', label: { ml: 'യാത്രാ ഭൂപടം', en: 'Travel Map', ar: 'خريطة الرحلات' }, hash: '#/map' },
  { id: 'library', label: { ml: 'ഡിജിറ്റൽ ലൈബ്രറി', en: 'Digital Library', ar: 'المكتبة الرقمية' }, hash: '#/library' },
  { id: 'theories', label: { ml: 'സിദ്ധാന്തങ്ങൾ', en: 'Theories', ar: 'النظريات' }, hash: '#/theories' },
];

export const QrPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedSection, setSelectedSection] = useState(sectionTargets[0]);
  const [pngUrl, setPngUrl] = useState<string>('');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Always use the configurable production URL (never localhost)
  const baseUrl = siteConfig.productionUrl.replace(/\/+$/, '') + '/';
  const targetUrl = selectedSection.hash ? `${baseUrl}${selectedSection.hash}` : baseUrl;

  useEffect(() => {
    QRCode.toDataURL(targetUrl, {
      width: 512,
      margin: 2,
      color: { dark: '#0F3D2E', light: '#FFFFFF' },
    }).then(setPngUrl);

    QRCode.toString(targetUrl, {
      type: 'svg',
      margin: 2,
      color: { dark: '#0F3D2E', light: '#FFFFFF' },
    }).then(setSvgMarkup);
  }, [targetUrl]);

  const downloadSvg = () => {
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ibn-khaldun-qr-${selectedSection.id}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWebsite = async () => {
    if (navigator.share) {
      await navigator.share({
        title: t(ui.siteName),
        text: t(ui.hero.intro),
        url: targetUrl,
      });
    } else {
      copyLink();
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.qr)} />

      <div className="no-print mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <QrCode className="h-4 w-4" />
          <span>Exhibition & Seminar QR System</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.qr)}
        </h1>
        <p className="mt-1 text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'പ്രദർശനങ്ങൾക്കും സെമിനാറുകൾക്കുമായി A4 പോസ്റ്റർ പ്രിന്റ് ചെയ്യുകയോ PNG / SVG ആയി QR കോഡ് ഡൗൺലോഡ് ചെയ്യുകയോ ചെയ്യാം.'
            : language === 'ar'
            ? 'يمكنك تحميل رمز الاستجابة السريعة بصيغتي PNG و SVG أو طباعة ملصق المعرض بحجم A4.'
            : 'Download high-resolution PNG/SVG QR codes or print the A4 exhibition poster. Configured to always point to the production URL.'}
        </p>

        {/* Section Selector */}
        <div className="mt-4 flex flex-wrap gap-2">
          {sectionTargets.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSection(sec)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedSection.id === sec.id
                  ? 'bg-emerald-deep text-ivory-warm dark:bg-gold-antique dark:text-night-bg'
                  : 'border border-gold-antique/30 bg-ivory-card text-brown-medium dark:border-night-border dark:bg-night-card dark:text-ivory-parchment/80'
              }`}
            >
              {t(sec.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls & Downloads */}
        <div className="no-print space-y-5 lg:col-span-5">
          <div className="manuscript-card p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
              Production URL
            </h2>
            <p className="mt-2 break-all rounded-xl bg-ivory-parchment/80 p-3 font-mono text-xs text-brown-dark dark:bg-night-surface dark:text-ivory-warm">
              {targetUrl}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {pngUrl && (
                <a
                  href={pngUrl}
                  download={`ibn-khaldun-qr-${selectedSection.id}.png`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-deep px-3.5 py-2.5 text-xs font-bold text-ivory-warm hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
                >
                  <Download className="h-4 w-4" />
                  Download PNG
                </a>
              )}
              <button
                type="button"
                onClick={downloadSvg}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-deep/35 px-3.5 py-2.5 text-xs font-bold text-emerald-deep dark:border-gold-antique/35 dark:text-gold-antique"
              >
                <Download className="h-4 w-4" />
                Download SVG
              </button>
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-antique/35 px-3.5 py-2.5 text-xs font-bold text-brown-dark dark:border-night-border dark:text-ivory-warm"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-deep" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
              <button
                type="button"
                onClick={shareWebsite}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-antique/35 px-3.5 py-2.5 text-xs font-bold text-brown-dark dark:border-night-border dark:text-ivory-warm"
              >
                <Share2 className="h-4 w-4" />
                Share
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-antique px-4 py-3 text-sm font-bold text-night-bg transition hover:bg-gold-bright"
            >
              <Printer className="h-4 w-4" />
              {language === 'ml' ? 'A4 പോസ്റ്റർ പ്രിന്റ് ചെയ്യുക' : language === 'ar' ? 'طباعة ملصق A4' : 'Print A4 Exhibition Poster'}
            </button>
          </div>
        </div>

        {/* Printable A4 Exhibition Poster */}
        <div className="lg:col-span-7">
          <div className="print-poster mx-auto max-w-[560px] rounded-2xl border-2 border-emerald-deep bg-ivory-warm p-8 text-center text-brown-dark shadow-manuscript sm:p-12">
            <div className="border border-gold-antique/50 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-muted">
                1332 – 1406 • ابن خلدون | ഇബ്നു ഖൽദൂൻ
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-wide text-emerald-deep sm:text-4xl">
                IBN KHALDUN
              </h2>
              <p className="mt-1 text-base font-bold tracking-[0.2em] text-brown-medium">
                DIGITAL ENCYCLOPEDIA
              </p>

              <div className="my-7 flex justify-center">
                {pngUrl && (
                  <div className="rounded-2xl border-2 border-gold-antique bg-white p-4 shadow-sm">
                    <img
                      src={pngUrl}
                      alt="QR Code to Ibn Khaldun Digital Encyclopedia"
                      className="h-56 w-56 sm:h-64 sm:w-64"
                    />
                  </div>
                )}
              </div>

              <p className="text-lg font-bold uppercase tracking-widest text-emerald-deep">
                Scan to Explore
              </p>
              <p className="mt-2 text-xs font-semibold text-brown-medium sm:text-sm">
                Biography | Books | Videos | Theories | Research | Study Materials
              </p>
              <p className="mt-4 rounded-xl bg-emerald-deep px-4 py-2.5 text-sm font-bold text-ivory-warm">
                ഇബ്നു ഖൽദൂനെ അറിയാൻ QR കോഡ് സ്കാൻ ചെയ്യൂ.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
