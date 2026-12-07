'use client';

import { useEffect, useRef, useState } from 'react';
import { useYouTubePlayer } from './useYouTubePlayer';
import { cn } from '@akarasa/ui';

export interface MusicPlayerProps {
  /** YouTube video ID (e.g., "dQw4w9WgXcQ") */
  videoId: string;
  /** Autoplay music when user clicks "Buka Undangan". Default true. */
  autoplayOnCoverOpen?: boolean;
  /** If a separate live stream video player is mounted, pass its play/pause state here */
  liveStreamPlaying?: boolean;
  /** Accent color for the disc button (defaults to currentColor / template palette) */
  color?: string;
  className?: string;
}

/**
 * MusicPlayer — floating disc button + hidden YouTube IFrame.
 *
 * Behavior:
 * - Renders a hidden YouTube iframe at 1×1 (only audio matters)
 * - Floating disc SVG button (rotating when playing, paused when stopped)
 * - Auto-play on `autoplayOnCoverOpen=true` when component becomes visible
 * - Pause when tab hidden (visibilitychange) — saves bandwidth
 * - Pause when live stream video is playing (state sync)
 */
export function MusicPlayer({
  videoId,
  autoplayOnCoverOpen = true,
  liveStreamPlaying = false,
  color,
  className,
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const containerIdRef = useRef(`akarasa-music-${Math.random().toString(36).slice(2, 9)}`);

  const player = useYouTubePlayer(containerIdRef.current, {
    videoId,
    loop: true,
    muted: false,
    onStateChange: (e) => {
      if (e.data === 1) setIsPlaying(true);
      else if (e.data === 2 || e.data === 0) setIsPlaying(false);
    },
  });

  // Pause when tab hidden
  useEffect(() => {
    const handler = () => {
      if (document.hidden && isPlaying) {
        player.pause();
      } else if (!document.hidden && hasStarted && !liveStreamPlaying) {
        player.play();
      }
    };
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, [player, isPlaying, hasStarted, liveStreamPlaying]);

  // Pause when live stream video starts playing
  useEffect(() => {
    if (liveStreamPlaying && isPlaying) {
      player.pause();
    } else if (!liveStreamPlaying && hasStarted && !isPlaying && !document.hidden) {
      player.play();
    }
  }, [liveStreamPlaying, player, isPlaying, hasStarted]);

  const togglePlay = () => {
    if (isPlaying) {
      player.pause();
    } else {
      setHasStarted(true);
      player.play();
    }
  };

  // Auto-play on mount if requested (requires prior user gesture)
  useEffect(() => {
    if (autoplayOnCoverOpen && player.isReady && !hasStarted) {
      setHasStarted(true);
      player.play();
    }
  }, [autoplayOnCoverOpen, player, hasStarted]);

  return (
    <>
      {/* Hidden YouTube iframe — audio only */}
      <div className="sr-only" aria-hidden="true">
        <div id={containerIdRef.current} />
      </div>

      {/* Floating disc button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Matikan musik' : 'Putar musik'}
        className={cn(
          'akarasa-music-button fixed bottom-5 right-5 z-40',
          'flex h-12 w-12 items-center justify-center rounded-full',
          'bg-akar-putih/90 backdrop-blur-md shadow-lg',
          'transition-transform duration-300 hover:scale-110',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-akar-tanah',
          className,
        )}
        style={{ color: color ?? 'var(--main-color, #4A3F2E)' }}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={cn('h-6 w-6', isPlaying && 'animate-spin')}
          style={{ animationDuration: '4s' }}
        >
          {/* Vinyl disc */}
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
          <circle cx="24" cy="24" r="6" fill="currentColor" />
          <circle cx="24" cy="24" r="2" fill="var(--bg-color, #fff)" />
          {/* Note indicator */}
          {isPlaying && (
            <path
              d="M36 12 L40 8 M38 10 L38 14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          )}
        </svg>
      </button>
    </>
  );
}
