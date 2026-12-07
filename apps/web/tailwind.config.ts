import type { Config } from 'tailwindcss';
import { akarasaColors, akarasaFonts, akarasaAnimations } from '@akarasa/config';

const config: Config = {
  content: [
    './src/**/*.{ts,tsx,mdx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
    '../../packages/engine/src/**/*.{ts,tsx}',
    '../../packages/invitations/src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        akar: akarasaColors.akar,
        daun: akarasaColors.daun,
        bunga: akarasaColors.bunga,
        langit: akarasaColors.langit,
        netral: akarasaColors.netral,
        success: akarasaColors.success,
        warning: akarasaColors.warning,
        danger: akarasaColors.danger,
        info: akarasaColors.info,
      },
      fontFamily: {
        display: akarasaFonts.display,
        body: akarasaFonts.body,
        arabic: akarasaFonts.arabic,
      },
      transitionTimingFunction: {
        akar: akarasaAnimations.ease,
      },
      transitionDuration: {
        micro: '200ms',
        small: '400ms',
        medium: '700ms',
        large: '1200ms',
      },
      maxWidth: {
        invitation: '32rem',
        builder: '80rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 600ms ease-out',
        'fade-in-up': 'fade-in-up 700ms cubic-bezier(0.16, 1, 0.3, 1)',
        pulse: 'pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
