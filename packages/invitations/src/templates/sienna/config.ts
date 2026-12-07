import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Sienna — Elegant Series
 * Mood: Majestic · Classic · Timeless
 * Religion: Islam (QS. Ar-Rum: 21)
 * Palette: navy (note: homepage tag says "sienna" but actual palette is navy)
 */
export const siennaConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'sienna',
  name: 'Sienna',
  mood: ['Majestic', 'Classic', 'Timeless'],
  religion: 'islam',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/sienna/bg.webp',
      decor: ['/templates/sienna/vine1.webp', '/templates/sienna/rose1.webp'],
      couple: '/templates/sienna/couple.png',
    },
    lottie: [
      { src: '/lottie/lottie_birds.json', position: 'top-right', height: '40vh' },
      { src: '/lottie/lottie_butterfly.json', position: 'top-left', height: '30vh' },
    ],
  },
  palette: {
    main: '#253A4B',
    accent: '#A7C7E7',
    background: '#FFFFFF',
    text: '#1A1611',
    muted: '#8B8378',
    dresscode: ['#A7C7E7', '#FFB6C1', '#FFFFFF'],
  },
  typography: {
    display: 'Ganthe',
    body: 'Lora',
  },
  verse: {
    type: 'quran',
    text:
      'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
    arabic:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  },
};
