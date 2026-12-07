'use client';

import type { InvitationData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface CoverProps {
  data: InvitationData['cover'];
  className?: string;
}

/**
 * Cover section — first stage scene.
 * Renders: cover background (foto/video), "The Wedding of" eyebrow,
 * couple name big, date label.
 */
export function Cover({ data, className }: CoverProps) {
  return (
    <div className={cn('relative flex h-screen flex-col items-center justify-center overflow-hidden', className)}>
      {/* Background */}
      {data.videoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          src={data.videoUrl}
        />
      ) : data.backgroundUrl ? (
        <img
          src={data.backgroundUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
      ) : null}

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

      {/* Content */}
      <div className="relative z-10 px-6 text-center text-akar-putih">
        <ScrollReveal direction="up" duration={1200}>
          <p className="font-body text-sm uppercase tracking-[0.3em] opacity-80">
            {data.title}
          </p>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={200} duration={1400}>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-medium leading-tight mt-4">
            {data.coupleName}
          </h1>
        </ScrollReveal>
        {data.dateLabel && (
          <ScrollReveal direction="up" delay={400} duration={1200}>
            <p className="font-body text-base sm:text-lg tracking-wide mt-6 opacity-90">
              {data.dateLabel}
            </p>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
