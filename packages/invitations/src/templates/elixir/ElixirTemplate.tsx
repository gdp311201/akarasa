'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { elixirConfig } from './config';

export type ElixirTemplateProps = ArcanaTemplateProps;

/**
 * ElixirTemplate — Royal Series reference.
 * Uses dark palette + serif display font.
 * Royal tier section order includes rundown + weddingFrame (TODO: build those sections).
 */
export function ElixirTemplate(props: ElixirTemplateProps) {
  return (
    <div
      style={{
        '--main-color': elixirConfig.palette.main,
        '--accent-color': elixirConfig.palette.accent,
        '--bg-color': elixirConfig.palette.background,
        '--text-color': elixirConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
