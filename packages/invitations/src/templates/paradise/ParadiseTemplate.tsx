'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { paradiseConfig } from './config';

export type ParadiseTemplateProps = ArcanaTemplateProps;

export function ParadiseTemplate(props: ParadiseTemplateProps) {
  return (
    <div
      style={{
        '--main-color': paradiseConfig.palette.main,
        '--accent-color': paradiseConfig.palette.accent,
        '--bg-color': paradiseConfig.palette.background,
        '--text-color': paradiseConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
