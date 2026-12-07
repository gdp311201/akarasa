'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { HTMLAttributes } from 'react';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
}

export function Container({ size = 'default', className, ...props }: ContainerProps) {
  const sizeClasses = {
    narrow: 'max-w-3xl', // 768px — for invitation view & long-form prose
    default: 'max-w-7xl', // 1280px — for marketing & builder
    wide: 'max-w-[96rem]', // 1536px — for gallery grids
  };

  return (
    <div
      className={twMerge(
        clsx('mx-auto w-full px-4 sm:px-6 lg:px-8', sizeClasses[size]),
        className,
      )}
      {...props}
    />
  );
}

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={twMerge('py-16 sm:py-20 lg:py-24', className)}
      {...props}
    />
  );
}

export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={twMerge(
        'inline-block text-xs font-medium uppercase tracking-[0.2em] text-akar-kayu mb-3',
        className,
      )}
      {...props}
    />
  );
}

export function Heading({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={twMerge(
        'font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight tracking-tight text-akar-gelap',
        className,
      )}
      {...props}
    />
  );
}

export function Subheading({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={twMerge('text-base sm:text-lg text-netral-700 leading-relaxed mt-4', className)}
      {...props}
    />
  );
}
