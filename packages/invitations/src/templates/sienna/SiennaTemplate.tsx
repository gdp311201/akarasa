'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { siennaConfig } from './config';

export type SiennaTemplateProps = ArcanaTemplateProps;

export function SiennaTemplate(props: SiennaTemplateProps) {
  return (
    <div
      style={{
        '--main-color': siennaConfig.palette.main,
        '--accent-color': siennaConfig.palette.accent,
        '--bg-color': siennaConfig.palette.background,
        '--text-color': siennaConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
