import type { TemplateConfig } from '@akarasa/types';
import { arcanaConfig } from '../arcana/config';

export const sunnyConfig: TemplateConfig = {
  ...arcanaConfig,
  slug: 'sunny',
  name: 'Sunny',
  badge: 'new',
  mood: ['Vibrant', 'Outdoor', 'Cheerful'],
  religion: 'christian',
  cover: {
    type: 'stage-parallax',
    assets: {
      bg: '/templates/sunny/bg2.webp',
      decor: [
        '/templates/sunny/flower1.webp',
        '/templates/sunny/flower2.webp',
        '/templates/sunny/flower3.webp',
        '/templates/sunny/cloud3.webp',
        '/templates/sunny/cloud4.webp',
      ],
      couple: '/templates/sunny/couple.png',
    },
    lottie: [
      { src: '/lottie/lottie_arrow-down.json', position: 'bottom-center', size: 70 },
    ],
  },
  palette: {
    main: '#735D53',
    accent: '#AD9078',
    background: '#FFFFFF',
    text: '#47403D',
    muted: '#C2A990',
    dresscode: ['#AD9078', '#FFFFFF'],
  },
  typography: {
    display: 'Margharita',
    body: 'Cabin',
  },
  verse: {
    type: 'bible',
    text: 'So they are no longer two, but one flesh. Therefore what God has joined together, let no one separate.',
    source: 'Matthew 19:6',
  },
};
