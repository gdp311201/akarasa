'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { soraConfig } from './config';

export type SoraTemplateProps = ArcanaTemplateProps;

export function SoraTemplate(props: SoraTemplateProps) {
  return (
    <div
      style={{
        '--main-color': soraConfig.palette.main,
        '--accent-color': soraConfig.palette.accent,
        '--bg-color': soraConfig.palette.background,
        '--text-color': soraConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
