import type { TemplateConfig } from '@akarasa/types';

/**
 * Elixir — Royal Series
 *
 * Reference: envelope.id Elixir Royal demo (Hansen & Kezia)
 * Cover: video background + slideshow
 * Palette: black + warm taupe/sage (#BDB6AE) + warm rust accent (#D8613C)
 * Fonts: Belgan Aesthetic (display), Metropolis (body), Antura Script (script)
 * Religion: Kristen (Mark 10:6-9) + Tea Pai
 * Sections: 15 (includes Royal-only rundown + weddingFrame)
 *
 * Branding: akarasa (replaces é|envelope)
 */
export const elixirConfig: TemplateConfig = {
  slug: 'elixir',
  name: 'Elixir',
  series: 'royal',
  badge: 'best-seller',
  mood: ['Cinematic', 'Editorial', 'Warm'],
  religion: 'christian',

  cover: {
    type: 'video',
    assets: {
      bg: '/templates/elixir/cover-poster.jpg',
    },
    videoUrl: '/templates/elixir/cover.mp4',
    slideshowImages: [
      '/templates/elixir/slide-1.jpg',
      '/templates/elixir/slide-2.jpg',
      '/templates/elixir/slide-3.jpg',
      '/templates/elixir/slide-4.jpg',
      '/templates/elixir/slide-5.jpg',
    ],
  },

  palette: {
    main: '#000000',
    accent: '#BDB6AE',
    background: '#0E0B08',
    text: '#F5EFE0',
    muted: '#8B8378',
    dresscode: ['#1A1611', '#BDB6AE', '#5C6E4C'],
  },

  typography: {
    display: 'Belgan Aesthetic',
    body: 'Metropolis',
    script: 'Antura Script',
  },

  verse: {
    type: 'bible',
    text: 'Tetapi pada awal mula penciptaan, Allah menjadikan mereka laki-laki dan perempuan. Sebab itu laki-laki akan meninggalkan ayahnya dan ibunya, dan bersatu dengan istrinya, sehingga keduanya menjadi satu daging. Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.',
    source: 'Mark 10:6-9',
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
      display: 'Belgan Aesthetic (commercial license)',
      body: 'Metropolis (open source)',
      script: 'Antura Script (commercial license)',
    },
  },
};
