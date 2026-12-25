'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '@/data/media';

interface PhotoGalleryProps {
  images: MediaAsset[];
  altPrefix: string;
  initialCount?: number;
  columns?: 'grid-3' | 'grid-4';
}

export function PhotoGallery({ images, altPrefix, initialCount = 12, columns = 'grid-4' }: PhotoGalleryProps) {
  const [showAll, setShowAll] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const visible = showAll ? images : images.slice(0, initialCount);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, images.length]);

  const gridCols =
    columns === 'grid-3'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

  return (
    <div>
      <div className={`grid gap-3 sm:gap-4 ${gridCols}`}>
        {visible.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActiveIdx(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 text-left shadow-xs transition-all hover:border-sky-400/70 hover:shadow-md cursor-pointer"
          >
            <img
              src={img.src}
              alt={`${altPrefix} ${i + 1}`}
              width={img.width}
              height={img.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {images.length > initialCount && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-sky-500 hover:text-sky-700 cursor-pointer"
          >
            {showAll ? `Show fewer (${initialCount})` : `View all ${images.length} photos`}
          </button>
        </div>
      )}

      <AnimatePresence>
        {activeIdx !== null && images[activeIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
            onClick={() => setActiveIdx(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((activeIdx - 1 + images.length) % images.length);
              }}
              aria-label="Previous photo"
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="max-h-[85vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={images[activeIdx].src}
                alt={`${altPrefix} ${activeIdx + 1}`}
                className="max-h-[82vh] w-auto rounded-xl object-contain shadow-2xl"
              />
              <div className="mt-2 text-center font-mono-tech text-xs text-slate-300">
                {activeIdx + 1} / {images.length}
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((activeIdx + 1) % images.length);
              }}
              aria-label="Next photo"
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
