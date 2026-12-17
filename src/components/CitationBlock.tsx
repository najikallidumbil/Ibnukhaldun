import React from 'react';
import { BookOpen, ExternalLink, FileText, Globe, Lock, Unlock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ReferenceItem } from '../types/content';

interface CitationBlockProps {
  references: ReferenceItem[];
  title?: string;
}

export const CitationBlock: React.FC<CitationBlockProps> = ({ references, title }) => {
  const { language } = useLanguage();

  const heading =
    title ||
    (language === 'ml'
      ? 'അവലംബങ്ങളും പ്രാമാണിക സ്രോതസ്സുകളും'
      : language === 'ar'
      ? 'المراجع والمصادر الموثقة'
      : 'Verified Academic References & Sources');

  return (
    <div className="mt-6 border-t border-gold-antique/25 pt-5">
      <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-deep dark:text-gold-antique">
        {heading}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {references.map((ref, idx) => (
          <li
            key={idx}
            className="rounded-xl border border-gold-antique/20 bg-ivory-parchment/50 p-3 text-xs dark:border-night-border dark:bg-night-surface"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {ref.sourceType && (
                  <span className="rounded-full bg-emerald-tint px-2 py-0.5 text-[10px] font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
                    {ref.sourceType}
                  </span>
                )}
                {ref.access && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      ref.access === 'open'
                        ? 'bg-emerald-deep/10 text-emerald-deep dark:text-gold-soft'
                        : 'bg-amber-100 text-amber-900 dark:bg-night-card dark:text-amber-300'
                    }`}
                  >
                    {ref.access === 'open' ? <Unlock className="h-2.5 w-2.5" /> : <Lock className="h-2.5 w-2.5" />}
                    {ref.access === 'open' ? 'Open Access' : 'Paywalled / Institutional'}
                  </span>
                )}
              </div>
              {ref.doi && (
                <span className="font-mono text-[10px] text-brown-light dark:text-ivory-parchment/70">
                  DOI: {ref.doi}
                </span>
              )}
            </div>

            <p className="mt-1.5 font-medium text-brown-dark dark:text-ivory-warm">{ref.citation}</p>

            {(ref.volume || ref.chapter || ref.page || ref.publisher || ref.year) && (
              <p className="mt-1 text-[11px] text-brown-light dark:text-ivory-parchment/70">
                {[ref.publisher, ref.year, ref.volume, ref.chapter, ref.page].filter(Boolean).join(' • ')}
              </p>
            )}

            {(ref.url || ref.pdfUrl || ref.doi) && (
              <div className="mt-2 flex flex-wrap gap-2">
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-deep px-2.5 py-1 text-[11px] font-bold text-ivory-warm hover:bg-emerald-rich dark:bg-gold-antique dark:text-night-bg"
                  >
                    <Globe className="h-3 w-3" />
                    {ref.sourceType === 'Primary Source' ? 'Read Original' : 'View Source'}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
                {ref.pdfUrl && (
                  <a
                    href={ref.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-deep/30 px-2.5 py-1 text-[11px] font-bold text-emerald-deep hover:bg-emerald-tint dark:border-gold-antique/35 dark:text-gold-antique"
                  >
                    <FileText className="h-3 w-3" />
                    View PDF
                  </a>
                )}
                {ref.doi && !ref.url?.includes('doi.org') && (
                  <a
                    href={`https://doi.org/${ref.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-gold-antique/35 px-2.5 py-1 text-[11px] font-semibold text-brown-medium hover:bg-ivory-parchment dark:border-night-border dark:text-ivory-parchment/80"
                  >
                    <BookOpen className="h-3 w-3" />
                    Open Reference
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
