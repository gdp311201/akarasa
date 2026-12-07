import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Harmony — Elegant Series (BEST SELLER)
 * Mood: Elegant · Warm · Rustic
 * Religion: Kristen (Matthew 19:6)
 * Palette: earth + camel + terracotta
 * Cover: stage parallax rustic (5 chairs + arch + grass)
 */
export const harmonyConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'harmony',
  name: 'Harmony',
  mood: ['Elegant', 'Warm', 'Rustic'],
  religion: 'christian',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/harmony/bg.webp',
      decor: [
        '/templates/harmony/grass.webp',
        '/templates/harmony/arch.webp',
        '/templates/harmony/chair1.webp',
        '/templates/harmony/chair2.webp',
        '/templates/harmony/chair3.webp',
      ],
      couple: '/templates/harmony/couple.png',
    },
  },
  palette: {
    main: '#735D53', // earth brown
    accent: '#D8613C', // terracotta
    background: '#F9F9F9',
    text: '#47403D',
    muted: '#AD9078',
    dresscode: ['#AD9078', '#FFFFFF'],
  },
  typography: {
    display: 'Margharita',
    body: 'Cabin',
    script: 'Ganthe',
  },
  verse: {
    type: 'bible',
    text:
      'So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.',
    source: 'Matthew 19:6',
  },
};
