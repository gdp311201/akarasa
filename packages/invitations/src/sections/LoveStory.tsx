'use client';

import type { LoveStoryData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface LoveStoryProps {
  data: LoveStoryData;
  className?: string;
}

export function LoveStory({ data, className }: LoveStoryProps) {
  return (
    <div className={cn('bg-akar-krem px-6 py-16', className)}>
      <div className="max-w-3xl mx-auto">
        <ScrollReveal direction="fade" className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap">Our Love Story</h2>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 h-full w-px bg-akar-pasir/60 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {data.chapters.map((chapter, idx) => (
              <ScrollReveal
                key={chapter.id}
                direction={idx % 2 === 0 ? 'right' : 'left'}
                className={cn(
                  'relative sm:grid sm:grid-cols-2 sm:gap-8',
                  idx % 2 === 1 && 'sm:[&>*:first-child]:order-2',
                )}
              >
                <div className="text-center sm:text-right">
                  {chapter.date && (
                    <p className="text-xs uppercase tracking-[0.2em] text-akar-kayu mb-1">{chapter.date}</p>
                  )}
                  <h3 className="font-display text-2xl text-akar-tanah mb-3">{chapter.title}</h3>
                  <p className="text-sm text-netral-700 leading-relaxed">{chapter.body}</p>
                </div>
                {chapter.image && (
                  <div className="mt-4 sm:mt-0 sm:order-2">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="rounded-2xl shadow-md w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                {/* Timeline dot */}
                <div className="absolute left-1/2 top-2 -translate-x-1/2 hidden sm:block">
                  <div className="h-3 w-3 rounded-full bg-akar-tanah ring-4 ring-akar-krem" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {data.closingQuote && (
          <ScrollReveal direction="fade" className="mt-12 text-center max-w-xl mx-auto">
            <blockquote className="font-display text-xl italic text-akar-gelap leading-relaxed">
              "{data.closingQuote.text}"
            </blockquote>
            <p className="mt-3 text-sm uppercase tracking-wider text-akar-kayu">— {data.closingQuote.author}</p>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
