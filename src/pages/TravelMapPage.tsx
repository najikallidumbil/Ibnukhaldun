import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { RelatedStudyPdfs } from '../components/RelatedStudyPdfs';
import { useLanguage } from '../context/LanguageContext';
import { travelLocations } from '../content/travelMapData';
import { ui } from '../content/translations/ui';
import { TravelLocation } from '../types/content';

export const TravelMapPage: React.FC = () => {
  const { language, t } = useLanguage();
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMap = useRef<L.Map | null>(null);
  const [selected, setSelected] = useState<TravelLocation>(travelLocations[0]);

  useEffect(() => {
    if (!mapRef.current || leafletMap.current) return;

    const map = L.map(mapRef.current, {
      center: [32.5, 14.0],
      zoom: 4,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    // Draw confirmed & approximate route segments
    for (let i = 0; i < travelLocations.length - 1; i++) {
      const a = travelLocations[i];
      const b = travelLocations[i + 1];
      const isApprox = a.routeType === 'approximate' || b.routeType === 'approximate';
      L.polyline([a.coords, b.coords], {
        color: isApprox ? '#C5A059' : '#0F3D2E',
        weight: 3,
        opacity: 0.85,
        dashArray: isApprox ? '7, 7' : undefined,
      }).addTo(map);
    }

    // Add custom circle markers
    travelLocations.forEach((loc) => {
      const marker = L.circleMarker(loc.coords, {
        radius: 8,
        fillColor: loc.routeType === 'confirmed' ? '#0F3D2E' : '#C5A059',
        color: '#FAF6EE',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.95,
      }).addTo(map);

      marker.bindTooltip(`${loc.order}. ${loc.name.en} (${loc.period})`, {
        direction: 'top',
      });

      marker.on('click', () => {
        setSelected(loc);
      });
    });

    leafletMap.current = map;

    return () => {
      map.remove();
      leafletMap.current = null;
    };
  }, []);

  const focusLocation = (loc: TravelLocation) => {
    setSelected(loc);
    if (leafletMap.current) {
      leafletMap.current.flyTo(loc.coords, 6, { duration: 0.8 });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.map)} />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.map)}
        </h1>
        <p className="mt-1 text-sm text-brown-medium dark:text-ivory-parchment/80">
          {language === 'ml'
            ? 'ടുണീസ് മുതൽ ഡമാസ്കസ് വരെയും സെവിയ്യ മുതൽ മക്ക വരെയുമുള്ള ഇബ്നു ഖൽദൂന്റെ ചരിത്ര യാത്രകൾ. ഒരു നഗരത്തിൽ ക്ലിക്ക് ചെയ്ത് വിശദാംശങ്ങൾ കാണുക.'
            : language === 'ar'
            ? 'رحلات ابن خلدون التاريخية من إشبيلية وتونس وفاس إلى القاهرة ومكة ودمشق. انقر على أي مدينة لعرض التفاصيل.'
            : 'Explore Ibn Khaldun’s journeys across the Mediterranean and Middle East (1332–1406). Click any city marker or card for historical details.'}
        </p>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 bg-emerald-deep" />
            <span className="text-brown-dark dark:text-ivory-warm">
              {language === 'ml'
                ? 'സ്ഥിരീകരിച്ച ചരിത്ര യാത്രകൾ'
                : language === 'ar'
                ? 'رحلات تاريخية مؤكدة'
                : 'Confirmed Historical Journeys'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-0.5 w-6 border-t-2 border-dashed border-gold-antique" />
            <span className="text-brown-dark dark:text-ivory-warm">
              {language === 'ml'
                ? 'ഏകദേശ ഇടക്കാല സഞ്ചാര പാതകൾ'
                : language === 'ar'
                ? 'مسارات تقريبية'
                : 'Approximate Regional Routes'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Map Container */}
        <div className="lg:col-span-7">
          <div className="manuscript-card overflow-hidden p-2">
            <div ref={mapRef} className="h-[420px] w-full rounded-xl sm:h-[520px]" />
          </div>
        </div>

        {/* Selected City Panel */}
        <div className="lg:col-span-5">
          <div className="manuscript-card p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-brown-dark dark:bg-night-surface dark:text-gold-antique">
                {selected.period}
              </span>
              <span className="rounded-full bg-emerald-tint px-2.5 py-0.5 text-[11px] font-bold text-emerald-deep dark:bg-night-surface dark:text-gold-antique">
                {selected.routeType === 'confirmed'
                  ? language === 'ml'
                    ? 'സ്ഥിരീകരിച്ചത്'
                    : language === 'ar'
                    ? 'مؤكد'
                    : 'Confirmed'
                  : language === 'ml'
                  ? 'ഏകദേശം'
                  : language === 'ar'
                  ? 'تقريبي'
                  : 'Approximate'}
              </span>
            </div>

            <h2 className="mt-3 flex items-center gap-2 text-2xl font-bold text-emerald-deep dark:text-ivory-warm">
              <MapPin className="h-5 w-5 text-gold-antique" />
              {t(selected.name)}
            </h2>
            <p className="text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
              {t(selected.region)}
            </p>

            <div className="mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gold-muted dark:text-gold-antique">
                {language === 'ml' ? 'യാത്രയുടെ ലക്ഷ്യം' : language === 'ar' ? 'الغرض من الإقامة' : 'Purpose of Visit'}
              </h3>
              <p className="mt-1 text-sm text-brown-dark dark:text-ivory-warm">{t(selected.purpose)}</p>
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gold-muted dark:text-gold-antique">
                {language === 'ml' ? 'പ്രധാന സംഭവങ്ങൾ' : language === 'ar' ? 'أبرز الأحداث' : 'Key Historical Events'}
              </h3>
              <ul className="mt-1.5 space-y-1.5 text-sm text-brown-medium dark:text-ivory-parchment/85">
                {selected.events.map((ev, i) => (
                  <li key={i}>• {t(ev)}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 rounded-xl bg-ivory-parchment/70 p-3.5 text-sm text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/85">
              <strong className="text-emerald-deep dark:text-gold-antique">
                {language === 'ml' ? 'ചരിത്ര പശ്ചാത്തലം: ' : language === 'ar' ? 'السياق التاريخي: ' : 'Context: '}
              </strong>
              {t(selected.context)}
            </div>
          </div>

          {/* City Selector Chips */}
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {travelLocations.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => focusLocation(loc)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  selected.id === loc.id
                    ? 'border-emerald-deep bg-emerald-deep text-ivory-warm dark:border-gold-antique dark:bg-gold-antique dark:text-night-bg'
                    : 'border-gold-antique/30 bg-ivory-card text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:bg-night-card dark:text-ivory-warm'
                }`}
              >
                <Navigation className="h-3 w-3 shrink-0" />
                <span className="truncate">{t(loc.name)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <RelatedStudyPdfs topic="map" />
    </div>
  );
};
