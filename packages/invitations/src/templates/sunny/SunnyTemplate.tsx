'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { sunnyConfig } from './config';

export type SunnyTemplateProps = ArcanaTemplateProps;

export function SunnyTemplate(props: SunnyTemplateProps) {
  return (
    <div
      style={{
        '--main-color': sunnyConfig.palette.main,
        '--accent-color': sunnyConfig.palette.accent,
        '--bg-color': sunnyConfig.palette.background,
        '--text-color': sunnyConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
