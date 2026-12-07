'use client';

import { useState } from 'react';
import type { GalleryData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface GalleryProps {
  data: GalleryData;
  className?: string;
}

export function Gallery({ data, className }: GalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className={cn('bg-akar-putih px-6 py-16', className)}>
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="fade" className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap">Our Moments</h2>
          <p className="text-netral-700 mt-3">Momen-momen indah yang kami abadikan</p>
        </ScrollReveal>

        <ScrollReveal direction="up">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {data.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => data.lightbox !== false && setLightbox(idx)}
                className={cn(
                  'group relative overflow-hidden rounded-xl shadow-sm',
                  idx % 5 === 0 && 'col-span-2 row-span-2',
                )}
              >
                <img
                  src={img.url}
                  alt={img.alt ?? ''}
                  loading="lazy"
                  className="w-full h-40 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-akar-gelap/0 group-hover:bg-akar-gelap/10 transition-colors" />
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Lightbox */}
      {lightbox !== null && data.images[lightbox] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-akar-gelap/90 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-akar-putih/80 hover:text-akar-putih"
            onClick={() => setLightbox(null)}
            aria-label="Tutup"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <img
            src={data.images[lightbox]!.url}
            alt={data.images[lightbox]!.alt ?? ''}
            className="max-h-[85vh] max-w-full object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
