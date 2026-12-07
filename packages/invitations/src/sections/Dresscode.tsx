'use client';

import type { DresscodeData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface DresscodeProps {
  data: DresscodeData;
  className?: string;
}

export function Dresscode({ data, className }: DresscodeProps) {
  return (
    <div className={cn('flex min-h-[60vh] items-center justify-center bg-akar-krem px-6 py-16', className)}>
      <ScrollReveal direction="fade" className="max-w-2xl text-center">
        <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap mb-4">Dresscode</h2>
        {data.note && <p className="text-netral-700 leading-relaxed mb-8">{data.note}</p>}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {data.swatches.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center">
              <div
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-full shadow-md ring-4 ring-akar-putih"
                style={{ backgroundColor: swatch.hex }}
                aria-label={swatch.name}
              />
              <span className="mt-3 text-sm text-akar-tanah">{swatch.name}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
