# Roadmap akarasa

> 12 minggu dari 0 ke MVP yang siap di-test 5-10 pasangan beta.

---

## Fase 0 — Setup (Minggu 1)

**Goal**: Monorepo siap, semua tooling jalan.

- [x] Init Turborepo + pnpm workspace
- [x] Setup Next.js 16 + TypeScript + Tailwind 4
- [x] Setup Prisma + Neon Postgres
- [x] Setup shadcn/ui base components
- [x] Branding doc + logo concept
- [x] Vercel deploy pipeline (auto-deploy from main)
- [ ] CI/CD via GitHub Actions (lint + type-check + build)
- [ ] Initial deploy to `staging.akarasa.id`

**Deliverable**: Repo di GitHub, staging site live (kosong tapi jalan).

---

## Fase 1 — Engine & 1 Template Reference (Minggu 2-3)

**Goal**: Engine Stage Parallax reusable + 1 template Arcana jalan end-to-end.

### Engine packages (`packages/engine/`)
- [ ] `StageParallax.tsx` — 6-scene scroll-snap dengan keyframe interpolation
- [ ] `useScrollProgress.ts` — hook baca scroll position + lerp smoothing
- [ ] `interpolateKeyframes.ts` — fungsi interpolasi {progress, x, y, scale, rotate, opacity}
- [ ] `snapToNearestScene()` — auto-snap saat scroll stop
- [ ] `CoverGate.tsx` — overlay "Buka Undangan" + trigger music + enable scroll
- [ ] `MusicPlayer.tsx` — YouTube IFrame API + state sync dengan video live
- [ ] `ScrollReveal.tsx` — IntersectionObserver class `reanimate`
- [ ] `PersonalizedGuest.tsx` — URL `?to=` hook

### Invitation sections (`packages/invitations/src/sections/`)
- [ ] Cover, Quotes, Couple, Event, Dresscode, Verse
- [ ] Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing

### Template Arcana (reference impl)
- [ ] `arcana/config.ts` — 4 variabel mood lengkap
- [ ] `arcana/ArcanaTemplate.tsx` — render 13 section
- [ ] Asset preparation + upload ke R2
- [ ] Demo page `/i/demo-arcana?to=Bapak+Andi` jalan
- [ ] Mobile responsive (375px no overflow)
- [ ] Lighthouse > 90

### API MVP
- [ ] `/api/rsvp/route.ts` — POST RSVP + GET wishes
- [ ] `/api/invitations/[slug]/route.ts` — GET invitation by slug (SSR)
- [ ] Rate limit Upstash Ratelimit

**Deliverable**: 1 undangan demo Arcana live di staging, RSVP work, music play.

---

## Fase 2 — 4 Template Tambahan (Minggu 4)

**Goal**: Total 5 template MVP (memenuhi rencana katalog MVP).

- [ ] `harmony` — rustic-garden (Kristen, earth palette)
- [ ] `paradise` — coastal (Kristen, navy+sand, video bg)
- [ ] `roseline` — dark-cinematic (Islam, charcoal)
- [ ] `elixir` — Royal tier reference (Kristen, foto landscape, scroll-snap full)

Setiap template ikuti checklist di `docs/TEMPLATES.md` §7.

**Deliverable**: 5 template live di staging dengan demo data.

---

## Fase 3 — App Builder (Minggu 5-6)

**Goal**: User bisa login, checkout, dan edit undangannya sendiri.

### Auth
- [ ] NextAuth v5 setup (Email magic link + Google OAuth)
- [ ] Login/register page
- [ ] Middleware protect `/app/*`

### Builder UI
- [ ] `/app/dashboard` — list undangan user
- [ ] `/app/builder/[id]` — tabbed editor:
  - [ ] Tab Konten: edit couple, event, love story, gallery
  - [ ] Tab Desain: pilih template, palette override
  - [ ] Tab Tamu: import CSV, manage guest list
  - [ ] Tab RSVP: real-time konfirmasi + export
  - [ ] Tab Hadiah: setup rekening + alamat fisik
  - [ ] Tab Publikasi: pilih slug, publish/unpublish
- [ ] Auto-save (debounced 5s) → `/api/invitations/[id]`
- [ ] Live preview iframe

### Checkout
- [ ] `/app/checkout/[id]` — pilih tier + add-on
- [ ] Midtrans Snap integration
- [ ] Webhook `/api/midtrans/webhook`
- [ ] Email konfirmasi (Resend)

**Deliverable**: End-to-end flow dari register → checkout → edit → publish → tamu isi RSVP.

---

## Fase 4 — Marketing Homepage (Minggu 7-8)

**Goal**: Homepage yang convert visitor jadi buyer.

### Sections (ikuti funnel envelope.id)
- [ ] Hero — headline + CTA + hero image
- [ ] Belief — "akar yang menumbuhkan rasa" story
- [ ] Process — 4 langkah (pilih desain → isi data → bayar → share)
- [ ] Testimonials — carousel + video testimonial
- [ ] Packages — 3 tier (Essential, Premium, Royal) + add-on grid
- [ ] Design Collection — filter by series/religion/mood
- [ ] FAQ — accordion 10+ pertanyaan
- [ ] Footer + WhatsApp floating button

### Pages
- [ ] `/` homepage
- [ ] `/katalog` — grid semua template dengan filter
- [ ] `/harga` — pricing detail + FAQ
- [ ] `/tentang` — story + team
- [ ] `/kontak` — form + WhatsApp
- [ ] `/blog` (placeholder, isi 3-5 artikel SEO)

### Tracking
- [ ] PostHog event per tombol (10 wajib event)
- [ ] Vercel Analytics + Web Vitals
- [ ] Meta Pixel + Google Ads (kalau mulai iklan)

**Deliverable**: Marketing site live di `akarasa.id`, Lighthouse > 95, conversion tracking work.

---

## Fase 5 — Diferensiasi (Minggu 9-10)

**Goal**: Fitur yang tidak ada di envelope.id.

### Akad Nikah Islam Full
- [ ] Template khusus Islam dengan Bahasa Indonesia (bukan English)
- [ ] Section akad nikah khusus (khotbah, ijab kabul, Mahar display)
- [ ] Doa restu ortu section
- [ ] QR check-in built-in (tidak perlu produk terpisah)

### QR Check-in Built-in
- [ ] Generate QR per tamu di builder
- [ ] Page check-in `/check-in/[slug]` untuk panitia
- [ ] Real-time count hadir di dashboard
- [ ] Export laporan kehadiran CSV

### Custom Domain
- [ ] Setup CNAME detection
- [ ] Vercel wildcard domain config
- [ ] SSL auto-provision via Vercel
- [ ] UI di builder untuk claim domain

### Bahasa Indonesia Full
- [ ] Audit semua label English → translate
- [ ] Section preview dengan Bahasa Indonesia default
- [ ] English sebagai opsi (toggle di builder)

**Deliverable**: 3 fitur diferensiasi live, jadi USP vs kompetitor.

---

## Fase 6 — Beta & Polish (Minggu 11-12)

**Goal**: 5-10 pasangan beta test, polish UX, siap launch.

### Beta Recruitment
- [ ] Landing page `/beta` untuk recruit tester
- [ ] Email outreach ke 20 calon beta tester (Instagram follower, komunitas wedding)
- [ ] Pilih 5-10 tester, gratis 3 bulan
- [ ] Onboarding session 30 menit per tester

### Polish
- [ ] Fix semua bug report dari beta tester
- [ ] Performance audit (Lighthouse semua page > 95)
- [ ] Accessibility audit (WCAG AA)
- [ ] Mobile UX audit (test di 5 device beda)
- [ ] Empty state + loading state + error state di semua page
- [ ] Onboarding tour pertama kali user login

### Launch Prep
- [ ] Press kit (logo, screenshot, founder bio)
- [ ] Launch email blast ke 1000+ waitlist (kalau ada)
- [ ] Instagram + TikTok content 5 post launch
- [ ] Product Hunt launch
- [ ] Wedding forum seeding (Kaskus, Femaledaily, etc)

### Soft Launch
- [ ] Akun Midtrans production aktif
- [ ] DNS `akarasa.id` propagate
- [ ] Monitoring uptime + error alert
- [ ] Support channel (WhatsApp + email) siap 24/7 minggu pertama

**Deliverable**: Public launch di `akarasa.id`, 5+ transaksi sukses di minggu pertama.

---

## Post-Launch Roadmap (Q1 2027+)

### Q1 2027 — Growth
- [ ] Affiliate program (10% commission untuk reseller)
- [ ] Blog SEO 20 artikel (target 1000 organic traffic/bulan)
- [ ] Google Ads + Meta Ads scale
- [ ] Wedding vendor partnership (photographer, venue, catering)
- [ ] Template baru bulanan (target 20+ template end of Q1)

### Q2 2027 — Scale
- [ ] Mobile app (React Native) — untuk builder on-the-go
- [ ] AI assistant — generate love story dari input brief
- [ ] Live streaming terintegrasi (bukan YouTube embed)
- [ ] Virtual attendance / hybrid event
- [ ] International expansion (Malaysia, Singapore, Brunei)

### Q3 2027 — Enterprise
- [ ] White-label solution untuk wedding organizer
- [ ] API public untuk integrate ke platform lain
- [ ] Bulk discount untuk 50+ undangan
- [ ] Custom template commission (designer marketplace)

---

## KPI Tracking

| Metric | Target Q4 2026 | Target Q1 2027 | Target Q2 2027 |
|---|---|---|---|
| Undangan published | 50 | 200 | 500 |
| Revenue | Rp 25jt | Rp 100jt | Rp 250jt |
| Conversion rate visitor → buyer | 2% | 3% | 4% |
| Avg order value | Rp 500rb | Rp 600rb | Rp 750rb |
| Lighthouse score | 90 | 95 | 95 |
| NPS | 50 | 60 | 70 |
| Active templates | 5 | 15 | 25 |

---

## Risk Mitigation

| Risk | Mitigation |
|---|---|
| Vercel bill meledak | Setup spending alert $100, monitor weekly |
| Midtrans reject (fraud) | Manual review order > Rp 1jt, KYC untuk custom domain |
| Asset R2 kebanyakan | Auto-compress upload, lifecycle policy 90 hari untuk draft |
| Database bottleneck | Read replica Neon, caching Vercel KV untuk invitation view |
| Competitor copy template | DMCA takedown, trademark "akarasa", unique branding |
| Team burnout | Realistic timeline, no all-nighter, delegate ke freelancer untuk asset prep |

---

_Roadmap ini living document. Update tiap akhir minggu di standup._
