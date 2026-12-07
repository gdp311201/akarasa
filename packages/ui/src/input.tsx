'use client';

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={twMerge(
        'flex h-11 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base text-akar-gelap',
        'placeholder:text-netral-500',
        'focus:outline-none focus:border-akar-tanah focus:ring-2 focus:ring-akar-tanah/20',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'transition-colors duration-200',
        className,
      )}
      {...props}
    />
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={twMerge(
        'flex min-h-[88px] w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base text-akar-gelap',
        'placeholder:text-netral-500',
        'focus:outline-none focus:border-akar-tanah focus:ring-2 focus:ring-akar-tanah/20',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'transition-colors duration-200 resize-y',
        className,
      )}
      {...props}
    />
  );
}

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={twMerge(
        'flex h-11 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base text-akar-gelap',
        'focus:outline-none focus:border-akar-tanah focus:ring-2 focus:ring-akar-tanah/20',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'transition-colors duration-200',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function Label({ className, children, htmlFor }: { className?: string; children: React.ReactNode; htmlFor?: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className={twMerge('text-sm font-medium text-akar-tanah mb-1.5 block', className)}
    >
      {children}
    </label>
  );
}
