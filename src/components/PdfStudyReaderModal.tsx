import React, { useEffect, useRef, useState } from 'react';
import { GlobalWorkerOptions, getDocument, PDFDocumentProxy } from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PdfStudyItem } from '../content/materials/pdfStudyManifest';

GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface PdfStudyReaderModalProps {
  item: PdfStudyItem;
  startFullscreen?: boolean;
  onClose: () => void;
}

export const PdfStudyReaderModal: React.FC<PdfStudyReaderModalProps> = ({
  item,
  startFullscreen = false,
  onClose,
}) => {
  const { language, t } = useLanguage();
  const modalRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(item.pages);
  const [scale, setScale] = useState(1.1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getDocument({ url: item.fileUrl })
      .promise.then((doc) => {
        if (cancelled) return;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setPageNum(1);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [item.fileUrl]);

  useEffect(() => {
    if (startFullscreen && modalRef.current && !document.fullscreenElement) {
      modalRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    }
  }, [startFullscreen]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    let renderTask: { cancel: () => void } | null = null;

    const render = async () => {
      const page = await pdfDoc.getPage(pageNum);
      if (cancelled || !canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const viewport = page.getViewport({ scale });
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const task = page.render({ canvas, canvasContext: ctx, viewport });
      renderTask = task;
      await task.promise.catch(() => {});
    };

    render();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNum, scale]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setPageNum((p) => Math.min(numPages, p + 1));
      if (e.key === 'ArrowLeft') setPageNum((p) => Math.max(1, p - 1));
      if (e.key === 'Escape' && !document.fullscreenElement) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [numPages, onClose]);

  const toggleFullscreen = async () => {
    if (!modalRef.current) return;
    if (!document.fullscreenElement) {
      await modalRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-4">
      <div
        ref={modalRef}
        className="flex h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-gold-antique/40 bg-ivory-card shadow-2xl dark:border-night-border dark:bg-night-card"
      >
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-antique/25 bg-emerald-deep px-3 py-2.5 text-ivory-warm sm:px-4 dark:bg-night-surface">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-xs font-bold text-gold-soft sm:text-sm">{t(item.title)}</h3>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPageNum((p) => Math.max(1, p - 1))}
              disabled={pageNum <= 1}
              aria-label="Previous Page"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[68px] text-center text-xs font-bold">
              {pageNum} / {numPages}
            </span>
            <button
              type="button"
              onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
              disabled={pageNum >= numPages}
              aria-label="Next Page"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="mx-1 h-4 w-px bg-white/20" />

            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.5, Number((s - 0.15).toFixed(2))))}
              aria-label="Zoom Out"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="hidden min-w-[42px] text-center text-xs font-semibold sm:inline-block">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(2.2, Number((s + 0.15).toFixed(2))))}
              aria-label="Zoom In"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle Fullscreen"
              className="rounded-lg bg-white/10 p-1.5 text-ivory-warm hover:bg-white/20"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            <a
              href={item.fileUrl}
              download={item.downloadFilename}
              className="inline-flex items-center gap-1 rounded-lg bg-gold-antique px-2.5 py-1.5 text-xs font-bold text-night-bg hover:bg-gold-bright"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {language === 'ml' ? 'ഡൗൺലോഡ്' : language === 'ar' ? 'تحميل' : 'Download'}
              </span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Reader"
              className="rounded-lg bg-white/15 p-1.5 text-ivory-warm hover:bg-red-500/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Canvas Viewport (mobile-friendly portrait & landscape scrolling) */}
        <div className="flex-1 overflow-auto bg-neutral-200 p-3 dark:bg-night-bg sm:p-6">
          {loading ? (
            <div className="flex h-full items-center justify-center text-sm font-semibold text-brown-medium dark:text-ivory-parchment/80">
              Loading PDF...
            </div>
          ) : (
            <div className="flex min-h-full items-start justify-center">
              <canvas
                ref={canvasRef}
                className="max-w-full rounded-lg bg-white shadow-xl"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
