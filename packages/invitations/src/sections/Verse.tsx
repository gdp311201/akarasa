'use client';

import type { TemplateVerse } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface VerseProps {
  data: TemplateVerse;
  className?: string;
}

export function Verse({ data, className }: VerseProps) {
  return (
    <div className={cn('flex min-h-screen items-center justify-center bg-akar-gelap px-6 py-16', className)}>
      <ScrollReveal direction="fade" duration={1400} className="max-w-2xl text-center text-akar-putih">
        {data.type === 'quran' && data.arabic && (
          <p
            className="text-2xl sm:text-3xl leading-loose mb-8"
            style={{ fontFamily: 'Amiri, Scheherazade New, serif', direction: 'rtl' }}
          >
            {data.arabic}
          </p>
        )}
        <p className="font-display text-lg sm:text-xl leading-relaxed italic opacity-90">
          {data.text}
        </p>
        <p className="mt-6 text-sm uppercase tracking-[0.2em] text-akar-pasir">
          {data.source}
        </p>
      </ScrollReveal>
    </div>
  );
}
