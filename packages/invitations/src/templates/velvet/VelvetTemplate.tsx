'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { velvetConfig } from './config';

export type VelvetTemplateProps = ArcanaTemplateProps;

export function VelvetTemplate(props: VelvetTemplateProps) {
  return (
    <div
      style={{
        '--main-color': velvetConfig.palette.main,
        '--accent-color': velvetConfig.palette.accent,
        '--bg-color': velvetConfig.palette.background,
        '--text-color': velvetConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
