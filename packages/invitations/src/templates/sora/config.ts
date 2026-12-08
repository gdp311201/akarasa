import type { TemplateConfig } from '@akarasa/types';

/**
 * Sora — Royal Series
 *
 * Reference: envelope.id Sora Royal demo (Samuel & Evelyn)
 * Cover: slideshow Ken Burns (5 photos with slow zoom/pan)
 * Palette: black + champagne gold (#F1C193) + warm cream
 * Fonts: Playfair Display (display), Metropolis (body), Aricena (script), DM Mono (accent)
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Sections: 15 (includes Royal-only rundown + weddingFrame)
 *
 * Branding: akarasa (replaces é|envelope)
 */
export const soraConfig: TemplateConfig = {
  slug: 'sora',
  name: 'Sora',
  series: 'royal',
  badge: 'best-seller',
  mood: ['Cinematic', 'Editorial', 'Champagne'],
  religion: 'chinese',

  cover: {
    type: 'slideshow',
    assets: {
      bg: '/templates/sora/cover-1.jpg',
    },
    slideshowImages: [
      '/templates/sora/cover-1.jpg',
      '/templates/sora/cover-2.jpg',
      '/templates/sora/cover-3.jpg',
      '/templates/sora/cover-4.jpg',
      '/templates/sora/cover-5.jpg',
    ],
  },

  palette: {
    main: '#000000',
    accent: '#F1C193',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#F1C193', '#C4944A'],
  },

  typography: {
    display: 'Playfair Display',
    body: 'Metropolis',
    script: 'Aricena',
  },

  verse: {
    type: 'bible',
    text: 'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong. Ia tidak melakukan yang tidak sopan dan tidak mencari keuntungan diri sendiri. Ia tidak pemarah dan tidak menyimpan kesalahan orang lain.',
    source: '1 Korintus 13:4-5',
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
      script: 'Aricena (commercial license)',
    },
  },
};
