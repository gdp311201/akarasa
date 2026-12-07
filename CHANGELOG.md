# Changelog

All notable changes to akarasa will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added — Initial release (v0.1.0)

- 🎉 **Branding akarasa** — nama, logo, tagline, palette "Tanah & Akar", tipografi Cormorant Garamond + Plus Jakarta Sans.
- 📦 **Monorepo Turborepo** — root config, pnpm workspaces, turbo.json, vercel.json, biome, prettier.
- 🗄️ **Database schema Prisma** — User, Account, Session, Couple, Template, Tier, AddOn, Order, OrderAddOn, Invitation, Guest, RSVP, Gift, InvitationAnalytics, CustomDomain, PromoCode, AuditLog.
- 🧬 **6 packages shared**:
  - `@akarasa/db` — Prisma client + repositories
  - `@akarasa/types` — shared TypeScript types (TemplateConfig, InvitationData, RSVPSubmission, dll)
  - `@akarasa/config` — site metadata, pricing (TIERS + ADDONS), tailwind preset, format helpers (rupiah, tanggal, slugify)
  - `@akarasa/ui` — Button, Card, Badge, Input, Container, Logo akarasa, cn() helper
  - `@akarasa/engine` — StageParallax, CoverGate, MusicPlayer (YouTube), ScrollReveal, useGuestName, useYouTubePlayer, interpolateKeyframes
  - `@akarasa/invitations` — 13 section components + 13 templates (Arcana reference + 12 scaffold) + InvitationRenderer
- 🎨 **13 templates** — 8 Elegant Series (Arcana, Harmony, Aether Blue/Red, Sunny, Paradise, Roseline, Sienna) + 5 Royal Series (Elixir, Heritage, Sora, Velvet, Zen).
- 🌐 **Marketing homepage** — 8 section (Hero, Belief, Process, DesignCollection, Testimonials, Packages, FAQ, Footer) + FloatingWhatsApp.
- 📄 **5 marketing pages** — Katalog, Harga, Tentang, Kontak, Login.
- 🛠️ **App builder scaffolds** — Dashboard, Builder/[id], Checkout.
- 🔌 **6 API routes** — RSVP (POST + GET), Checkout (POST + GET), Midtrans Webhook, Guests (POST + GET), Gifts (PUT), Invitations/[slug] (GET + PATCH).
- 💌 **Public invitation view** — /i/[slug] SSR + custom domain routing via /i/by-domain.
- 🔐 **Auth NextAuth v5** — Email magic link + Google OAuth, PrismaAdapter.
- 💳 **Midtrans integration** — Snap checkout + webhook signature verification.
- 📊 **Analytics PostHog** — 10 mandatory conversion events (page_view, click_create, click_katalog, click_package_*, click_consult, click_floating_wa, click_checkout, click_custom_domain, click_qr, click_islam_tier, click_preview, invitation_viewed, rsvp_submitted, gift_copied, payment_success).
- 🚦 **Rate limit Upstash** — RSVP 5/min, Checkout 10/jam, API 60/menit.
- 📚 **6 docs** — README, BRANDING, ARCHITECTURE, TEMPLATES, DEPLOYMENT, ROADMAP, CONTRIBUTING.
- 🌱 **Seed script** — 3 tiers + 13 templates + 14 add-ons.
- 🤖 **GitHub Actions CI** — lint + type-check + build on push/PR.
- 🎯 **SEO** — sitemap.xml, robots.ts, metadata OG, JSON-LD-ready.

### Known limitations (v0.1.0)

- Builder UI masih placeholder (form input only, no live preview iframe)
- Custom domain verification belum otomatis (manual DNS setup)
- Email templates Resend belum dibuat (skeleton only)
- Testing belum ada unit/integration/e2e test suite
- 4 template Royal (Heritage, Sora, Velvet, Zen) masih re-use Arcana skeleton, perlu custom stage scenes per template

### Roadmap next (v0.2.0)

- Builder live preview iframe
- Bulk guest import via CSV upload
- QR check-in page untuk panitia
- Custom domain auto-verify
- Email templates (order confirmation, RSVP reminder)
- Unit test (Vitest) untuk engine
- Visual regression (Chromatic)
