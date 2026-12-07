'use client';

import type { InvitationData, RSVPSubmission } from '@akarasa/types';
import { ArcanaTemplate } from '../arcana/ArcanaTemplate';
import { harmonyConfig } from './config';
import type { ArcanaTemplateProps } from '../arcana/ArcanaTemplate';

export type HarmonyTemplateProps = ArcanaTemplateProps;

/**
 * HarmonyTemplate — wraps ArcanaTemplate with harmonyConfig palette.
 * Section components are palette-agnostic via CSS variables, so this
 * just injects the right --main-color / --accent-color.
 */
export function HarmonyTemplate(props: HarmonyTemplateProps) {
  return (
    <div
      style={{
        '--main-color': harmonyConfig.palette.main,
        '--accent-color': harmonyConfig.palette.accent,
        '--bg-color': harmonyConfig.palette.background,
        '--text-color': harmonyConfig.palette.text,
      } as React.CSSProperties}
    >
      <ArcanaTemplate {...props} />
    </div>
  );
}
