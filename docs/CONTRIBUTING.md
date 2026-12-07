# Contributing to akarasa

Terima kasih sudah mau kontribusi ke akarasa! Dokumen ini menjelaskan cara berkontribusi.

---

## Code of Conduct

- **Sopan**: kita semua di sini untuk bikin produk yang baik. Tidak ada toxicity.
- **Konstruktif**: kritik ide, bukan orang. Berikan solusi, bukan cuma keluhan.
- **Inklusif**: Bahasa Indonesia sebagai default. English OK kalau lebih nyaman.
- **Hormati waktu orang lain**: review PR dalam 48 jam, jangan bikin orang nunggu.

---

## Cara Kontribusi

### 1. Fork & Clone

```bash
git clone https://github.com/USERNAME/akarasa.git
cd akarasa
pnpm install
```

### 2. Setup environment

```bash
cp .env.example .env
# Edit .env dengan kredensial dev (Neon free, R2 sandbox, Midtrans sandbox)
pnpm db:generate
pnpm db:push
pnpm db:seed
```

### 3. Branch

```bash
git checkout -b feature/nama-fitur
# atau: fix/nama-bug, docs/nama-doc, chore/nama-chore
```

### 4. Develop

Ikuti:
- [BRANDING.md](BRANDING.md) untuk visual + voice
- [ARCHITECTURE.md](ARCHITECTURE.md) untuk struktur kode
- [TEMPLATES.md](TEMPLATES.md) untuk bikin template baru
- Bio configuration di `biome.json` untuk format
- TypeScript strict mode (no `any` kecuali benar-benar perlu)

### 5. Test

```bash
pnpm type-check   # TypeScript harus pass
pnpm lint         # Biome lint harus pass
pnpm build        # Build harus sukses
```

Untuk perubahan template, pastikan:
- Lighthouse score > 90
- Mobile responsive (375px no overflow)
- Tidak ada console error

### 6. Commit

Pakai conventional commit:

```
feat: tambah template Laras
fix: perbaikan music player tidak autoplay di iOS
docs: update branding palette
chore: upgrade Next.js ke 16.1
refactor: pecah StageParallax jadi hooks terpisah
test: tambah unit test untuk interpolateKeyframes
```

### 7. Push & PR

```bash
git push origin feature/nama-fitur
```

Buat PR ke `main`. Template PR:

```markdown
## Apa yang diubah?
Deskripsi singkat perubahan.

## Kenapa diubah?
Konteks + masalah yang dipecahkan.

## Cara test
1. ...
2. ...

## Screenshot (kalau ada UI change)
Drag image ke sini.

## Checklist
- [ ] TypeScript pass
- [ ] Lint pass
- [ ] Build pass
- [ ] Test manual di mobile + desktop
- [ ] Update dokumentasi (kalau perlu)
```

---

## Struktur Commit yang Disarankan

- **1 PR = 1 fitur/fix**. Jangan campur banyak hal di 1 PR.
- **Kecil > besar**. PR 50 baris lebih gampang review dari 500 baris.
- **Atomik**. Setiap commit harus bisa jalan sendiri (tidak break build).

---

## Code Style

### TypeScript
- Strict mode (enable di `tsconfig.json`)
- Hindari `any` — pakai `unknown` + type guard
- Prefer `interface` untuk object shape, `type` untuk union/utility
- Eksplisit return type untuk function public API

### React
- Function component + hooks (no class)
- `'use client'` directive hanya jika perlu interactivity
- Server Component by default
- Props destructuring di parameter
- File component: PascalCase (`CoverGate.tsx`)
- File utility: camelCase (`useScrollProgress.ts`)

### CSS
- Tailwind utility first
- CSS variables untuk value yang sering dipakai (`--main-color`)
- Custom class untuk komponen kompleks (`.invitation-root`)
- Hindari inline style (kecuali dynamic value dari config)

### Naming
- File: `kebab-case` untuk non-component, `PascalCase` untuk component
- Variable/function: `camelCase`
- Constant: `UPPER_SNAKE_CASE`
- Type/interface: `PascalCase`
- CSS class: `kebab-case`

---

## Testing Strategy

### Unit test (Vitest)
- Function pure (interpolateKeyframes, formatRupiah, dll)
- Hook (useScrollProgress, useGuestName)
- Target: 80% coverage untuk `packages/engine/`

### Integration test (Playwright)
- Flow checkout end-to-end
- Flow RSVP tamu
- Flow builder edit + save

### Visual regression (Chromatic / Percy)
- Snapshot 13 template di 3 viewport (375px, 768px, 1440px)
- Snapshot marketing homepage

### Manual test
- Cross-browser: Chrome, Safari, Firefox, Edge
- Cross-device: iPhone SE, iPhone 14, Samsung A52, iPad, desktop
- Lighthouse audit tiap PR yang ubah UI

---

## Release Process

### Versioning
- SemVer: `MAJOR.MINOR.PATCH`
- v0.x.x: pre-1.0, API belum stabil
- v1.0.0: public launch
- Setelah v1: breaking change = major, fitur baru = minor, fix = patch

### Release flow
1. Branch `release/vX.Y.Z` dari `main`
2. Update `package.json` version di root + changed packages
3. Update `CHANGELOG.md`
4. PR ke `main`
5. Tag `vX.Y.Z` + push tag
6. GitHub Actions auto-publish ke Vercel production

### Hotfix
1. Branch `hotfix/nama-bug` dari `main`
2. Fix + test
3. PR ke `main`
4. Tag `vX.Y.Z+1` (patch)

---

## Area yang Butuh Kontribusi

### High priority
- 🎨 Template baru (Laras, Srikandi, Maheswara, dll — tema Indonesia)
- 🌐 Internasionalization (English version)
- 📱 Mobile app (React Native)
- 🔍 SEO optimization (blog, landing page)

### Medium priority
- ♿ Accessibility audit (WCAG AA)
- 🎯 Performance optimization (bundle analysis, image optimization)
- 📊 Analytics dashboard (admin view)
- 🤖 AI assistant (generate love story, suggest palette)

### Low priority / nice to have
- 🎵 Musik library (royalty-free BGM)
- 📸 Stock photo integration (Unsplash API)
- 💌 Physical invitation print partner
- 🎁 Gift registry integration (Tokopedia, Shopee wishlist)

---

## Pertanyaan?

- **GitHub Issues**: bug report + feature request
- **Email**: hai@akarasa.id
- **WhatsApp**: +62 822-1122-5002 (jam kerja 9-18 WIB)

Sebelum nanya, cek dulu:
1. [Existing issues](https://github.com/USERNAME/akarasa/issues)
2. [docs/](./docs/) folder
3. [README](./README.md)

---

_Terima kasih sudah bikin akarasa makin baik. Setiap kontribusi — besar maupun kecil — dihargai._
