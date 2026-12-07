'use client';

import type { GuestData } from '@akarasa/types';
import { ScrollReveal, useGuestName } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface GuestProps {
  data: GuestData;
  className?: string;
}

/**
 * Guest greeting section — second-tier greeting shown after cover gate opens.
 * Uses useGuestName hook to read ?to= URL param.
 */
export function Guest({ data, className }: GuestProps) {
  const { name, isPersonalized } = useGuestName({ fallback: data.name });

  return (
    <div className={cn('flex min-h-[60vh] items-center justify-center bg-akar-putih px-6 py-16', className)}>
      <ScrollReveal direction="fade" className="max-w-md text-center">
        <p className="font-body text-sm uppercase tracking-[0.3em] text-akar-kayu mb-3">
          {data.greeting}
        </p>
        <p className="font-display text-2xl sm:text-3xl text-akar-gelap">
          {isPersonalized ? name : data.name}
        </p>
      </ScrollReveal>
    </div>
  );
}
