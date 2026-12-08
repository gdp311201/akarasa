'use client';

import type { EventData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';

export interface RundownProps {
  data: EventData;
}

export function Rundown({ data }: RundownProps) {
  return (
    <section className="snap-scene min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-2xl w-full">
        <ScrollReveal direction="fade" className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.3em] opacity-60 mb-3">Rundown</p>
          <h2 className="font-display text-3xl sm:text-4xl">Susunan Acara</h2>
        </ScrollReveal>

        <div className="space-y-6">
          {data.sessions.map((session, idx) => (
            <ScrollReveal key={session.id} direction="up" delay={idx * 100}>
              <div
                className="flex items-start gap-4 rounded-2xl border p-5"
                style={{
                  borderColor: 'var(--accent-color, #BDB6AE)40',
                  backgroundColor: 'var(--bg-color, #000)ee',
                }}
              >
                <div
                  className="flex-shrink-0 flex flex-col items-center justify-center w-16 h-16 rounded-full"
                  style={{ backgroundColor: 'var(--accent-color, #BDB6AE)20' }}
                >
                  <span className="text-xs font-mono opacity-60">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl mb-1" style={{ color: 'var(--text-color, #F5EFE0)' }}>
                    {session.label}
                  </h3>
                  <p className="text-sm opacity-60 mb-2">
                    {session.startTime} — {session.endTime} WIB
                  </p>
                  <p className="text-sm opacity-50">
                    {session.venue.name}, {session.venue.address}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
