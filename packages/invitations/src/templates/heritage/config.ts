import type { TemplateConfig } from '@akarasa/types';

/**
 * Heritage — Royal Series
 *
 * Reference: envelope.id Heritage Royal demo
 * Cover: video background + slideshow
 * Palette: black + cream/beige (#F8F5EE) + gold accent (#C4944A)
 * Fonts: Instrument Serif (display), Metropolis (body), Bodoni 72 (script), Mea Culpa
 * Religion: Kristen + Tea Pai (Tionghoa)
 * Sections: 15 (includes Royal-only rundown + weddingFrame)
 *
 * Branding: akarasa (replaces é|envelope)
 */
export const heritageConfig: TemplateConfig = {
  slug: 'heritage',
  name: 'Heritage',
  series: 'royal',
  badge: 'best-seller',
  mood: ['Cinematic', 'Heritage', 'Editorial'],
  religion: 'chinese',

  cover: {
    type: 'video',
    assets: {
      bg: '/templates/heritage/cover-poster.jpg',
    },
    videoUrl: '/templates/heritage/cover.mp4',
    slideshowImages: [
      '/templates/heritage/slide-1.jpg',
      '/templates/heritage/slide-2.jpg',
      '/templates/heritage/slide-3.jpg',
      '/templates/heritage/slide-4.jpg',
      '/templates/heritage/slide-5.jpg',
    ],
  },

  palette: {
    main: '#000000',
    accent: '#F8F5EE',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#C4944A', '#A04331'],
  },

  typography: {
    display: 'Instrument Serif',
    body: 'Metropolis',
    script: 'Mea Culpa',
  },

  verse: {
    type: 'bible',
    text: 'Hai suami, kasihilah istrimu sebagaimana Kristus telah mengasihi jemaat dan telah menyerahkan diri-Nya baginya.',
    source: 'Efesus 5:25',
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
      script: 'Mea Culpa (commercial license)',
    },
  },
};
