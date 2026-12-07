# Arsitektur akarasa

> Bagaimana semua bagian akarasa saling terhubung.

---

## 1. High-Level Architecture

akarasa adalah monorepo Turborepo dengan **3 lapis aplikasi** yang berjalan di 1 Next.js app (untuk efisiensi Vercel):

```
┌─────────────────────────────────────────────────────────────┐
│                    akarasa.id (Next.js 16)                  │
├─────────────────────────────────────────────────────────────┤
│  / (marketing site)      → Hero, pricing, katalog, FAQ      │
│  /app/* (app builder)    → Dashboard, builder, guests, RSVP │
│  /i/[slug] (invitation)  → Public invitation view (SSR)     │
│  /api/*                  → REST API (RSVP, checkout, webhook)│
├─────────────────────────────────────────────────────────────┤
│  Packages: db · types · engine · ui · config · invitations  │
└─────────────────────────────────────────────────────────────┘
         │              │              │
         ▼              ▼              ▼
   PostgreSQL      Cloudflare R2    Midtrans
   (Neon)          (asset upload)   (payment)
```

### Kenapa 1 Next.js app, bukan terpisah?

- **Vercel free/Pro tier** lebih efisien dengan 1 project
- Sharing kode antara marketing + app + invitation view gampang
- Routing Next.js App Router cukup untuk segmentasi: `/` marketing, `/app/*` builder, `/i/*` invitation
- Kalau traffic invitation view meledak, bisa di-split ke app terpisah nanti

---

## 2. Folder Structure Detail

```
akarasa/
├── apps/
│   └── web/
│       ├── app/
│       │   ├── (marketing)/          # Route group: marketing site
│       │   │   ├── page.tsx          # Homepage
│       │   │   ├── katalog/page.tsx
│       │   │   ├── harga/page.tsx
│       │   │   ├── tentang/page.tsx
│       │   │   └── kontak/page.tsx
│       │   ├── (auth)/               # Route group: login/register
│       │   │   ├── login/page.tsx
│       │   │   └── register/page.tsx
│       │   ├── app/                  # Route group: app builder (protected)
│       │   │   ├── dashboard/page.tsx
│       │   │   ├── builder/[id]/page.tsx
│       │   │   ├── guests/[id]/page.tsx
│       │   │   ├── rsvp/[id]/page.tsx
│       │   │   ├── gifts/[id]/page.tsx
│       │   │   ├── checkout/[id]/page.tsx
│       │   │   └── settings/page.tsx
│       │   ├── i/                    # Public invitation view
│       │   │   └── [slug]/page.tsx   # SSR per invitation
│       │   ├── api/                  # API routes
│       │   │   ├── rsvp/route.ts
│       │   │   ├── guests/route.ts
│       │   │   ├── checkout/route.ts
│       │   │   ├── midtrans/webhook/route.ts
│       │   │   └── og/[slug]/route.ts  # Dynamic OG image
│       │   ├── layout.tsx            # Root layout
│       │   └── globals.css           # Global Tailwind
│       ├── components/
│       │   ├── marketing/            # Hero, Pricing, FAQ, etc.
│       │   ├── builder/              # Builder UI components
│       │   ├── invitation/           # Invitation section components
│       │   └── ui/                   # shadcn/ui re-exports
│       ├── lib/
│       │   ├── auth.ts               # NextAuth config
│       │   ├── midtrans.ts
│       │   ├── storage.ts            # R2 upload helper
│       │   └── analytics.ts          # PostHog
│       ├── middleware.ts             # Auth gating untuk /app/*
│       ├── next.config.ts
│       ├── tailwind.config.ts
│       └── tsconfig.json
├── packages/
│   ├── db/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── seed.ts
│   │   ├── src/
│   │   │   ├── client.ts             # Prisma client singleton
│   │   │   ├── repositories/         # Data access layer
│   │   │   └── index.ts
│   │   └── package.json
│   ├── types/
│   │   ├── src/
│   │   │   ├── invitation.ts         # InvitationConfig, SectionConfig
│   │   │   ├── template.ts           # TemplateMeta, TemplateMood
│   │   │   ├── rsvp.ts
│   │   │   ├── payment.ts
│   │   │   └── index.ts
│   │   └── package.json
│   ├── engine/
│   │   ├── src/
│   │   │   ├── stage/                # Stage parallax engine
│   │   │   │   ├── StageParallax.tsx
│   │   │   │   ├── useScrollProgress.ts
│   │   │   │   ├── interpolateKeyframes.ts
│   │   │   │   └── types.ts
│   │   │   ├── music/
│   │   │   │   ├── MusicPlayer.tsx
│   │   │   │   └── useYouTubePlayer.ts
│   │   │   ├── scroll/
│   │   │   │   ├── ScrollSnap.tsx
│   │   │   │   └── ScrollReveal.tsx
│   │   │   ├── cover/
│   │   │   │   └── CoverGate.tsx
│   │   │   ├── guest/
│   │   │   │   └── PersonalizedGuest.tsx
│   │   │   └── index.ts
│   │   └── package.json
│   ├── ui/
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── ...                   # shadcn/ui components
│   │   │   ├── logo/
│   │   │   │   ├── akarasa-mark.svg
│       │   │   │   └── Logo.tsx
│   │   │   └── index.ts
│   │   └── package.json
│   ├── config/
│   │   ├── src/
│   │   │   ├── tailwind-preset.ts    # Shared Tailwind config
│   │   │   ├── site.ts               # Site metadata
│   │   │   ├── pricing.ts            # Tier pricing + add-ons
│   │   │   └── index.ts
│   │   └── package.json
│   └── invitations/
│       ├── src/
│       │   ├── sections/             # Reusable section components
│       │   │   ├── Cover.tsx
│       │   │   ├── Quotes.tsx
│       │   │   ├── Couple.tsx
│       │   │   ├── Event.tsx
│       │   │   ├── Dresscode.tsx
│       │   │   ├── Verse.tsx
│       │   │   ├── Guest.tsx
│       │   │   ├── Countdown.tsx
│       │   │   ├── RSVP.tsx
│       │   │   ├── LoveStory.tsx
│       │   │   ├── Gallery.tsx
│       │   │   ├── Gift.tsx
│       │   │   └── Closing.tsx
│       │   ├── templates/
│       │   │   ├── arcana/           # Full reference impl
│       │   │   │   ├── ArcanaTemplate.tsx
│       │   │   │   ├── config.ts
│       │   │   │   └── index.ts
│       │   │   ├── harmony/
│       │   │   ├── aether-blue/
│       │   │   ├── aether-red/
│       │   │   ├── sunny/
│       │   │   ├── paradise/
│       │   │   ├── roseline/
│       │   │   ├── sienna/
│       │   │   ├── elixir/
│       │   │   ├── heritage/
│       │   │   ├── sora/
│       │   │   ├── velvet/
│       │   │   └── zen/
│       │   ├── renderer.tsx          # Template router (slug → component)
│       │   └── index.ts
│       └── package.json
├── scripts/
│   └── seed.ts                       # Seed 13 templates + 3 tiers + 14 add-ons
├── docs/
│   ├── BRANDING.md
│   ├── ARCHITECTURE.md
│   ├── TEMPLATES.md
│   ├── DEPLOYMENT.md
│   ├── ROADMAP.md
│   └── CONTRIBUTING.md
├── .github/
│   └── workflows/
│       └── ci.yml                    # Lint + type-check + build
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── vercel.json
└── README.md
```

---

## 3. Data Flow

### 3.1 Pembelian undangan (checkout flow)

```
User visit /katalog
  → Pilih template (Arcana, Harmony, dll)
  → Pilih tier (Basic / Premium / Royal)
  → Tambah add-on (custom domain, QR check-in, dll)
  → Isi data couple (nama, tanggal, venue)
  → Checkout (Midtrans Snap)
    → /api/checkout (create transaction)
    → Midtrans redirect (Snap)
    → User bayar
    → Midtrans webhook → /api/midtrans/webhook
      → Update Order status = PAID
      → Create Invitation record
      → Create default Guest list slot
      → Send email confirmation (Resend)
    → Redirect ke /app/builder/[invitationId]
```

### 3.2 Edit undangan (builder flow)

```
User login → /app/dashboard
  → Klik undangan → /app/builder/[id]
    → Load Invitation from DB (server component)
    → Render builder UI:
      - Tab "Konten": edit couple, event, love story, dll
      - Tab "Desain": pilih template, adjust palette
      - Tab "Tamu": import guest list (CSV)
      - Tab "RSVP": lihat konfirmasi real-time
      - Tab "Hadiah": setup rekening
      - Tab "Publikasi": pilih slug, publish
    → Auto-save tiap 5 detik (debounced) → /api/invitations/[id]
    → Live preview iframe → /i/[slug]?preview=true
```

### 3.3 Tamu membuka undangan (invitation view)

```
Tamu terima link (WA/email): https://akarasa.id/i/putri-budi?to=Bapak+Andi
  → Next.js SSR load Invitation by slug
  → Render template (e.g., ArcanaTemplate)
  → StageParallax engine init
  → CoverGate tampil "Dear, Bapak Andi" + tombol "Buka Undangan"
  → Tamu klik → music autoplay + scroll enable
  → Tamu scroll through 6 stage scenes (cover/quotes/couple/event/dresscode/verse)
  → Tamu lanjut ke flow sections (guest/countdown/RSVP/love story/gallery/gift/closing)
  → Tamu isi RSVP → POST /api/rsvp
    → Save to GuestRSVP table
    → Push to PostHog analytics
    → Display ucapan real-time via SWR refresh
```

---

## 4. Engine — Stage Parallax

Inti dari akarasa invitation view. Reusable engine yang dipakai semua template.

### Konsep

```
Stage = canvas viewport 100vh
  └── N scenes (default 6: cover → quotes → couple → event → dresscode → verse)
       └── Each scene = list of elements
            └── Each element = list of keyframes [{progress, x, y, scale, rotate, opacity}]
```

Saat user scroll:
1. Hitung `scrollProgress = scrollTop / clientHeight` (0..N untuk N scenes)
2. Lerp ke `currentProgress` dengan `smoothingFactor` (default 0.015)
3. Untuk setiap element, cari 2 keyframes terdekat, interpolasi nilai x/y/scale/rotate/opacity
4. Apply transform ke element via `requestAnimationFrame`
5. Saat scroll berhenti, `snapToNearestScene()` snap ke scene terdekat

### Implementasi

Lihat `packages/engine/src/stage/`:
- `useScrollProgress.ts` — hook baca scroll position
- `interpolateKeyframes.ts` — fungsi interpolasi keyframe
- `StageParallax.tsx` — React component yang orchestrate semua

### Kenapa bukan GSAP/Three.js?

- **Bundle size**: 80KB vs 250KB+ GSAP
- **Mobile perf**: rAF + lerp lebih ringan dari GSAP ticker
- **Maintainability**: 200 baris kode vs konfigurasi rumit GSAP
- **Hasil terbukti**: envelope.id pakai pola yang sama, work di mobile low-end

---

## 5. Template System — 1 Engine + 4 Variabel Mood

Setiap template (`packages/invitations/src/templates/<name>/`) cuma define 4 hal:

```typescript
// config.ts
export const arcanaConfig: TemplateConfig = {
  slug: 'arcana',
  name: 'Arcana',
  series: 'elegant',           // 'elegant' | 'royal'
  mood: ['Nature', 'Lush', 'Dreamy'],
  religion: 'islam',           // 'islam' | 'christian' | 'chinese'
  
  // Variabel 1: Cover Media
  cover: {
    type: 'stage-parallax',    // 'stage-parallax' | 'photo' | 'video' | 'slideshow'
    assets: {
      bg: '/templates/arcana/bg.webp',
      decor: ['/templates/arcana/decor1.webp'],
      couple: '/templates/arcana/couple.png',
    },
  },
  
  // Variabel 2: Palette (override default)
  palette: {
    main: '#66513E',
    accent: '#968484',
    background: '#FFFFFF',
    text: '#000000',
  },
  
  // Variabel 3: Typography
  typography: {
    display: 'Roboto Slab',
    body: 'Roboto',
    script: 'Hurricane',
    arabic: 'Amiri',
  },
  
  // Variabel 4: Verse/Quote
  verse: {
    type: 'quran',
    text: 'Dan di antara tanda-tanda...',
    source: 'QS. Ar-Rum: 21',
  },
  
  // Section order (bisa customize per template)
  sections: ['cover', 'quotes', 'couple', 'event', 'dresscode', 'verse', 
             'guest', 'countdown', 'rsvp', 'loveStory', 'gallery', 'gift', 'closing'],
};
```

Template component (`ArcanaTemplate.tsx`) tinggal render section components dengan config dari atas. **Semua logic ada di engine + sections, bukan per-template.**

---

## 6. Personalisasi Tamu

Pola: URL param `?to=Nama+Tamu` + class `.namatamu` + JS decode.

### Implementation

```typescript
// packages/engine/src/guest/PersonalizedGuest.tsx
'use client';
import { useEffect, useState } from 'react';

export function useGuestName(): string {
  const [name, setName] = useState('Tamu Undangan');
  
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      setName(decodeURIComponent(to.replace(/\+/g, ' ')));
    }
  }, []);
  
  return name;
}
```

### Untuk split undangan (premium tier)

- Generate unique link per tamu: `?to=Bapak+Andi&id=guest_xxx`
- Backend lookup `id` → validate + populate RSVP form auto
- Track open rate per tamu (PostHog event `invitation_opened`)

---

## 7. Music & Video

YouTube IFrame API sebagai primer (hemat storage, gampang ganti lagu).

### State Sync Logic
1. User klik "Buka Undangan" → trigger `playMusic()` (comply autoplay policy)
2. Music play → button rotating SVG
3. User klik video live → musik auto-pause, video play
4. Video pause/end → musik resume
5. Tab hidden (`visibilitychange`) → musik pause
6. Tab visible → musik resume (jika sebelumnya playing)

Lihat `packages/engine/src/music/`.

---

## 8. Database Schema Overview

Detail di `packages/db/prisma/schema.prisma`. Inti:

```
User (1) ──< Couple (1) ──< Invitation (N) ──< Guest (N) ──< RSVP (1)
                              │
                              ├──< Gift (N)
                              ├──< Payment (1)
                              └──< TemplateConfig (1)
Template (1) ──< Invitation (N)
Tier (1) ──< Invitation (N)
Addon (N) >< Invitation (N)  // many-to-many
```

---

## 9. Performance Budget

- **LCP** (Largest Contentful Paint): < 2.5s di 3G slow
- **CLS** (Cumulative Layout Shift): < 0.1
- **TBT** (Total Blocking Time): < 200ms
- **Bundle JS invitation view**: < 150KB gzipped (excluding YouTube iframe)
- **Bundle JS marketing**: < 200KB gzipped
- **Image**: WebP/AVIF, lazy load, `fetchpriority="high"` untuk cover

---

## 10. Security

- **Auth**: NextAuth v5 dengan email magic link + Google OAuth
- **CSRF**: built-in NextAuth
- **SQL injection**: Prisma parameterized queries
- **XSS**: React auto-escape + DOMPurify untuk rich text (love story)
- **Rate limit**: Upstash Ratelimit untuk `/api/rsvp` (5 req/min per IP)
- **Payment**: signature verification Midtrans webhook
- **PII**: data couple disimpan di PostgreSQL (encryption at rest via Neon/Supabase)

---

_This document describes the current target architecture. Implementation may evolve; update this doc when making architectural changes._
