'use client';

import type { EventData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { Button } from '@akarasa/ui';
import { cn } from '@akarasa/ui';

export interface EventProps {
  data: EventData;
  className?: string;
}

export function Event({ data, className }: EventProps) {
  return (
    <div className={cn('flex min-h-screen items-center justify-center bg-akar-putih px-6 py-16', className)}>
      <div className="max-w-5xl w-full">
        <ScrollReveal direction="fade" className="text-center mb-12">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-akar-kayu mb-2">Save the Date</p>
          <h2 className="font-display text-4xl sm:text-5xl text-akar-gelap">Rangkaian Acara</h2>
        </ScrollReveal>

        <div className={cn('grid gap-8', data.sessions.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')}>
          {data.sessions.map((session, idx) => (
            <ScrollReveal
              key={session.id}
              direction="up"
              delay={idx * 150}
              className="flex flex-col items-center text-center rounded-2xl bg-akar-krem/50 p-6 sm:p-8"
            >
              <h3 className="font-display text-2xl text-akar-tanah mb-4">{session.label}</h3>
              <p className="text-sm text-netral-700 mb-1">
                {new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(session.date))}
              </p>
              <p className="font-medium text-akar-gelap mb-4">
                {session.startTime} - {session.endTime} {session.timezone ?? 'WIB'}
              </p>
              <p className="font-display text-lg text-akar-tanah">{session.venue.name}</p>
              <p className="text-sm text-netral-700 mt-1 mb-5 leading-relaxed">{session.venue.address}</p>
              {session.venue.mapsUrl && (
                <a
                  href={session.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-akar-tanah hover:underline"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  Lihat Lokasi
                </a>
              )}
            </ScrollReveal>
          ))}
        </div>

        {data.liveStreamUrl && (
          <ScrollReveal direction="up" className="mt-10 text-center">
            <Button variant="outline" size="md" asChild={false} onClick={() => window.open(data.liveStreamUrl, '_blank')}>
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path d="M23 7l-7 5 7 5V7zM1 5h15v14H1V5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              {data.liveStreamLabel ?? 'Live Streaming'}
            </Button>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
