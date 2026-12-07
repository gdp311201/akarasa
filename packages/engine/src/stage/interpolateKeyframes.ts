import type { Keyframe } from '@akarasa/types';
export type { Keyframe };

/**
 * Linear interpolation between two numbers.
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Find the two keyframes that bound `progress`, then interpolate values.
 * Returns partial Keyframe with interpolated x/y/scale/rotate/opacity.
 *
 * Behavior:
 * - progress < first frame → return first frame
 * - progress > last frame → return last frame
 * - in between → lerp between nearest 2 frames
 */
export function interpolateKeyframes(
  keyframes: Keyframe[],
  progress: number,
): Required<Omit<Keyframe, 'progress'>> {
  if (keyframes.length === 0) {
    return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1 };
  }

  // sort by progress ascending
  const sorted = [...keyframes].sort((a, b) => a.progress - b.progress);

  if (progress <= sorted[0]!.progress) {
    const k = sorted[0]!;
    return { x: k.x ?? 0, y: k.y ?? 0, scale: k.scale ?? 1, rotate: k.rotate ?? 0, opacity: k.opacity ?? 1 };
  }

  if (progress >= sorted[sorted.length - 1]!.progress) {
    const k = sorted[sorted.length - 1]!;
    return { x: k.x ?? 0, y: k.y ?? 0, scale: k.scale ?? 1, rotate: k.rotate ?? 0, opacity: k.opacity ?? 1 };
  }

  // find bounding frames
  let prev = sorted[0]!;
  let next = sorted[1]!;
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i]!.progress <= progress && sorted[i + 1]!.progress >= progress) {
      prev = sorted[i]!;
      next = sorted[i + 1]!;
      break;
    }
  }

  const span = next.progress - prev.progress;
  const t = span === 0 ? 0 : (progress - prev.progress) / span;

  return {
    x: lerp(prev.x ?? 0, next.x ?? 0, t),
    y: lerp(prev.y ?? 0, next.y ?? 0, t),
    scale: lerp(prev.scale ?? 1, next.scale ?? 1, t),
    rotate: lerp(prev.rotate ?? 0, next.rotate ?? 0, t),
    opacity: lerp(prev.opacity ?? 1, next.opacity ?? 1, t),
  };
}

/**
 * Snap a float progress value to the nearest integer scene index.
 * Use when scroll stops to auto-snap to nearest scene boundary.
 */
export function snapToNearestScene(progress: number, sceneCount: number): number {
  const snapped = Math.round(progress);
  return Math.max(0, Math.min(sceneCount - 1, snapped));
}

/**
 * Easing functions for smooth scroll transitions.
 */
export const easing = {
  /** expo out — akarasa signature easing */
  expoOut: (t: number): number => (t === 1 ? 1 : 1 - 2 ** (-10 * t)),
  /** cubic out — softer */
  cubicOut: (t: number): number => 1 - (1 - t) ** 3,
  /** linear — for non-eased cases */
  linear: (t: number): number => t,
};

/**
 * Convert a progress (0..N) to a CSS transform string.
 * Optionally multiply x/y by `speed` for parallax layer separation.
 */
export function toTransform(
  values: Required<Omit<Keyframe, 'progress'>>,
  speed = 1,
): string {
  return `translate3d(${values.x * speed}px, ${values.y * speed}px, 0) scale(${values.scale}) rotate(${values.rotate}deg)`;
}
