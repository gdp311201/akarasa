'use client';

import { ScrollReveal } from '@akarasa/engine';

export interface WeddingFrameProps {
  coupleName: string;
}

export function WeddingFrame({ coupleName }: WeddingFrameProps) {
  const hashtags = coupleName
    .split('&')
    .map((name) => name.trim().toLowerCase().replace(/[^a-z]/g, ''))
    .join('');

  return (
    <section className="snap-scene min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <ScrollReveal direction="fade" className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] opacity-60 mb-3">Wedding Frame</p>
          <h2 className="font-display text-3xl sm:text-4xl">Bagikan Kebahagiaan</h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <div
            className="rounded-3xl p-8 mb-6"
            style={{
              background: `linear-gradient(135deg, var(--accent-color, #BDB6AE)15, var(--main-color, #000)20)`,
            }}
          >
            <p className="text-2xl font-display mb-4" style={{ color: 'var(--text-color, #F5EFE0)' }}>
              {coupleName}
            </p>
            <p className="text-sm opacity-60 mb-4">
              Screenshot frame ini dan bagikan ke Instagram Story dengan hashtag kami!
            </p>
            <p className="text-lg font-mono" style={{ color: 'var(--accent-color, #BDB6AE)' }}>
              #HappyWith{coupleName.replace(/[^a-zA-Z]/g, '').toUpperCase()}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <p className="text-xs opacity-40">
            Powered by akarasa — akar yang kuat menumbuhkan rasa yang tulus
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
