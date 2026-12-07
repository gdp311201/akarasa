import type { TemplateConfig } from '@akarasa/types';
import { elixirConfig } from '../elixir/config';

/**
 * Velvet — Royal Series
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Palette: taupe + wine #3D1E26
 * Cover: video background
 */
export const velvetConfig: TemplateConfig = {
  ...elixirConfig,
  slug: 'velvet',
  name: 'Velvet',
  mood: ['Cinematic', 'Velvet', 'Wine'],
  religion: 'chinese',
  cover: {
    type: 'video',
    assets: { bg: '/templates/velvet/cover-poster.jpg' },
    videoUrl: '/templates/velvet/cover.mp4',
  },
  palette: {
    main: '#3D1E26',
    accent: '#BDB6AE',
    background: '#1F1014',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#3D1E26', '#BDB6AE', '#1A1611'],
  },
  typography: {
    display: 'Starllet',
    body: 'Antura',
  },
  verse: {
    type: 'bible',
    text:
      'Ia meletakkan satu kemah di antara mereka, dan kemah itu diam di antara kita. Karena itu kita melihat kemuliaan-Nya.',
    source: 'Yohanes 1:14',
  },
};
