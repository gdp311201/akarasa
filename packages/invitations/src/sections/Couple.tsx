'use client';

import type { CoupleData } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

export interface CoupleProps {
  data: CoupleData;
  className?: string;
}

export function Couple({ data, className }: CoupleProps) {
  const people = [data.bride, data.groom].sort((a, b) => (a.order ?? 1) - (b.order ?? 2));

  return (
    <div className={cn('flex min-h-screen items-center justify-center bg-akar-krem px-6 py-16', className)}>
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-16 max-w-4xl w-full">
        {people.map((person, idx) => (
          <ScrollReveal key={person.name} direction={idx === 0 ? 'right' : 'left'} delay={idx * 200} className="text-center">
            {person.photo && (
              <div className="mx-auto mb-6 h-32 w-32 sm:h-40 sm:w-40 overflow-hidden rounded-full ring-4 ring-akar-putih shadow-md">
                <img src={person.photo} alt={person.fullName ?? person.name} className="h-full w-full object-cover" loading="lazy" />
              </div>
            )}
            <p className="font-body text-xs uppercase tracking-[0.2em] text-akar-kayu mb-2">
              {idx === 0 ? 'Mempelai Wanita' : 'Mempelai Pria'}
            </p>
            <h3 className="font-display text-3xl sm:text-4xl text-akar-gelap">
              {person.fullName ?? person.name}
            </h3>
            {(person.fatherName || person.motherName) && (
              <p className="mt-4 text-sm text-netral-700 leading-relaxed">
                {idx === 0 ? 'Putri dari' : 'Putra dari'}
                <br />
                {person.fatherName && <span className="block">{person.fatherName}</span>}
                {person.motherName && <span className="block">&amp; {person.motherName}</span>}
              </p>
            )}
            {person.igHandle && (
              <a
                href={`https://instagram.com/${person.igHandle.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-akar-tanah hover:underline"
              >
                @{person.igHandle.replace('@', '')}
              </a>
            )}
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
