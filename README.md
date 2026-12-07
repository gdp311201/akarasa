<div align="center">

# akarasa

**akar · rasa** — undangan pernikahan digital yang berakar dari rasa.

E-invitation platform Indonesia. Built with Next.js 16, Turborepo, TypeScript, Prisma, dan Midtrans.

</div>

---

## ✨ Apa itu akarasa?

akarasa adalah platform e-invitation pernikahan untuk pasar Indonesia. Rebranding dari konsep envelope.id dengan pendekatan yang lebih modern: 1 engine reusable + 4 variabel mood = N desain. Tersedia dalam 3 tier (Basic, Premium, Royal) plus diferensiasi untuk pasar Muslim Indonesia.

> **akarasa** berasal dari kata **akar** (root, fondasi yang menguatkan) + **rasa** (perasaan, hati). Akar yang kuat menumbuhkan rasa yang tulus. Pernikahan adalah akar dari keluarga; undangan adalah rasa pertama yang kita bagikan.

---

## 🏗️ Arsitektur

Monorepo Turborepo dengan 3 lapis:

```
akarasa/
├── apps/
│   └── web/                      # Next.js 16 (App Router) — marketing + app builder + invitation view
├── packages/
│   ├── db/                       # Prisma schema + client
│   ├── types/                    # Shared TypeScript types
│   ├── engine/                   # Stage parallax engine, music player, scroll-snap
│   ├── ui/                       # Shared UI components (shadcn/ui based)
│   ├── config/                   # Tailwind preset, ESLint, TS config
│   └── invitations/              # 13 template desain (Arcana, Harmony, Aether, dst.)
├── scripts/
│   └── seed.ts                   # Seed 13 templates + 3 tiers + 14 add-ons
├── docs/                         # Branding, arsitektur, deployment, roadmap
└── turbo.json
```

### Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js 16 (App Router, RSC, Turbopack) |
| Language | TypeScript 5.6 strict |
| Monorepo | Turborepo + pnpm workspaces |
| Database | PostgreSQL via Prisma 5 |
| Auth | NextAuth.js v5 |
| Payment | Midtrans Snap |
| Storage | Cloudflare R2 (S3-compatible) |
| Email | Resend |
| Analytics | PostHog |
| Animasi | Framer Motion + Lottie (NO GSAP/Three.js) |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Deploy | Vercel |

---

## 🚀 Quick Start

### Prasyarat

- Node.js 20+ (lihat `.nvmrc`)
- pnpm 9+ (`npm i -g pnpm`)
- PostgreSQL 14+ (atau akun Neon/Supabase/Vercel Postgres)

### Install

```bash
git clone https://github.com/yourusername/akarasa.git
cd akarasa
pnpm install
```

### Setup environment

```bash
cp .env.example .env
# Edit .env — isi DATABASE_URL, NEXTAUTH_SECRET, Midtrans keys, S3 keys, dll
```

### Setup database

```bash
pnpm db:generate     # generate Prisma client
pnpm db:push         # push schema ke DB
pnpm db:seed         # seed 13 templates + 3 tiers + 14 add-ons
```

### Run dev server

```bash
pnpm dev
# Buka http://localhost:3000
```

---

## 📦 Deploy ke Vercel

1. Push repo ke GitHub.
2. Import ke Vercel — auto-detect Next.js + pnpm monorepo.
3. Tambahkan env vars (lihat `.env.example`) — di Vercel gunakan encrypted env vars, jangan paste plain.
4. Setup database (Neon Postgres recommended — free tier generous).
5. Setup Cloudflare R2 bucket untuk asset upload.
6. Deploy. Domain default `*.vercel.app`, lalu custom domain `akarasa.id`.

Detail lengkap: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)

---

## 🎨 Branding akarasa

- **Nama**: akarasa (akar + rasa)
- **Tagline**: *"akar yang kuat menumbuhkan rasa yang tulus"*
- **Logo**: monogram "a" yang membentuk akar + titik (biji benih). Lihat [`docs/BRANDING.md`](docs/BRANDING.md).
- **Warna**: earthy + warm (palette akar, kayu, dedaunan, tanah). Bukan pink/maroon/gold yang umum.
- **Bahasa**: Bahasa Indonesia sebagai default, English sebagai opsi.

Detail lengkap: [`docs/BRANDING.md`](docs/BRANDING.md)

---

## 💎 Katalog Desain (13 templates)

Inspirasi struktur dari analisis envelope.id. 1 engine + 4 variabel mood.

### Elegant Series (8 — paket Essential/Premium)

| Nama | Tag | Religion | Palette |
|---|---|---|---|
| Arcana | Nature · Lush · Dreamy | Islam | earthy mauve + olive |
| Harmony | Elegant · Warm · Rustic | Kristen | earth + camel + terracotta |
| Aether Blue | Fresh · Airy · Breezy | Kristen | navy/teal + sky |
| Aether Red | Romantic · Bold · Passionate | Kristen | maroon |
| Sunny | Vibrant · Outdoor · Cheerful | Kristen | mocha + tan |
| Paradise | Dreamy · Coastal · Soft | Kristen | navy + sand |
| Roseline | Romantic · Blush · Soft | Islam | charcoal + sage |
| Sienna | Majestic · Classic · Timeless | Islam | navy + pastel |

### Royal Series (5 — paket Royal)

| Nama | Cover Media | Religion |
|---|---|---|
| Elixir | Foto landscape | Kristen |
| Heritage | Video background | Kristen + Tea Pai |
| Sora | Slideshow Ken Burns | Kristen + Tea Pai |
| Velvet | Video background | Kristen + Tea Pai |
| Zen | Foto + overlay | Kristen + Tea Pai |

Detail lengkap: [`docs/TEMPLATES.md`](docs/TEMPLATES.md)

---

## 🛣️ Roadmap

Lihat [`docs/ROADMAP.md`](docs/ROADMAP.md) untuk roadmap 12 minggu lengkap.

- **Minggu 1-2**: Arsitektur + engine stage parallax reusable
- **Minggu 3-4**: 5 desain MVP (1 Islam + 1 Kristen + 1 coastal + 1 rustic + 1 dark)
- **Minggu 5-6**: App builder (checkout + dashboard + RSVP backend)
- **Minggu 7-8**: Marketing homepage
- **Minggu 9-10**: Diferensiasi (QR + Islam + Bahasa Indonesia + custom domain)
- **Minggu 11-12**: Beta + tracking event per-tombol

---

## 📚 Dokumentasi

- [`docs/BRANDING.md`](docs/BRANDING.md) — Identitas brand, logo, palette, tipografi
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Arsitektur teknis, alur data, pola engine
- [`docs/TEMPLATES.md`](docs/TEMPLATES.md) — Cara bikin template baru, 4 variabel mood
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — Deploy ke Vercel + setup DB/R2/Midtrans
- [`docs/ROADMAP.md`](docs/ROADMAP.md) — Roadmap 12 minggu
- [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) — Cara kontribusi

---

## 📄 License

MIT — lihat [`LICENSE`](LICENSE).

---

<div align="center">

**akarasa** — _akar yang kuat menumbuhkan rasa yang tulus._

</div>
