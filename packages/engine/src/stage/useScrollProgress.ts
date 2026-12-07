'use client';

import { useEffect, useRef, useState } from 'react';

export interface ScrollProgressOptions {
  /** smoothing factor (0..1). Lower = more inertia. Default 0.015 */
  smoothingFactor?: number;
  /** disable rAF smoothing, return raw scroll progress */
  noSmoothing?: boolean;
}

export interface ScrollProgressResult {
  /** current smoothed progress (0..N where N = scrollHeight / clientHeight) */
  progress: number;
  /** raw unsmoothed progress */
  rawProgress: number;
  /** whether user is actively scrolling */
  isScrolling: boolean;
  /** viewport height in px */
  viewportHeight: number;
}

/**
 * Reads scroll position of a scrollable container, returns progress 0..N
 * where N is the number of "scenes" (each scene = 1 viewport height).
 *
 * Pass `scrollRef` to track a specific element. If null, tracks window scroll.
 */
export function useScrollProgress(
  scrollRef: React.RefObject<HTMLElement | null>,
  options: ScrollProgressOptions = {},
): ScrollProgressResult {
  const { smoothingFactor = 0.015, noSmoothing = false } = options;

  const [rawProgress, setRawProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(
    typeof window !== 'undefined' ? window.innerHeight : 768,
  );

  const smoothedRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      const raw = max > 0 ? el.scrollTop / el.clientHeight : 0;
      setRawProgress(raw);
      setIsScrolling(true);

      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => setIsScrolling(false), 150);
    };

    const handleResize = () => setViewportHeight(el.clientHeight);

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();
    handleResize();

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [scrollRef]);

  // rAF smoothing loop
  useEffect(() => {
    if (noSmoothing) return;

    const tick = () => {
      smoothedRef.current += (rawProgress - smoothedRef.current) * smoothingFactor;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [rawProgress, smoothingFactor, noSmoothing]);

  return {
    progress: noSmoothing ? rawProgress : smoothedRef.current,
    rawProgress,
    isScrolling,
    viewportHeight,
  };
}
