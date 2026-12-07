import type { TemplateConfig } from '@akarasa/types';
import { elixirConfig } from '../elixir/config';

/**
 * Sora — Royal Series
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Palette: black + champagne #F1C193
 * Cover: slideshow 10 foto + Ken Burns
 */
export const soraConfig: TemplateConfig = {
  ...elixirConfig,
  slug: 'sora',
  name: 'Sora',
  mood: ['Cinematic', 'Editorial', 'Champagne'],
  religion: 'chinese',
  cover: {
    type: 'slideshow',
    assets: { bg: '/templates/sora/cover-1.jpg' },
    slideshowImages: [
      '/templates/sora/cover-1.jpg',
      '/templates/sora/cover-2.jpg',
      '/templates/sora/cover-3.jpg',
      '/templates/sora/cover-4.jpg',
      '/templates/sora/cover-5.jpg',
    ],
  },
  palette: {
    main: '#1A1611',
    accent: '#F1C193', // champagne
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#F1C193', '#C4944A'],
  },
  typography: {
    display: 'Aricena',
    body: 'Source Sans Pro',
  },
  verse: {
    type: 'bible',
    text:
      'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong.',
    source: '1 Korintus 13:4',
  },
};
