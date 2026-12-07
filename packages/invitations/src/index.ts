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
export { ArcanaTemplate, arcanaConfig } from './arcana';
export { HarmonyTemplate, harmonyConfig } from './harmony';
export { AetherBlueTemplate, aetherBlueConfig } from './aether-blue';
export { AetherRedTemplate, aetherRedConfig } from './aether-red';
export { SunnyTemplate, sunnyConfig } from './sunny';
export { ParadiseTemplate, paradiseConfig } from './paradise';
export { RoselineTemplate, roselineConfig } from './roseline';
export { SiennaTemplate, siennaConfig } from './sienna';
export { ElixirTemplate, elixirConfig } from './elixir';
export { HeritageTemplate, heritageConfig } from './heritage';
export { SoraTemplate, soraConfig } from './sora';
export { VelvetTemplate, velvetConfig } from './velvet';
export { ZenTemplate, zenConfig } from './zen';

// Section components (for custom templates that compose their own)
export {
  Cover, Quotes, Couple, Event, Dresscode, Verse,
  Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing,
  type CoverProps, type QuotesProps, type CoupleProps, type EventProps,
  type DresscodeProps, type VerseProps, type GuestProps, type CountdownProps,
  type RSVPProps, type LoveStoryProps, type GalleryProps, type GiftProps, type ClosingProps,
} from './sections';
