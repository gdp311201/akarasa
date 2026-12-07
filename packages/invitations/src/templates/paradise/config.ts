import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Paradise — Elegant Series
 * Mood: Dreamy · Coastal · Soft
 * Religion: Kristen (1 Yohanes 4:12)
 * Palette: navy + sand
 * Cover: stage parallax beach oasis + video bg
 */
export const paradiseConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'paradise',
  name: 'Paradise',
  mood: ['Dreamy', 'Coastal', 'Soft'],
  religion: 'christian',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/paradise/bg.webp',
      decor: ['/templates/paradise/palm1.webp', '/templates/paradise/palm2.webp'],
      couple: '/templates/paradise/couple.png',
    },
    lottie: [
      { src: '/lottie/lottie_birds.json', position: 'top-right', height: '40vh' },
    ],
  },
  palette: {
    main: '#223342',
    accent: '#AD9078',
    background: '#FFFFFF',
    text: '#47403D',
    muted: '#8B8378',
    dresscode: ['#AD9078', '#FFFFFF'],
  },
  typography: {
    display: 'Margharita',
    body: 'Cabin',
  },
  verse: {
    type: 'bible',
    text:
      'Tidak seorang pun pernah melihat Allah. Jika kita saling mengasihi, Allah tetap di dalam kita, dan kasih-Nya sempurna di dalam kita.',
    source: '1 Yohanes 4:12',
  },
};
