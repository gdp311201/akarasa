'use client';

import type { InvitationData, RSVPSubmission, TemplateConfig } from '@akarasa/types';
import { ArcanaTemplate, type ArcanaTemplateProps } from './arcana';
import { HarmonyTemplate } from './harmony';
import { AetherBlueTemplate } from './aether-blue';
import { AetherRedTemplate } from './aether-red';
import { SunnyTemplate } from './sunny';
import { ParadiseTemplate } from './paradise';
import { RoselineTemplate } from './roseline';
import { SiennaTemplate } from './sienna';
import { ElixirTemplate } from './elixir';
import { HeritageTemplate } from './heritage';
import { SoraTemplate } from './sora';
import { VelvetTemplate } from './velvet';
import { ZenTemplate } from './zen';

import { arcanaConfig } from './arcana/config';
import { harmonyConfig } from './harmony/config';
import { aetherBlueConfig } from './aether-blue/config';
import { aetherRedConfig } from './aether-red/config';
import { sunnyConfig } from './sunny/config';
import { paradiseConfig } from './paradise/config';
import { roselineConfig } from './roseline/config';
import { siennaConfig } from './sienna/config';
import { elixirConfig } from './elixir/config';
import { heritageConfig } from './heritage/config';
import { soraConfig } from './sora/config';
import { velvetConfig } from './velvet/config';
import { zenConfig } from './zen/config';

export type TemplateProps = ArcanaTemplateProps;

export const templateRegistry: Record<
  string,
  { Component: React.FC<TemplateProps>; config: TemplateConfig }
> = {
  arcana: { Component: ArcanaTemplate, config: arcanaConfig },
  harmony: { Component: HarmonyTemplate, config: harmonyConfig },
  'aether-blue': { Component: AetherBlueTemplate, config: aetherBlueConfig },
  'aether-red': { Component: AetherRedTemplate, config: aetherRedConfig },
  sunny: { Component: SunnyTemplate, config: sunnyConfig },
  paradise: { Component: ParadiseTemplate, config: paradiseConfig },
  roseline: { Component: RoselineTemplate, config: roselineConfig },
  sienna: { Component: SiennaTemplate, config: siennaConfig },
  elixir: { Component: ElixirTemplate, config: elixirConfig },
  heritage: { Component: HeritageTemplate, config: heritageConfig },
  sora: { Component: SoraTemplate, config: soraConfig },
  velvet: { Component: VelvetTemplate, config: velvetConfig },
  zen: { Component: ZenTemplate, config: zenConfig },
};

export const ALL_TEMPLATES: TemplateConfig[] = Object.values(templateRegistry).map((t) => t.config);

export function getTemplate(slug: string) {
  return templateRegistry[slug];
}

export function getTemplateConfig(slug: string): TemplateConfig | undefined {
  return templateRegistry[slug]?.config;
}

/**
 * InvitationRenderer — given InvitationData + templateSlug, render the right template.
 * Used by /i/[slug] page (public invitation view).
 */
export function InvitationRenderer({
  templateSlug,
  data,
  onSubmitRSVP,
  wishes,
}: {
  templateSlug: string;
  data: InvitationData;
  onSubmitRSVP: (submission: RSVPSubmission) => Promise<void>;
  wishes?: TemplateProps['wishes'];
}) {
  const entry = templateRegistry[templateSlug];
  if (!entry) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-akar-gelap text-akar-putih p-6">
        <div className="text-center">
          <p className="font-display text-2xl mb-2">Template tidak ditemukan</p>
          <p className="text-sm text-akar-pasir/80">
            Template "{templateSlug}" belum terdaftar. Hubungi support@akarasa.id.
          </p>
        </div>
      </div>
    );
  }

  const { Component } = entry;
  return <Component data={data} onSubmitRSVP={onSubmitRSVP} wishes={wishes} />;
}
