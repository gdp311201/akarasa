import type { TemplateConfig } from '@akarasa/types';
import { elixirConfig } from '../elixir/config';

/**
 * Heritage — Royal Series
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Palette: black + cream/beige/terracotta
 * Cover: video background
 */
export const heritageConfig: TemplateConfig = {
  ...elixirConfig,
  slug: 'heritage',
  name: 'Heritage',
  mood: ['Cinematic', 'Heritage', 'Editorial'],
  religion: 'chinese',
  cover: {
    type: 'video',
    assets: { bg: '/templates/heritage/cover-poster.jpg' },
    videoUrl: '/templates/heritage/cover.mp4',
  },
  palette: {
    main: '#1A1611',
    accent: '#C4944A',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#C4944A', '#A04331'],
  },
  typography: {
    display: 'Instrument Serif',
    body: 'Bodoni 72',
  },
  verse: {
    type: 'bible',
    text:
      'Hai suami, kasihilah istrimu sebagaimana Kristus telah mengasihi jemaat dan telah menyerahkan diri-Nya baginya.',
    source: 'Efesus 5:25',
  },
};
