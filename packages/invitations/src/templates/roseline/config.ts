import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

/**
 * Roseline — Elegant Series
 * Mood: Romantic · Blush · Soft
 * Religion: Islam (QS. Ar-Rum: 21)
 * Palette: charcoal + sage (note: homepage tag says "blush" but actual palette is dark)
 */
export const roselineConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'roseline',
  name: 'Roseline',
  mood: ['Romantic', 'Blush', 'Soft'],
  religion: 'islam',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/roseline/bg.webp',
      decor: ['/templates/roseline/floral-vine.png', '/templates/roseline/sparkle.png'],
      couple: '/templates/roseline/couple.png',
    },
  },
  palette: {
    main: '#444040',
    accent: '#B1C5A4',
    background: '#FAF7EF',
    text: '#1A1611',
    muted: '#8B8378',
    dresscode: ['#AD9078', '#FFFFFF'],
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
