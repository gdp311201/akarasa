'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { aetherRedConfig } from './config';

export type AetherRedTemplateProps = ArcanaTemplateProps;

export function AetherRedTemplate(props: AetherRedTemplateProps) {
  return (
    <div
      style={{
        '--main-color': aetherRedConfig.palette.main,
        '--accent-color': aetherRedConfig.palette.accent,
        '--bg-color': aetherRedConfig.palette.background,
        '--text-color': aetherRedConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
