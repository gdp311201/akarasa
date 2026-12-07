'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { HTMLAttributes } from 'react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'best-seller' | 'new' | 'outline' | 'soft';
}

export function Badge({ variant = 'default', className, ...props }: BadgeProps) {
  const variantClasses = {
    default: 'bg-akar-tanah text-akar-putih',
    'best-seller': 'bg-bunga-merah text-akar-putih',
    new: 'bg-daun-hijau text-akar-putih',
    outline: 'border border-akar-kayu text-akar-tanah',
    soft: 'bg-akar-pasir/30 text-akar-tanah',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium uppercase tracking-wide',
          variantClasses[variant],
        ),
        className,
      )}
      {...props}
    />
  );
}
