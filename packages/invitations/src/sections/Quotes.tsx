'use client';

import type { QuoteData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface QuotesProps {
  data: QuoteData;
  className?: string;
}

export function Quotes({ data, className }: QuotesProps) {
  return (
    <div className={cn('flex h-screen items-center justify-center bg-akar-putih px-6', className)}>
      <ScrollReveal direction="fade" duration={1200} className="max-w-2xl text-center">
        <svg viewBox="0 0 32 32" className="mx-auto mb-6 h-8 w-8 opacity-40" fill="currentColor">
          <path d="M9.4 8c-3 0-5.4 2.4-5.4 5.4 0 3 2.4 5.4 5.4 5.4.4 0 .8 0 1.2-.1 0 3.2-2.6 5.8-5.8 5.8v2.5c5 0 9-4 9-9V13.4C13.8 10.4 12.4 8 9.4 8zm14 0c-3 0-5.4 2.4-5.4 5.4 0 3 2.4 5.4 5.4 5.4.4 0 .8 0 1.2-.1 0 3.2-2.6 5.8-5.8 5.8v2.5c5 0 9-4 9-9V13.4C27.8 10.4 26.4 8 23.4 8z" />
        </svg>
        <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl italic leading-relaxed text-akar-gelap">
          {data.text}
        </blockquote>
        <footer className="mt-6 text-sm uppercase tracking-[0.2em] text-akar-kayu">
          — {data.author}
        </footer>
      </ScrollReveal>
    </div>
  );
}
