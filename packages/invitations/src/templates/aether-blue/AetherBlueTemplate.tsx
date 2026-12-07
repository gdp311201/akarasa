'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { aetherBlueConfig } from './config';

export type AetherBlueTemplateProps = ArcanaTemplateProps;

export function AetherBlueTemplate(props: AetherBlueTemplateProps) {
  return (
    <div
      style={{
        '--main-color': aetherBlueConfig.palette.main,
        '--accent-color': aetherBlueConfig.palette.accent,
        '--bg-color': aetherBlueConfig.palette.background,
        '--text-color': aetherBlueConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
