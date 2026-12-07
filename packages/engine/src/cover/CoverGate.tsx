'use client';

import { useState } from 'react';
import { Button } from '@akarasa/ui';
import { cn } from '@akarasa/ui';

export interface CoverGateProps {
  /** "Kepada Bapak/Ibu/Saudara/i" or "Dear," */
  greeting: string;
  /** Personalized guest name from URL ?to=, fallback to "Tamu Undangan" */
  guestName: string;
  /** CTA button label. Default "Buka Undangan" */
  openLabel?: string;
  /** Fires when user clicks the open button */
  onOpen: () => void;
  /** Optional countdown or extra content above the button */
  children?: React.ReactNode;
  className?: string;
}

/**
 * CoverGate — fixed overlay that blocks scroll until user clicks "Buka Undangan".
 *
 * This is the signature envelope.id pattern — a polite gate before the
 * invitation experience. After click:
 * 1. Fade out overlay
 * 2. Enable scroll on body
 * 3. Trigger music autoplay (via onOpen callback)
 * 4. Smooth scroll to first stage scene
 *
 * Why a gate (not auto-scroll)? Browser autoplay policy requires user gesture
 * for audio. The click doubles as the gesture that unlocks music.
 */
export function CoverGate({
  greeting,
  guestName,
  openLabel = 'Buka Undangan',
  onOpen,
  children,
  className,
}: CoverGateProps) {
  const [opened, setOpened] = useState(false);

  const handleClick = () => {
    setOpened(true);
    // small delay so CSS transition can run before parent re-enables scroll
    setTimeout(() => onOpen(), 400);
  };

  return (
    <div
      className={cn(
        'akarasa-cover-gate fixed inset-0 z-50 flex flex-col items-center justify-center',
        'bg-akar-gelap/95 backdrop-blur-sm transition-opacity duration-500',
        opened ? 'pointer-events-none opacity-0' : 'opacity-100',
        className,
      )}
      aria-hidden={opened}
    >
      <div className="px-6 py-10 text-center max-w-md">
        <p className="font-body text-sm uppercase tracking-[0.2em] text-akar-pasir mb-3">
          {greeting}
        </p>
        <p className="font-display text-3xl sm:text-4xl text-akar-putih mb-8 leading-tight">
          {guestName}
        </p>

        {children}

        <Button
          onClick={handleClick}
          variant="primary"
          size="lg"
          className="mt-6 bg-akar-pasir text-akar-gelap hover:bg-akar-putih"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M3 8 L12 14 L21 8 M3 8 V18 H21 V8 M3 8 L12 3 L21 8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {openLabel}
        </Button>
      </div>
    </div>
  );
}
