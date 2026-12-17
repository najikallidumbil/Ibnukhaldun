import React, { useRef, useState } from 'react';
import { Download, ExternalLink, Maximize2, Minimize2, X, ZoomIn, ZoomOut } from 'lucide-react';

interface PdfReaderModalProps {
  title: string;
  previewUrl: string;
  downloadUrl?: string;
  driveUrl?: string;
  onClose: () => void;
}

export const PdfReaderModal: React.FC<PdfReaderModalProps> = ({
  title,
  previewUrl,
  downloadUrl,
  driveUrl,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [zoomLevel, setZoomLevel] = useState<'compact' | 'standard' | 'wide'>('standard');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const widthClass =
    zoomLevel === 'compact'
      ? 'max-w-3xl'
      : zoomLevel === 'wide'
      ? 'max-w-7xl'
      : 'max-w-5xl';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2 sm:p-4">
      <div
        ref={containerRef}
        className={`flex h-[92vh] w-full ${widthClass} flex-col overflow-hidden rounded-2xl border border-gold-antique/40 bg-ivory-card shadow-2xl dark:border-night-border dark:bg-night-card`}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-antique/25 bg-emerald-deep px-4 py-3 text-ivory-warm dark:bg-night-surface">
          <h3 className="line-clamp-1 max-w-md text-sm font-bold text-gold-soft">{title}</h3>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => (z === 'wide' ? 'standard' : 'compact'))}
              title="Zoom Out / Compact View"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => (z === 'compact' ? 'standard' : 'wide'))}
              title="Zoom In / Wide View"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              title="Toggle Fullscreen"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            {downloadUrl && (
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-gold-antique px-2.5 py-1.5 text-xs font-bold text-night-bg hover:bg-gold-bright"
              >
                <Download className="h-3.5 w-3.5" />
                PDF
              </a>
            )}
            {driveUrl && (
              <a
                href={driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-ivory-warm hover:bg-white/25"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Drive
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF Reader"
              className="rounded-lg bg-white/15 p-1.5 text-ivory-warm hover:bg-red-500/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded Google Drive Preview */}
        <iframe
          src={previewUrl}
          title={title}
          allow="autoplay; fullscreen"
          className="h-full w-full flex-1 bg-neutral-100 dark:bg-night-bg"
        />
      </div>
    </div>
  );
};
