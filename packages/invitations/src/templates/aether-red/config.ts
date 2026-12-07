import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Aether Red — Elegant Series
 * Mood: Romantic · Bold · Passionate
 * Religion: Kristen (Matthew 19:6)
 * Palette: maroon (#600001)
 * Cover: same as Aether Blue (shared template), just palette swap
 */
export const aetherRedConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'aether-red',
  name: 'Aether Red',
  mood: ['Romantic', 'Bold', 'Passionate'],
  religion: 'christian',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/aether-red/bg.jpeg',
      decor: [
        '/templates/aether-red/arch.png',
        '/templates/aether-red/bush1.png',
        '/templates/aether-red/bush2.png',
      ],
      couple: '/templates/aether-red/couple.png',
    },
  },
  palette: {
    main: '#600001', // maroon
    accent: '#C2A990', // champagne
    background: '#FFFFFF',
    text: '#1F0000',
    muted: '#323232',
    dresscode: ['#AD9078', '#FFFFFF'],
  },
  typography: {
    display: 'Lora',
    body: 'Source Sans Pro',
    script: 'Ganthe',
  },
  verse: {
    type: 'bible',
    text:
      'So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.',
    source: 'Matthew 19:6',
  },
};
