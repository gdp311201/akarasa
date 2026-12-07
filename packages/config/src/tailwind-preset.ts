/**
 * Tailwind preset shared across apps/web + packages/ui.
 * Tailwind v4 uses CSS-first config, but we export tokens for reference.
 */
export const akarasaColors = {
  // Primary palette — Tanah & Akar
  akar: {
    gelap: '#2B2419',
    tanah: '#4A3F2E',
    kayu: '#7A6A4F',
    pasir: '#C9B894',
    krem: '#F5EFE0',
    putih: '#FFFCF5',
  },
  // Accent — Daun & Bunga
  daun: {
    hijau: '#5C6E4C',
    sage: '#9DAA82',
  },
  bunga: {
    merah: '#A04331',
    rose: '#D89A8E',
  },
  langit: {
    pagi: '#E8DCC4',
  },
  // Neutral
  netral: {
    900: '#1A1611',
    700: '#4A4038',
    500: '#8B8378',
    300: '#C4BCA8',
    100: '#E8E2D2',
    50: '#FAF7EF',
  },
  // Semantic
  success: '#5C8A4C',
  warning: '#C4944A',
  danger: '#A04331',
  info: '#4A6A8A',
} as const;

export const akarasaFonts = {
  display: ['Cormorant Garamond', 'Georgia', 'serif'],
  body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
  arabic: ['Amiri', 'Scheherazade New', 'serif'],
} as const;

export const akarasaSpacing = {
  // Wedding invitation section spacing (generous, breathable)
  section: '6rem', // 96px desktop, 4rem mobile
  sectionMobile: '4rem',
  container: '80rem', // 1280px max
  containerNarrow: '48rem', // 768px for invitation view
} as const;

export const akarasaAnimations = {
  // Slow & smooth easing — no bouncy
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)', // expo out
  durations: {
    micro: '200ms',
    small: '400ms',
    medium: '700ms',
    large: '1200ms',
  },
} as const;

/**
 * Tailwind v4 CSS-first config exports these as CSS variables.
 * apps/web/tailwind.config.ts imports this for reference.
 */
export const tailwindPreset = {
  theme: {
    extend: {
      colors: akarasaColors,
      fontFamily: {
        display: akarasaFonts.display,
        body: akarasaFonts.body,
        arabic: akarasaFonts.arabic,
      },
      spacing: akarasaSpacing,
      transitionTimingFunction: {
        akar: akarasaAnimations.ease,
      },
      transitionDuration: {
        micro: '200ms',
        small: '400ms',
        medium: '700ms',
        large: '1200ms',
      },
    },
  },
};
