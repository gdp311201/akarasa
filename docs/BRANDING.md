# Branding akarasa

> **akarasa** — akar + rasa. Akar yang kuat menumbuhkan rasa yang tulus.

---

## 1. Identitas Brand

### Nama
**akarasa** (semua huruf kecil, satu kata)

Dari kata:
- **akar** — root, fondasi yang menguatkan, sumber kehidupan
- **rasa** — perasaan, hati, cita rasa, kepekaan

Makna gabungan: pernikahan adalah akar dari keluarga; undangan adalah rasa pertama yang kita bagikan kepada orang terkasih.

### Tagline
- **Utama**: *"akar yang kuat menumbuhkan rasa yang tulus"*
- **Singkat**: *"akar yang menumbuhkan rasa"*
- **Versi English**: *"rooted in love, growing with feeling"*

### Positioning
E-invitation platform Indonesia yang:
- Berakar di budaya Indonesia (Bahasa Indonesia sebagai default, dukungan penuh adat Islam/Kristen/Tionghoa)
- Memberi rasa personal lewat personalisasi nama tamu
- Tumbuh bersama pasangan lewat 3 tier fleksibel
- Tulus: tidak ada hidden fee, harga transparan, support lokal

### Persona
- **Target**: pasangan muda Indonesia (25-35 tahun), urban, kelas menengah, tech-savvy tapi tetap nilai tradisional
- **Voice**: hangat, personal, jujur, tidak over-promotional. Bahasa Indonesia santai dengan sentuhan puitis.
- **Tone**: confident tapi humble, modern tapi berakar.

---

## 2. Logo

### Konsep
Monogram huruf **"a"** kecil yang membentuk:
- Batang vertikal = batang akar
- Lingkaran bawah = biji benih yang tumbuh
- Ekorna melengkung ke bawah = akar yang menyebar ke tanah

Logo sederhana, recognizable dalam ukuran kecil (favicon 16×16), monochrome-friendly.

### SVG Logo (primary, monogram only)

Lihat file: `packages/ui/src/logo/akarasa-mark.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <!-- Batang + benih -->
  <path d="M32 8 C28 20 26 32 28 44 C30 52 32 56 32 56" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <!-- Daun kiri -->
  <path d="M28 28 C20 26 14 30 14 36 C20 38 26 36 28 30" fill="currentColor" opacity="0.8"/>
  <!-- Daun kanan -->
  <path d="M32 22 C40 20 46 24 46 30 C40 32 34 30 32 24" fill="currentColor" opacity="0.6"/>
  <!-- Akar menyebar -->
  <path d="M32 56 C28 58 24 60 22 62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M32 56 C36 58 40 60 42 62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  <path d="M32 56 L32 62" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
</svg>
```

### Logo dengan Wordmark

```
[mark]  akarasa
        akar yang menumbuhkan rasa
```

Font wordmark: **Cormorant Garamond** (serif elegan) — all lowercase, letter-spacing -0.02em.

### Logo Usage
- **Primary**: wordmark + tagline, untuk header website, footer, email signature
- **Mark only**: untuk favicon, app icon, social avatar, loading screen
- **Monochrome**: hitam di atas putih, putih di atas warna brand
- **Min size**: 24×24 px (mark only), 120×40 px (wordmark)

---

## 3. Color Palette

### Primary Palette — "Tanah & Akar"

Palette earthy-warm yang merepresentasikan akar, kayu, dedaunan, tanah. **Bukan** pink/maroon/gold yang umum di industri wedding. Ini diferensiasi visual utama.

| Token | Hex | Penggunaan |
|---|---|---|
| `--akar-gelap` | `#2B2419` | Teks utama, background gelap |
| `--akar-tanah` | `#4A3F2E` | Heading, aksen utama |
| `--akar-kayu` | `#7A6A4F` | Secondary text, border |
| `--akar-pasir` | `#C9B894` | Aksen lembut, divider |
| `--akar-krem` | `#F5EFE0` | Background section terang |
| `--akar-putih` | `#FFFCF5` | Background utama, off-white |

### Accent Palette — "Daun & Bunga"

| Token | Hex | Penggunaan |
|---|---|---|
| `--daun-hijau` | `#5C6E4C` | Aksen alami, CTA secondary |
| `--daun-sage` | `#9DAA82` | Aksen lembut, dresscode |
| `--bunga-merah` | `#A04331` | CTA primary, alert |
| `--bunga-rose` | `#D89A8E` | Aksen romantis, hover state |
| `--langit-pagi` | `#E8DCC4` | Background hero, soft accent |

### Neutral Palette

| Token | Hex | Penggunaan |
|---|---|---|
| `--netral-900` | `#1A1611` | Teks paling gelap |
| `--netral-700` | `#4A4038` | Teks body |
| `--netral-500` | `#8B8378` | Teks secondary |
| `--netral-300` | `#C4BCA8` | Border |
| `--netral-100` | `#E8E2D2` | Background section |
| `--netral-50` | `#FAF7EF` | Background page |

### Semantic Colors

| Token | Hex | Penggunaan |
|---|---|---|
| `--success` | `#5C8A4C` | RSVP hadir, status sukses |
| `--warning` | `#C4944A` | RSVP ragu, status pending |
| `--danger` | `#A04331` | RSVP tidak hadir, error |
| `--info` | `#4A6A8A` | Info, link |

---

## 4. Typography

### Display Font — Cormorant Garamond
- Untuk heading besar, hero, judul section
- Bobot: 400 (Regular), 500 (Medium), 600 (SemiBold)
- Style: serif klasik dengan kontras tinggi — elegan tapi modern

```css
font-family: 'Cormorant Garamond', Georgia, serif;
```

### Body Font — Plus Jakarta Sans
- Untuk body text, UI, label, button
- Bobot: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- Style: sans-serif modern humanis, dirancang khusus untuk layar

```css
font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
```

### Accent Font — Amiri (untuk ayat Al-Quran / kutipan Arab)
- Untuk ayat QS Ar-Rum 21, kutipan Arab lainnya
- Style: Naskh klasik Arabic

```css
font-family: 'Amiri', 'Scheherazade New', serif;
```

### Type Scale (Desktop)

| Token | Size | Line | Weight | Penggunaan |
|---|---|---|---|---|
| `display-1` | 72px | 1.1 | 500 | Hero headline |
| `display-2` | 56px | 1.15 | 500 | Section heading utama |
| `h1` | 44px | 1.2 | 600 | Page title |
| `h2` | 36px | 1.25 | 600 | Section title |
| `h3` | 28px | 1.3 | 600 | Subsection title |
| `h4` | 22px | 1.35 | 600 | Card title |
| `body-lg` | 18px | 1.6 | 400 | Lead paragraph |
| `body` | 16px | 1.6 | 400 | Body text |
| `body-sm` | 14px | 1.55 | 400 | Secondary text |
| `caption` | 12px | 1.5 | 500 | Caption, label |

---

## 5. Visual Language

### Foto
- **Style**: editorial, natural light, warm tones, candid moments (bukan stiff studio)
- **Treatment**: sedikit warm/sepia tint, contrast moderate, saturation medium-low
- **Lokasi**: outdoor (taman, pantai, urban) lebih disukai daripada studio
- **Aspek rasio**: 4:5 untuk portrait couple, 16:9 untuk landscape, 1:1 untuk gallery

### Ilustrasi
- **Style**: line-art minimalis, hand-drawn feel
- **Tema**: botanical (daun, ranting, bunga), tidak ada mahkota/crystal/bling
- **Warna**: monochrome (currentColor) untuk fleksibilitas

### Ikon
- Library: **Lucide React** (line-icon konsisten)
- Style: stroke 1.5px, rounded corner
- Size: 16/20/24/32px

### Animasi
- **Slow & smooth** — easing `cubic-bezier(0.16, 1, 0.3, 1)` (expo out)
- **Durations**: 200ms (micro), 400ms (small), 700ms (medium), 1200ms (large)
- **NO bouncy/springy** — kecuali untuk micro-interaction button
- Lottie untuk dekoratif (burung, bunga berayun), Framer Motion untuk UI

---

## 6. Voice & Tone

### Voice (selalu)
- Hangat, personal, jujur
- Bahasa Indonesia santai, tidak kaku formal
- Sentuhan puitis di momen yang tepat (hero, ayat)
- Tidak hard-sell, tidak urgensi palsu

### Tone (context-aware)
- **Marketing homepage**: inspiring + informative
- **App builder dashboard**: clear + helpful + non-judgmental
- **Invitation view**: romantic + welcoming + puitis
- **Email transaksional**: clear + warm + singkat
- **Error states**: helpful + apologetic + solusi-driven

### Don't
- ❌ "Pesan sekarang sebelum kehabisan!" (urgensi palsu)
- ❌ "Undangan terbaik di Indonesia" (klaim superlatif)
- ❌ Emoji berlebihan di copy resmi
- ❌ Bahasa Inggris di konten yang ditujukan untuk pasar Indonesia

### Do
- ✅ "Mulai dari Rp 295.000 — pilih paket yang pas untuk pernikahanmu"
- ✅ "Setiap undangan kami buat dengan hati, seperti menulis surat untuk tamu terkasih"
- ✅ "Kami di sini kalau butuh bantuan — chat WhatsApp kapan saja"

---

## 7. Aplikasi Brand

### Domain
- **Production**: `akarasa.id`
- **Staging**: `staging.akarasa.id`
- **Subdomain invitation**: `<slug>.akarasa.id` (setelah fitur custom domain aktif)
- **Asset CDN**: `assets.akarasa.id`

### Email
- From: `akarasa <noreply@akarasa.id>`
- Support: `hai@akarasa.id`
- Signature: logo mark + tagline

### WhatsApp Business
- Display name: `akarasa`
- About: `undangan pernikahan digital · akar yang menumbuhkan rasa`
- Profile photo: logo mark

### Social Media
- **Instagram**: `@akarasa.id`
- **TikTok**: `@akarasa.id`
- **YouTube**: `akarasa`
- Handle pattern: konsisten `@akarasa.id` di semua platform

---

## 8. Brand Guidelines Compliance Checklist

Sebelum publish konten apapun (web, email, social, ad):
- [ ] Pakai palette `--akar-*` dan `--daun-*`, bukan pink/maroon/gold generic
- [ ] Font: Cormorant Garamond (display) + Plus Jakarta Sans (body)
- [ ] Logo konsisten — jangan stretch, jangan recolor selain yang diizinkan
- [ ] Copy pakai Bahasa Indonesia, tone hangat-personal
- [ ] Foto: warm tones, natural light, no over-saturation
- [ ] Animasi: slow & smooth, no bouncy

---

_This branding document is the single source of truth for akarasa visual + verbal identity. Updates require review dari founder._
