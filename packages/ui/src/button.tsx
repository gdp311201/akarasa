'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
  asChild?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-akar-tanah text-akar-putih hover:bg-akar-gelap focus-visible:ring-akar-tanah shadow-sm',
  secondary:
    'bg-daun-hijau text-akar-putih hover:bg-daun-hijau/90 focus-visible:ring-daun-hijau shadow-sm',
  ghost: 'text-akar-tanah hover:bg-akar-pasir/40 focus-visible:ring-akar-tanah',
  outline:
    'border border-akar-kayu text-akar-tanah hover:bg-akar-pasir/30 focus-visible:ring-akar-tanah',
  link: 'text-akar-tanah underline-offset-4 hover:underline focus-visible:ring-akar-tanah px-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-base',
  lg: 'h-14 px-8 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        clsx(
          'inline-flex items-center justify-center gap-2 rounded-full font-medium',
          'transition-all duration-300 ease-akar',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-akar-putih',
          'disabled:opacity-50 disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
        ),
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
