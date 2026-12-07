import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Elixir — Royal Series
 * Religion: Kristen (Mark 10:6-9)
 * Palette: black + warm taupe/sage
 * Cover: photo landscape (full scroll-snap mandatory)
 *
 * Royal series has more sections (rundown + weddingFrame) and full
 * scroll-snap. For now, reuses ArcanaTemplate structure but with
 * Royal tier config (extra sections can be added per-invitation).
 */
export const elixirConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'elixir',
  name: 'Elixir',
  series: 'royal',
  mood: ['Cinematic', 'Editorial', 'Warm'],
  religion: 'christian',
  cover: {
    type: 'photo',
    assets: {
      bg: '/templates/elixir/cover.jpg',
    },
  },
  palette: {
    main: '#1A1611',
    accent: '#BDB6AE',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#BDB6AE', '#5C6E4C'],
  },
  typography: {
    display: 'Belgan Aesthetic',
    body: 'Source Sans Pro',
  },
  verse: {
    type: 'bible',
    text:
      'Tetapi pada awal mula penciptaan, Allah menjadikan mereka laki-laki dan perempuan. Sebab itu laki-laki akan meninggalkan ayahnya dan ibunya, dan bersatu dengan istrinya, sehingga keduanya menjadi satu daging. Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.',
    source: 'Mark 10:6-9',
  },
  sections: [
    'cover', 'quotes', 'couple', 'event', 'dresscode', 'verse',
    'guest', 'countdown', 'rsvp', 'loveStory', 'gallery', 'gift',
    'rundown', 'weddingFrame', 'closing',
  ],
  tierAvailable: ['royal'],
};
