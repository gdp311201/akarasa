'use client';

import type { ClosingData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface ClosingProps {
  data: ClosingData;
  className?: string;
}

export function Closing({ data, className }: ClosingProps) {
  return (
    <div className={cn('bg-akar-gelap px-6 py-20 text-center text-akar-putih', className)}>
      <ScrollReveal direction="fade" className="max-w-xl mx-auto">
        <p className="font-display text-lg sm:text-xl leading-relaxed opacity-90 mb-8">
          {data.message}
        </p>
        <div className="my-8">
          <div className="inline-block h-px w-16 bg-akar-pasir/60" />
        </div>
        <p className="font-display text-4xl sm:text-5xl mb-2">{data.coupleSignature}</p>
        {data.footerNote && (
          <p className="text-xs uppercase tracking-[0.3em] text-akar-pasir mt-6">{data.footerNote}</p>
        )}
        <p className="text-xs text-akar-pasir/60 mt-8">
          Powered by <a href="https://akarasa.id" className="hover:underline">akarasa</a>
        </p>
      </ScrollReveal>
    </div>
  );
}
