/**
 * @akarasa/invitations — 13 templates + 13 reusable section components.
 *
 * Usage:
 *   import { InvitationRenderer, getTemplateConfig, ALL_TEMPLATES } from '@akarasa/invitations';
 *
 * To register a new template:
 *   1. Create `packages/invitations/src/templates/<slug>/config.ts` + `<Name>Template.tsx`
 *   2. Add to `templateRegistry` in renderer.tsx
 *   3. Add to seed in scripts/seed.ts
 */
export { InvitationRenderer, templateRegistry, getTemplate, getTemplateConfig, ALL_TEMPLATES, type TemplateProps } from './renderer';

// Re-export all templates
export { ArcanaTemplate, arcanaConfig } from './templates/arcana';
export { HarmonyTemplate, harmonyConfig } from './templates/harmony';
export { AetherBlueTemplate, aetherBlueConfig } from './templates/aether-blue';
export { AetherRedTemplate, aetherRedConfig } from './templates/aether-red';
export { SunnyTemplate, sunnyConfig } from './templates/sunny';
export { ParadiseTemplate, paradiseConfig } from './templates/paradise';
export { RoselineTemplate, roselineConfig } from './templates/roseline';
export { SiennaTemplate, siennaConfig } from './templates/sienna';
export { ElixirTemplate, elixirConfig } from './templates/elixir';
export { HeritageTemplate, heritageConfig } from './templates/heritage';
export { SoraTemplate, soraConfig } from './templates/sora';
export { VelvetTemplate, velvetConfig } from './templates/velvet';
export { ZenTemplate, zenConfig } from './templates/zen';

// Section components (for custom templates that compose their own)
export {
  Cover, Quotes, Couple, Event, Dresscode, Verse,
  Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing,
  type CoverProps, type QuotesProps, type CoupleProps, type EventProps,
  type DresscodeProps, type VerseProps, type GuestProps, type CountdownProps,
  type RSVPProps, type LoveStoryProps, type GalleryProps, type GiftProps, type ClosingProps,
} from './sections';
