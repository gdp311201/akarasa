'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@akarasa/ui';

export interface ScrollRevealProps {
  children: React.ReactNode;
  /** animation direction. Default 'up' */
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'zoom';
  /** delay in ms before animation starts. Default 0 */
  delay?: number;
  /** duration in ms. Default 700 */
  duration?: number;
  /** only animate once. Default true */
  once?: boolean;
  /** threshold for IntersectionObserver. Default 0.15 */
  threshold?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

/**
 * ScrollReveal — declarative scroll-triggered animation wrapper.
 * Uses IntersectionObserver, adds class `in-view` when in viewport.
 *
 * This is the modern, lightweight alternative to AOS / WOW.js / GSAP ScrollTrigger.
 * 80 lines of code, zero dependencies.
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  once = true,
  threshold = 0.15,
  className,
  as = 'div',
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold]);

  const Tag = as as React.ElementType;

  const directionClasses: Record<string, string> = {
    up: 'translate-y-8',
    down: '-translate-y-8',
    left: 'translate-x-8',
    right: '-translate-x-8',
    fade: '',
    zoom: 'scale-95',
  };

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-all will-change-transform',
        inView ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : cn('opacity-0', directionClasses[direction]),
        className,
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
    </Tag>
  );
}
