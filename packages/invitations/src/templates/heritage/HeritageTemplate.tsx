'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { heritageConfig } from './config';

export type HeritageTemplateProps = ArcanaTemplateProps;

export function HeritageTemplate(props: HeritageTemplateProps) {
  return (
    <div
      style={{
        '--main-color': heritageConfig.palette.main,
        '--accent-color': heritageConfig.palette.accent,
        '--bg-color': heritageConfig.palette.background,
        '--text-color': heritageConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
