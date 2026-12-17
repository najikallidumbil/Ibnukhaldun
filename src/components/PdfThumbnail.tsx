import React, { useEffect, useRef, useState } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = pdfjsWorker;

interface PdfThumbnailProps {
  fileUrl: string;
  alt: string;
}

export const PdfThumbnail: React.FC<PdfThumbnailProps> = ({ fileUrl, alt }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void } | null = null;

    const renderPageOne = async () => {
      try {
        const pdf = await getDocument({ url: fileUrl }).promise;
        if (cancelled) return;
        const page = await pdf.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const viewport = page.getViewport({ scale: 0.65 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const task = page.render({ canvas, canvasContext: ctx, viewport });
        renderTask = task;
        await task.promise;
        if (!cancelled) setLoaded(true);
      } catch {
        // Fallback background remains visible if thumbnail fails
      }
    };

    renderPageOne();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [fileUrl]);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-gold-antique/30 bg-emerald-deep/90">
      <canvas
        ref={canvasRef}
        aria-label={alt}
        className={`h-full w-full object-contain transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-gold-soft/80">
          Loading PDF...
        </div>
      )}
    </div>
  );
};
