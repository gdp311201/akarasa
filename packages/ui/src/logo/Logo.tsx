'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ComponentPropsWithoutRef, ElementType } from 'react';

export type LogoProps = {
  variant?: 'mark' | 'wordmark' | 'full';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
} & ComponentPropsWithoutRef<'a'>;

const sizeMap = {
  sm: { mark: 24, text: 'text-base', tagline: 'text-[10px]' },
  md: { mark: 32, text: 'text-xl', tagline: 'text-xs' },
  lg: { mark: 48, text: 'text-3xl', tagline: 'text-sm' },
};

export function Logo({ variant = 'full', size = 'md', className, ...props }: LogoProps) {
  const s = sizeMap[size];

  const Mark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      width={s.mark}
      height={s.mark}
      role="img"
      aria-label="akarasa"
      className="text-akar-tanah"
    >
      <path d="M32 8 C28 20 26 32 28 44 C30 52 32 56 32 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 28 C20 26 14 30 14 36 C20 38 26 36 28 30" fill="currentColor" opacity="0.8" />
      <path d="M32 22 C40 20 46 24 46 30 C40 32 34 30 32 24" fill="currentColor" opacity="0.6" />
      <path d="M32 56 C28 58 24 60 22 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 56 C36 58 40 60 42 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 56 L32 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  const Wordmark = (
    <span className={twMerge('font-display lowercase tracking-tight', s.text, 'text-akar-gelap')}>
      akarasa
    </span>
  );

  const Tagline = (
    <span className={twMerge('font-body lowercase text-netral-500', s.tagline)}>
      akar yang menumbuhkan rasa
    </span>
  );

  if (variant === 'mark') {
    return (
      <a href="/" aria-label="akarasa" className={twMerge('inline-flex', className)} {...props}>
        {Mark}
      </a>
    );
  }

  if (variant === 'wordmark') {
    return (
      <a href="/" aria-label="akarasa" className={twMerge('inline-flex items-center gap-2', className)} {...props}>
        {Wordmark}
      </a>
    );
  }

  // full
  return (
    <a href="/" aria-label="akarasa" className={twMerge('inline-flex items-center gap-3', className)} {...props}>
      {Mark}
      <span className="flex flex-col leading-tight">
        {Wordmark}
        {Tagline}
      </span>
    </a>
  );
}

export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      width={size}
      height={size}
      role="img"
      aria-label="akarasa"
      className={twMerge('text-akar-tanah', className)}
    >
      <path d="M32 8 C28 20 26 32 28 44 C30 52 32 56 32 56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M28 28 C20 26 14 30 14 36 C20 38 26 36 28 30" fill="currentColor" opacity="0.8" />
      <path d="M32 22 C40 20 46 24 46 30 C40 32 34 30 32 24" fill="currentColor" opacity="0.6" />
      <path d="M32 56 C28 58 24 60 22 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 56 C36 58 40 60 42 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 56 L32 62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// silence unused import for type-only
void (clsx as unknown);
type _Unused = ElementType;
