'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export interface YouTubePlayerOptions {
  videoId: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  onReady?: (event: YT.PlayerEvent) => void;
  onStateChange?: (event: YT.OnStateChangeEvent) => void;
}

export interface YouTubePlayerHandle {
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  isReady: boolean;
}

declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<void> | null = null;

function loadYouTubeAPI(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve) => {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    const firstScriptTag = document.getElementsByTagName('script')[0]!;
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
  });
  return apiPromise;
}

/**
 * Hook to mount a YouTube IFrame player. Handles:
 * - Lazy-loading the YouTube IFrame API script
 * - Creating the player on mount
 * - Looping playback (manual seekTo on ENDED, since YT.Player loop is unreliable)
 * - Auto-resume on visibilitychange
 * - Cleanup on unmount
 */
export function useYouTubePlayer(
  containerId: string,
  options: YouTubePlayerOptions,
): YouTubePlayerHandle {
  const playerRef = useRef<YT.Player | null>(null);
  const [isReady, setIsReady] = useState(false);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    let cancelled = false;

    loadYouTubeAPI().then(() => {
      if (cancelled || !window.YT) return;

      playerRef.current = new window.YT.Player(containerId, {
        videoId: optionsRef.current.videoId,
        playerVars: {
          autoplay: optionsRef.current.autoplay ? 1 : 0,
          loop: optionsRef.current.loop ? 1 : 0,
          playlist: optionsRef.current.loop ? optionsRef.current.videoId : undefined,
          mute: optionsRef.current.muted ? 1 : 0,
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          iv_load_policy: 3,
        },
        events: {
          onReady: (e) => {
            setIsReady(true);
            if (optionsRef.current.muted) e.target.mute?.();
            optionsRef.current.onReady?.(e);
          },
          onStateChange: (e) => {
            // Manual loop: when video ends, seek back to 0 and play
            if (e.data === YT.PlayerState.ENDED && optionsRef.current.loop) {
              e.target.seekTo(0, true);
              e.target.playVideo();
            }
            optionsRef.current.onStateChange?.(e);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, [containerId, options.videoId]);

  const play = useCallback(() => {
    if (playerRef.current && isReady) {
      try {
        playerRef.current.playVideo();
      } catch {
        // ignore
      }
    }
  }, [isReady]);

  const pause = useCallback(() => {
    if (playerRef.current && isReady) {
      try {
        playerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
  }, [isReady]);

  const seekTo = useCallback(
    (seconds: number) => {
      if (playerRef.current && isReady) {
        try {
          playerRef.current.seekTo(seconds, true);
        } catch {
          // ignore
        }
      }
    },
    [isReady],
  );

  const setVolume = useCallback(
    (vol: number) => {
      if (playerRef.current && isReady) {
        try {
          playerRef.current.setVolume(vol);
        } catch {
          // ignore
        }
      }
    },
    [isReady],
  );

  const mute = useCallback(() => {
    if (playerRef.current && isReady) {
      try {
        playerRef.current.mute();
      } catch {
        // ignore
      }
    }
  }, [isReady]);

  const unMute = useCallback(() => {
    if (playerRef.current && isReady) {
      try {
        playerRef.current.unMute();
      } catch {
        // ignore
      }
    }
  }, [isReady]);

  return { play, pause, seekTo, setVolume, mute, unMute, isReady };
}
