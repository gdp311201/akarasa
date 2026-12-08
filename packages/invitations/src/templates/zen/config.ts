import type { TemplateConfig } from '@akarasa/types';

/**
 * Zen — Royal Series
 *
 * Reference: envelope.id Zen Royal demo (Rendra & Sophie)
 * Cover: photo + overlay (minimalist)
 * Palette: black + dusty sage blue (#B1C4CD) + warm pink (#EBDFDF)
 * Fonts: Playfair Display (display), Metropolis (body), Magna (script), DM Mono (accent)
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Sections: 15 (includes Royal-only rundown + weddingFrame)
 *
 * Branding: akarasa (replaces é|envelope)
 */
export const zenConfig: TemplateConfig = {
  slug: 'zen',
  name: 'Zen',
  series: 'royal',
  badge: 'best-seller',
  mood: ['Cinematic', 'Zen', 'Minimal'],
  religion: 'chinese',

  cover: {
    type: 'photo',
    assets: {
      bg: '/templates/zen/cover.jpg',
    },
  },

  palette: {
    main: '#000000',
    accent: '#B1C4CD',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#B1C4CD', '#5C6E4C'],
  },

  typography: {
    display: 'Playfair Display',
    body: 'Metropolis',
    script: 'Magna',
  },

  verse: {
    type: 'bible',
    text: 'Aku bersukacita karena mereka berkata kepadaku: "Mari kita pergi ke rumah Tuhan." Hatiku berkenan pada orang yang mengasihi dan menaati firman-Nya.',
    source: 'Mazmur 122:1',
  },

  sections: [
    'cover',
    'quotes',
    'couple',
    'event',
    'dresscode',
    'verse',
    'guest',
    'countdown',
    'rsvp',
    'loveStory',
    'gallery',
    'gift',
    'rundown',
    'weddingFrame',
    'closing',
  ],

  tierAvailable: ['royal'],

  credits: {
    photographer: 'Demo — replace with actual photographer credit',
    font: {
      display: 'Playfair Display (Google Fonts)',
      body: 'Metropolis (open source)',
      script: 'Magna (commercial license)',
    },
  },
};
