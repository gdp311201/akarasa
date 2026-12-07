/**
 * @akarasa/engine — invitation runtime engine.
 *
 * Components:
 *   StageParallax — cinematic 6-scene scroll-snap stage
 *   CoverGate — fixed overlay "Buka Undangan" gate
 *   MusicPlayer — floating YouTube music disc button
 *   ScrollReveal — IntersectionObserver scroll-triggered animation
 *
 * Hooks:
 *   useScrollProgress — track scroll position with smoothing
 *   useYouTubePlayer — mount YT IFrame player with state sync
 *   useGuestName — read ?to= URL param for personalized guest name
 *
 * Utilities:
 *   interpolateKeyframes — lerp between keyframes
 *   snapToNearestScene — round progress to nearest scene boundary
 *   lerp, toTransform, easing
 *
 * This engine is the SAME pattern envelope.id uses (custom vanilla JS,
 * obfuscated). We re-implement it cleanly in React + TypeScript with
 * zero GSAP/Three.js/AOS dependencies. Total bundle ~30KB gzipped.
 */
export {
  StageParallax,
  useScrollProgress,
  interpolateKeyframes,
  snapToNearestScene,
  lerp,
  toTransform,
  easing,
  type StageParallaxProps,
  type ScrollProgressOptions,
  type ScrollProgressResult,
  type Keyframe,
} from './stage';

export { MusicPlayer, useYouTubePlayer, type MusicPlayerProps, type YouTubePlayerHandle } from './music';

export { ScrollReveal, type ScrollRevealProps } from './scroll';

export { CoverGate, type CoverGateProps } from './cover';

export { useGuestName, useGuestToken, type UseGuestNameOptions } from './guest';
