'use client';

import { useEffect, useRef, useState } from 'react';
import type { StageScene, AnimatedElement, Keyframe } from '@akarasa/types';
import { interpolateKeyframes, toTransform, snapToNearestScene, lerp } from './interpolateKeyframes';
import { useScrollProgress } from './useScrollProgress';

export interface StageParallaxProps {
  scenes: StageScene[];
  children?: React.ReactNode;
  /** enable scroll-snap mandatory on the container */
  scrollSnap?: boolean;
  /** smoothing factor for scroll progress (default 0.015) */
  smoothingFactor?: number;
  /** snap to nearest scene when scroll stops (default true) */
  autoSnap?: boolean;
  className?: string;
}

/**
 * StageParallax — the heart of akarasa's "cinematic" effect.
 *
 * Renders a 100vh scroll-snap container. Inside it, each "scene" is a
 * full-viewport layer with multiple `animated-element` children. Each element
 * has its own keyframes — as user scrolls, we interpolate values and apply
 * CSS transform via requestAnimationFrame.
 *
 * This is the same pattern envelope.id uses — vanilla JS + lerp + rAF,
 * NO GSAP/Three.js needed.
 */
export function StageParallax({
  scenes,
  children,
  scrollSnap = true,
  smoothingFactor = 0.015,
  autoSnap = true,
  className,
}: StageParallaxProps) {
  const scrollRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<Map<string, HTMLElement>>(new Map());
  const [activeScene, setActiveScene] = useState(0);

  const { progress, isScrolling } = useScrollProgress(scrollRef, { smoothingFactor });

  // Apply transforms on every rAF tick
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      for (const scene of scenes) {
        for (const el of scene.elements) {
          const node = elementsRef.current.get(el.id);
          if (!node) continue;

          const values = interpolateKeyframes(el.keyframes, progress);
          const transform = toTransform(values, el.speed ?? 1);
          node.style.transform = transform;
          node.style.opacity = String(values.opacity);
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scenes, progress]);

  // Auto-snap to nearest scene when scroll stops
  useEffect(() => {
    if (!autoSnap || isScrolling) return;
    const target = snapToNearestScene(progress, scenes.length);
    if (Math.abs(target - progress) < 0.05) return;

    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: target * el.clientHeight, behavior: 'smooth' });
  }, [isScrolling, progress, scenes.length, autoSnap]);

  // Update active scene for marker styling
  useEffect(() => {
    const target = snapToNearestScene(progress, scenes.length);
    if (target !== activeScene) setActiveScene(target);
  }, [progress, scenes.length, activeScene]);

  const registerElement = (id: string) => (node: HTMLElement | null) => {
    if (node) elementsRef.current.set(id, node);
    else elementsRef.current.delete(id);
  };

  return (
    <section
      ref={scrollRef}
      className={`akarasa-stage relative h-screen w-full overflow-y-scroll ${scrollSnap ? 'snap-y snap-mandatory' : ''} ${className ?? ''}`}
      style={{ scrollSnapType: scrollSnap ? 'y mandatory' : 'auto', scrollSnapStop: 'always' }}
    >
      {scenes.map((scene, sceneIdx) => (
        <div
          key={scene.id}
          className="akarasa-scene relative h-screen w-full shrink-0 snap-start overflow-hidden"
          data-scene={scene.id}
          data-scene-index={sceneIdx}
          data-active={activeScene === sceneIdx}
        >
          {scene.marker && (
            <span className="sr-only" aria-hidden="true">
              marker-{scene.label}
            </span>
          )}
          {scene.elements.map((el) => (
            <AnimatedElementView key={el.id} element={el} registerRef={registerElement(el.id)} />
          ))}
        </div>
      ))}

      {children}
    </section>
  );
}

function AnimatedElementView({
  element,
  registerRef,
}: {
  element: AnimatedElement;
  registerRef: (node: HTMLElement | null) => void;
}) {
  return (
    <div
      ref={registerRef}
      data-element={element.id}
      className="akarasa-animated-element absolute"
      style={{
        willChange: 'transform, opacity',
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden',
      }}
    >
      {/* caller renders content via slot in scene.elements[].children — but we keep it simple:
          each AnimatedElement renders its own content if provided, else empty.
          For complex layouts, override by wrapping StageParallax and using children prop. */}
      {element.id.includes('text-') || element.id.includes('-text') ? (
        <span className="block">{element.id.replace(/text-|-text/g, '')}</span>
      ) : null}
    </div>
  );
}

// re-export for template authors
export { interpolateKeyframes, snapToNearestScene, lerp, type Keyframe };
