'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { roselineConfig } from './config';

export type RoselineTemplateProps = ArcanaTemplateProps;

export function RoselineTemplate(props: RoselineTemplateProps) {
  return (
    <div
      style={{
        '--main-color': roselineConfig.palette.main,
        '--accent-color': roselineConfig.palette.accent,
        '--bg-color': roselineConfig.palette.background,
        '--text-color': roselineConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
