import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Aether Blue — Elegant Series
 * Mood: Fresh · Airy · Breezy
 * Religion: Kristen (Matthew 19:6)
 * Palette: navy/teal + sky
 * Cover: stage parallax garden pavilion (arch + bushes)
 */
export const aetherBlueConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'aether-blue',
  name: 'Aether Blue',
  mood: ['Fresh', 'Airy', 'Breezy'],
  religion: 'christian',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/aether-blue/bg.jpeg',
      decor: [
        '/templates/aether-blue/arch.png',
        '/templates/aether-blue/bush1.png',
        '/templates/aether-blue/bush2.png',
        '/templates/aether-blue/pedestal.png',
      ],
      couple: '/templates/aether-blue/couple.png',
    },
  },
  palette: {
    main: '#37516D', // steel blue
    accent: '#6890B9', // sky blue
    background: '#FFFFFF',
    text: '#253A4B',
    muted: '#264E64',
    dresscode: ['#AD9078', '#FFFFFF'],
  },
  typography: {
    display: 'Ganthe',
    body: 'Roboto',
  },
  verse: {
    type: 'bible',
    text:
      'So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.',
    source: 'Matthew 19:6',
  },
};
