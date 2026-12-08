import type { InvitationData, RSVPSubmission, TemplateConfig } from '@akarasa/types';
import { ArcanaTemplate, type ArcanaTemplateProps } from './templates/arcana';
import { HarmonyTemplate } from './templates/harmony';
import { AetherBlueTemplate } from './templates/aether-blue';
import { AetherRedTemplate } from './templates/aether-red';
import { SunnyTemplate } from './templates/sunny';
import { ParadiseTemplate } from './templates/paradise';
import { RoselineTemplate } from './templates/roseline';
import { SiennaTemplate } from './templates/sienna';
import { ElixirTemplate } from './templates/elixir';
import { HeritageTemplate } from './templates/heritage';
import { SoraTemplate } from './templates/sora';
import { VelvetTemplate } from './templates/velvet';
import { ZenTemplate } from './templates/zen';

import { arcanaConfig } from './templates/arcana/config';
import { harmonyConfig } from './templates/harmony/config';
import { aetherBlueConfig } from './templates/aether-blue/config';
import { aetherRedConfig } from './templates/aether-red/config';
import { sunnyConfig } from './templates/sunny/config';
import { paradiseConfig } from './templates/paradise/config';
import { roselineConfig } from './templates/roseline/config';
import { siennaConfig } from './templates/sienna/config';
import { elixirConfig } from './templates/elixir/config';
import { heritageConfig } from './templates/heritage/config';
import { soraConfig } from './templates/sora/config';
import { velvetConfig } from './templates/velvet/config';
import { zenConfig } from './templates/zen/config';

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
