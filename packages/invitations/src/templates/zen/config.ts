import type { TemplateConfig } from '@akarasa/types';
import { elixirConfig } from '../elixir/config';

/**
 * Zen — Royal Series
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Palette: black + dusty sage #B1C4CD
 * Cover: photo + overlay
 */
export const zenConfig: TemplateConfig = {
  ...elixirConfig,
  slug: 'zen',
  name: 'Zen',
  mood: ['Cinematic', 'Zen', 'Minimal'],
  religion: 'chinese',
  cover: {
    type: 'photo',
    assets: { bg: '/templates/zen/cover.jpg' },
  },
  palette: {
    main: '#1A1611',
    accent: '#B1C4CD', // dusty sage
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#B1C4CD', '#5C6E4C'],
  },
  typography: {
    display: 'Magna',
    body: 'Source Sans Pro',
  },
  verse: {
    type: 'bible',
    text:
      'Aku bersukacita karena mereka berkata kepadaku: "Mari kita pergi ke rumah Tuhan."',
    source: 'Mazmur 122:1',
  },
};
