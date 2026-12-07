'use client';

import { useEffect, useState } from 'react';
import type { CountdownData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { Button } from '@akarasa/ui';
import { cn } from '@akarasa/ui';

export interface CountdownProps {
  data: CountdownData;
  className?: string;
}

export function Countdown({ data, className }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(data.targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(data.targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [data.targetDate]);

  const units = [
    { label: data.labels.days, value: timeLeft.days },
    { label: data.labels.hours, value: timeLeft.hours },
    { label: data.labels.minutes, value: timeLeft.minutes },
    { label: data.labels.seconds, value: timeLeft.seconds },
  ];

  return (
    <div className={cn('flex min-h-[60vh] items-center justify-center bg-akar-krem px-6 py-16', className)}>
      <ScrollReveal direction="up" className="max-w-2xl w-full text-center">
        <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap mb-2">Save the Date</h2>
        <p className="text-netral-700 mb-8">Hitung mundur menuju hari bahagia</p>

        <div className="grid grid-cols-4 gap-3 sm:gap-4 mb-8">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="rounded-2xl bg-akar-putih shadow-sm p-3 sm:p-4"
            >
              <p className="font-display text-2xl sm:text-4xl text-akar-tanah tabular-nums">
                {String(unit.value).padStart(2, '0')}
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-wider text-netral-500 mt-1">
                {unit.label}
              </p>
            </div>
          ))}
        </div>

        {data.calendarUrl && (
          <Button
            variant="outline"
            size="md"
            onClick={() => window.open(data.calendarUrl, '_blank')}
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path d="M3 5h18v16H3zM3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            {data.saveToDateLabel ?? 'Simpan Tanggal'}
          </Button>
        )}
      </ScrollReveal>
    </div>
  );
}

function getTimeLeft(targetDate: string): { days: number; hours: number; minutes: number; seconds: number } {
  const target = new Date(targetDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}
