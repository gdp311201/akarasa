# Templates — Cara Bikin & Struktur

> Setiap template di akarasa adalah 1 folder berisi 4 variabel mood. Ikuti panduan ini untuk bikin template baru atau modifikasi yang ada.

---

## 1. Filosofi: 1 Engine + 4 Variabel Mood

Semua 13 template di akarasa pakai **engine yang sama** (Stage Parallax + Music + Cover Gate + Personalized Guest). Yang membedakan cuma 4 variabel:

| Variabel | Pengaruh | Contoh |
|---|---|---|
| **1. Cover Media Type** | Cara hero section dirender | stage-parallax, photo, video, slideshow Ken Burns |
| **2. Palette** | Warna utama via CSS variables | `#66513E` (Arcana), `#600001` (Aether Red) |
| **3. Typography** | Font display + body + script | Roboto Slab, Margharita, Ganthe, Lora |
| **4. Verse/Quote** | Ayat pembuka (agama/sastra) | QS Ar-Rum 21, Matt 19:6, Mark 10:6-9, 1 Yoh 4:12 |

➡️ **Bikin template baru = swap 4 variabel ini**. Tidak perlu nulis kode UI dari nol.

---

## 2. Struktur Folder Template

```
packages/invitations/src/templates/<template-slug>/
├── config.ts        # 4 variabel mood + section order
├── <Name>Template.tsx  # Component utama (render sections)
└── index.ts         # Re-exports
```

Untuk template yang butuh custom component (misal gallery layout unik), tambah folder `components/`.

---

## 3. Anatomy of config.ts

```typescript
import { TemplateConfig } from '@akarasa/types';

export const arcanaConfig: TemplateConfig = {
  // === Identity ===
  slug: 'arcana',
  name: 'Arcana',
  series: 'elegant',           // 'elegant' | 'royal'
  badge: 'best-seller',        // undefined | 'best-seller' | 'new'
  mood: ['Nature', 'Lush', 'Dreamy'],
  religion: 'islam',           // 'islam' | 'christian' | 'chinese' | 'secular'
  
  // === Variabel 1: Cover Media ===
  cover: {
    type: 'stage-parallax',    // 'stage-parallax' | 'photo' | 'video' | 'slideshow'
    assets: {
      bg: '/templates/arcana/bg.webp',
      decor: [
        '/templates/arcana/cloud3.webp',
        '/templates/arcana/cloud4.webp',
        '/templates/arcana/lottie_birds.json',
      ],
      couple: '/templates/arcana/couple.png',
    },
    lottie: [
      { src: '/lottie/lottie_birds.json', position: 'top-right', height: '50vh' },
      { src: '/lottie/lottie_arrow-down.json', position: 'bottom-center', size: 70 },
    ],
  },
  
  // === Variabel 2: Palette ===
  palette: {
    main: '#66513E',           // --main-color (heading, button, accent)
    accent: '#968484',         // --accent-color (dresscode swatch, secondary)
    background: '#FFFFFF',
    text: '#000000',
    muted: '#555555',
  },
  
  // === Variabel 3: Typography ===
  typography: {
    display: 'Roboto Slab',    // heading besar
    body: 'Roboto',            // body text
    script: 'Hurricane',       // nama mempelai, accent
    arabic: 'Amiri',           // ayat Arab (untuk Islam)
  },
  
  // === Variabel 4: Verse/Quote ===
  verse: {
    type: 'quran',             // 'quran' | 'bible' | 'literary' | 'custom'
    text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum: 21',
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
  },
  
  // === Section Order ===
  // Elegant default: 13 section
  // Royal default: 16 section (+ rundown + wedding frame + extra acara)
  sections: [
    'cover', 'quotes', 'couple', 'event', 'dresscode', 'verse',
    'guest', 'countdown', 'rsvp', 'loveStory', 'gallery', 'gift', 'closing'
  ],
  
  // === Tier Restriction ===
  tierAvailable: ['essential', 'premium'],  // template ini cuma available di tier ini
  
  // === Asset Credits (untuk legal) ===
  credits: {
    photographer: 'placeholder',
    font: {
      display: 'Google Fonts (Roboto Slab)',
      script: 'Hurricane (commercial license required)',
    },
  },
};
```

---

## 4. Anatomy of Template Component

```typescript
// packages/invitations/src/templates/arcana/ArcanaTemplate.tsx
import { InvitationData } from '@akarasa/types';
import { StageParallax, CoverGate, MusicPlayer } from '@akarasa/engine';
import { 
  Cover, Quotes, Couple, Event, Dresscode, Verse,
  Guest, Countdown, RSVP, LoveStory, Gallery, Gift, Closing
} from '../../sections';
import { arcanaConfig } from './config';

export function ArcanaTemplate({ data }: { data: InvitationData }) {
  return (
    <div 
      className="invitation-root"
      style={{
        '--main-color': arcanaConfig.palette.main,
        '--accent-color': arcanaConfig.palette.accent,
        '--bg-color': arcanaConfig.palette.background,
        '--text-color': arcanaConfig.palette.text,
      } as React.CSSProperties}
    >
      {/* Preloader */}
      <Preloader variant="pulse-image" />
      
      {/* Cover Gate */}
      <CoverGate 
        coverData={data.cover}
        guestName={data.guestName}
        onOpen={() => data.events.onCoverOpen()}
      />
      
      {/* Stage Parallax (6 scenes) */}
      <StageParallax scenes={arcanaConfig.stageScenes}>
        <Cover data={data.cover} />
        <Quotes data={data.quotes} />
        <Couple data={data.couple} />
        <Event data={data.event} />
        <Dresscode data={data.dresscode} />
        <Verse data={arcanaConfig.verse} />
      </StageParallax>
      
      {/* Flow Sections */}
      <Guest data={data.guest} />
      <Countdown data={data.countdown} />
      <RSVP data={data.rsvp} />
      <LoveStory data={data.loveStory} />
      <Gallery data={data.gallery} />
      <Gift data={data.gift} />
      <Closing data={data.closing} />
      
      {/* Music Player (floating) */}
      <MusicPlayer 
        url={data.music.youtubeUrl}
        autoplayOnCoverOpen
      />
    </div>
  );
}
```

---

## 5. Cara Bikin Template Baru

### Step 1: Tentukan 4 variabel mood

Pilih kombinasi yang belum ada. Misalnya template baru "LARAS" — akustik tradisional:

| Variabel | Pilihan |
|---|---|
| Cover | photo (close-up pasangan main gitar) |
| Palette | `#3D2817` (coklat kayu) + `#D4A574` (kuning madu) |
| Typography | Playfair Display + Inter + Tangerine |
| Verse | Sastra: "Cinta itu sederhana, seperti lagu di senja hari" — Sapardi Djoko Damono |

### Step 2: Buat folder + config

```bash
mkdir packages/invitations/src/templates/laras
```

Bikin `config.ts` seperti contoh di atas.

### Step 3: Buat template component

Bikin `LarasTemplate.tsx`. Copy struktur dari `ArcanaTemplate.tsx`, ganti config import.

### Step 4: Daftarkan di renderer

Edit `packages/invitations/src/renderer.tsx`:

```typescript
import { LarasTemplate } from './templates/laras';
import { larasConfig } from './templates/laras/config';

export const templateRegistry: Record<string, { Component: React.FC<TemplateProps>, config: TemplateConfig }> = {
  arcana: { Component: ArcanaTemplate, config: arcanaConfig },
  // ... existing
  laras: { Component: LarasTemplate, config: larasConfig },
};
```

### Step 5: Tambah ke seed

Edit `scripts/seed.ts`, tambah ke array `templatesSeed`:

```typescript
{
  slug: 'laras',
  name: 'Laras',
  series: 'elegant',
  mood: ['Acoustic', 'Traditional', 'Warm'],
  religion: 'secular',
  tierAvailable: ['essential', 'premium'],
  isPublished: true,
}
```

### Step 6: Upload asset ke R2

Upload foto cover, decor, font ke:
```
s3://akarasa-assets/templates/laras/bg.webp
s3://akarasa-assets/templates/laras/decor1.webp
```

### Step 7: Test lokal

```bash
pnpm dev
# Buka http://localhost:3000/i/demo-laras?to=Bapak+Andi
```

### Step 8: Update marketing katalog

Edit `apps/web/components/marketing/DesignCollection.tsx`, tambah card Laras.

---

## 6. Katalog 13 Template Saat Ini

### Elegant Series (Essential/Premium)

| Slug | Religion | Cover Type | Palette Main | Badge |
|---|---|---|---|---|
| `arcana` | Islam | stage-parallax | `#66513E` | best-seller |
| `harmony` | Kristen | stage-parallax (rustic) | `#735D53` | best-seller |
| `aether-blue` | Kristen | stage-parallax (garden) | `#37516D` | - |
| `aether-red` | Kristen | stage-parallax (garden) | `#600001` | - |
| `sunny` | Kristen | stage-parallax (garden) | `#735D53` | new |
| `paradise` | Kristen | stage-parallax (beach) | `#223342` | - |
| `roseline` | Islam | stage-parallax (floral) | `#444040` | - |
| `sienna` | Islam | stage-parallax (botanical) | `#253A4B` | - |

### Royal Series (Royal tier)

| Slug | Religion | Cover Type | Extra Sections |
|---|---|---|---|
| `elixir` | Kristen | photo landscape | - |
| `heritage` | Kristen + Tea Pai | video background | rundown, wedding-frame |
| `sora` | Kristen + Tea Pai | slideshow Ken Burns | rundown, wedding-frame |
| `velvet` | Kristen + Tea Pai | video background | rundown, wedding-frame |
| `zen` | Kristen + Tea Pai | photo + overlay | rundown, wedding-frame |

---

## 7. Testing Checklist Template

Sebelum publish template baru:

- [ ] Config valid (TypeScript types OK)
- [ ] Render tanpa error di `/i/<slug>?to=Test`
- [ ] Mobile viewport (375px) tidak overflow horizontal
- [ ] Desktop viewport (1440px) layout balance
- [ ] Cover Gate tombol "Buka Undangan" work
- [ ] Music autoplay setelah cover open
- [ ] Scroll-snap mandatory aktif (Elegant series)
- [ ] RSVP form submit work
- [ ] Gallery lightbox work
- [ ] Wedding Gift copy rekening work
- [ ] Personalized guest name dari `?to=` work
- [ ] Lighthouse score > 90 (performance, accessibility, best practices, SEO)
- [ ] Asset di R2 load (tidak 404)
- [ ] Font load (tidak FOUT berlebihan)
- [ ] Tidak ada console error

---

## 8. Asset Preparation Guide

### Foto Cover
- Format: WebP (lossy, quality 80)
- Resolusi: 1920×1280 (landscape) atau 1080×1440 (portrait)
- Size: < 300KB per foto
- Treatment: warm tones, soft contrast

### Decor PNG
- Format: PNG (untuk transparan) atau WebP (untuk solid)
- Resolusi: 800×800 (decor kecil), 1920×1080 (decor full-bleed)
- Size: < 200KB

### Lottie
- Format: JSON (Lottie raw, bukan .lottie binary)
- Size: < 50KB per file
- Loop: infinite, autoplay

### Font
- Format: WOFF2 (modern, compressed)
- Self-hosted di R2 (jangan CDN eksternal)
- Subset: Latin + Indonesian chars (untuk body)
- Weight: max 4 weights per family

---

## 9. Migration: dari envelope.id mirror

Kalau mau konversi template envelope.id ke akarasa:

1. Buka `scripts/immersive1_extract/<NAME>/<subdomain>/index.html`
2. Extract palette dari `:root` CSS (`--main-color`, `--accent`, dll)
3. Extract font dari `WebFontConfig` atau inline style `font-family`
4. Extract verse/quote dari section `verse`/`quotes`
5. Extract section order dari urutan `data-elementor-id` container
6. Tulis `config.ts` sesuai
7. Copy template component dari ArcanaTemplate, swap config
8. Upload asset dari `wp.envelope.id` ke R2 (hati-hati copyright — gunakan sebagai inspirasi, jangan copy 1:1)

---

_This document will grow as we add more templates. Update saat ada perubahan struktur template._
