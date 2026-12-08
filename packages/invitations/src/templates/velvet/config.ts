import type { TemplateConfig } from '@akarasa/types';

/**
 * Velvet — Royal Series
 *
 * Reference: envelope.id Velvet Royal demo (Topik & Katryn)
 * Cover: video background + slideshow
 * Palette: black + wine burgundy (#3D1E26) + taupe (#BDB6AE)
 * Fonts: Instrument Serif (display), Metropolis (body), Antura Script (script), Mea Culpa
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Sections: 15 (includes Royal-only rundown + weddingFrame)
 *
 * Branding: akarasa (replaces é|envelope)
 */
export const velvetConfig: TemplateConfig = {
  slug: 'velvet',
  name: 'Velvet',
  series: 'royal',
  badge: 'best-seller',
  mood: ['Cinematic', 'Velvet', 'Wine'],
  religion: 'chinese',

  cover: {
    type: 'video',
    assets: {
      bg: '/templates/velvet/cover-poster.jpg',
    },
    videoUrl: '/templates/velvet/cover.mp4',
    slideshowImages: [
      '/templates/velvet/slide-1.jpg',
      '/templates/velvet/slide-2.jpg',
      '/templates/velvet/slide-3.jpg',
      '/templates/velvet/slide-4.jpg',
      '/templates/velvet/slide-5.jpg',
    ],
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
    display: 'Instrument Serif',
    body: 'Metropolis',
    script: 'Antura Script',
  },

  verse: {
    type: 'bible',
    text: 'Ia meletakkan satu kemah di antara mereka, dan kemah itu diam di antara kita. Karena itu kita melihat kemuliaan-Nya, yaitu kemuliaan yang diberikan kepada-Nya sebagai Anak Tunggal Bapa, penuh kasih karunia dan kebenaran.',
    source: 'Yohanes 1:14',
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
      display: 'Instrument Serif (Google Fonts)',
      body: 'Metropolis (open source)',
      script: 'Antura Script (commercial license)',
    },
  },
};
