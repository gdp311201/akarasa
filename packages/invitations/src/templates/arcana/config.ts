import type { TemplateConfig } from '@akarasa/types';

/**
 * Arcana — reference implementation for akarasa.
 *
 * Inspired by envelope.id's Arcana (Elegant Series):
 *   - Mood: Nature · Lush · Dreamy
 *   - Religion: Islam (QS. Ar-Rum: 21)
 *   - Palette: earthy mauve + olive
 *   - Cover: stage parallax (clouds + Lottie birds)
 *
 * This is the only full reference template. Others (Harmony, Aether, etc)
 * share the same skeleton via `arcanaConfig` overrides.
 */
export const arcanaConfig: TemplateConfig = {
  slug: 'arcana',
  name: 'Arcana',
  series: 'elegant',
  badge: 'best-seller',
  mood: ['Nature', 'Lush', 'Dreamy'],
  religion: 'islam',

  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/arcana/bg.webp',
      decor: [
        '/templates/arcana/cloud3.webp',
        '/templates/arcana/cloud4.webp',
      ],
      couple: '/templates/arcana/couple.png',
    },
    lottie: [
      { src: '/lottie/lottie_birds.json', position: 'top-right', height: '50vh' },
      { src: '/lottie/lottie_arrow-down.json', position: 'bottom-center', size: 70 },
    ],
  },

  palette: {
    main: '#66513E', // olive brown
    accent: '#968484', // mauve
    background: '#FFFFFF',
    text: '#000000',
    muted: '#555555',
    dresscode: ['#968484', '#FFFFFF', '#000000'],
  },

  typography: {
    display: 'Roboto Slab',
    body: 'Roboto',
    script: 'Hurricane',
    arabic: 'Amiri',
  },

  verse: {
    type: 'quran',
    text:
      'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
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
    'closing',
  ],

  tierAvailable: ['essential', 'premium'],

  stageScenes: [
    {
      id: 'cover',
      label: 'cover',
      marker: true,
      elements: [
        {
          id: 'cover-bg',
          speed: 0.5,
          keyframes: [
            { progress: 0, scale: 1.1, opacity: 1 },
            { progress: 0.5, scale: 1, opacity: 0.8 },
            { progress: 1, scale: 0.95, opacity: 0.4 },
          ],
        },
        {
          id: 'cover-text',
          speed: 1.5,
          keyframes: [
            { progress: 0, y: 0, opacity: 1 },
            { progress: 0.4, y: -30, opacity: 0.6 },
            { progress: 0.8, y: -80, opacity: 0 },
          ],
        },
      ],
    },
    {
      id: 'quotes',
      label: 'quotes',
      marker: true,
      elements: [
        {
          id: 'quotes-text',
          keyframes: [
            { progress: 1, y: 60, opacity: 0 },
            { progress: 1.5, y: 0, opacity: 1 },
            { progress: 2, y: -40, opacity: 0 },
          ],
        },
      ],
    },
    {
      id: 'couple',
      label: 'couple',
      marker: true,
      elements: [
        {
          id: 'couple-bride',
          keyframes: [
            { progress: 2, x: -40, opacity: 0 },
            { progress: 2.5, x: 0, opacity: 1 },
            { progress: 3, x: 30, opacity: 0 },
          ],
        },
        {
          id: 'couple-groom',
          keyframes: [
            { progress: 2, x: 40, opacity: 0 },
            { progress: 2.5, x: 0, opacity: 1 },
            { progress: 3, x: -30, opacity: 0 },
          ],
        },
      ],
    },
    {
      id: 'event',
      label: 'event',
      marker: true,
      elements: [
        {
          id: 'event-card',
          keyframes: [
            { progress: 3, y: 40, opacity: 0 },
            { progress: 3.5, y: 0, opacity: 1 },
            { progress: 4, y: -30, opacity: 0 },
          ],
        },
      ],
    },
    {
      id: 'dresscode',
      label: 'dresscode',
      marker: true,
      elements: [
        {
          id: 'dresscode-swatches',
          keyframes: [
            { progress: 4, y: 40, opacity: 0 },
            { progress: 4.5, y: 0, opacity: 1 },
            { progress: 5, y: -30, opacity: 0 },
          ],
        },
      ],
    },
    {
      id: 'verse',
      label: 'verse',
      marker: true,
      elements: [
        {
          id: 'verse-text',
          keyframes: [
            { progress: 5, y: 40, opacity: 0 },
            { progress: 5.5, y: 0, opacity: 1 },
            { progress: 6, y: 0, opacity: 1 },
          ],
        },
      ],
    },
  ],

  credits: {
    photographer: 'placeholder',
    font: {
      display: 'Google Fonts (Roboto Slab)',
      script: 'Hurricane (commercial license required)',
    },
  },
};
