'use client';

import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { zenConfig } from './config';

export type ZenTemplateProps = ArcanaTemplateProps;

export function ZenTemplate(props: ZenTemplateProps) {
  return (
    <div
      style={{
        '--main-color': zenConfig.palette.main,
        '--accent-color': zenConfig.palette.accent,
        '--bg-color': zenConfig.palette.background,
        '--text-color': zenConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
