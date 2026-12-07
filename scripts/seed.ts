/**
 * akarasa seed script — populate initial data.
 *
 * Run: pnpm db:seed
 *
 * Seeds:
 * - 3 tiers (essential, premium, royal)
 * - 13 templates (8 Elegant + 5 Royal)
 * - 14 add-ons
 *
 * Idempotent — safe to run multiple times (upserts).
 */
import { PrismaClient } from '@prisma/client';

const db = new PrismaClient();

const TIERS = [
  {
    code: 'ESSENTIAL' as const,
    name: 'Essential',
    description: 'Untuk pernikahan intim yang hangat dan personal.',
    price: 295000,
    activePrice: 295000,
    features: [
      '1 desain Elegant Series', 'Hingga 250 tamu', '2 sesi acara (Akad + Resepsi)',
      '13 section undangan', 'Personalisasi nama tamu (?to=)', 'Music YouTube + tombol rotating',
      'RSVP 4 field + ucapan real-time', 'Gallery 6 foto + lightbox',
      'Wedding Gift (2 rekening + copy)', 'Aktif 3 bulan',
    ],
    maxGuests: 250, maxEvents: 2, maxSections: 13, customDomain: false, qrCheckIn: false,
    rsvpFields: ['name', 'message', 'attendance', 'count'],
    sortOrder: 1, isActive: true,
  },
  {
    code: 'PREMIUM' as const,
    name: 'Premium',
    description: 'Pilihan terpopuler. Lebih banyak ruang untuk cerita kalian.',
    price: 375000,
    activePrice: 375000,
    features: [
      'Semua fitur Essential', 'Akses 8 desain Elegant Series', 'Hingga 500 tamu',
      'Custom palette & font', 'Gallery hingga 12 foto', 'Instagram Story Template',
      'Live Streaming link', 'Add to Google Calendar', 'Aktif 6 bulan',
    ],
    maxGuests: 500, maxEvents: 2, maxSections: 13, customDomain: false, qrCheckIn: false,
    rsvpFields: ['name', 'message', 'attendance', 'count'],
    sortOrder: 2, isActive: true,
  },
  {
    code: 'ROYAL' as const,
    name: 'Royal',
    description: 'Pengalaman sinematik penuh. Untuk pernikahan yang ingin dikenang.',
    price: 700000,
    activePrice: 700000,
    features: [
      'Semua fitur Premium', 'Akses 5 desain Royal Series', 'Hingga 1000 tamu',
      '3 sesi acara (incl. Tea Pai)', 'Preloader monogram inisial', 'Cover video background',
      'Scroll-snap mandatory full-page', 'RSVP 6 field', 'Rundown acara',
      'Wedding Frame via IG Highlights', 'QR Check-in built-in', 'Custom domain',
      'Aktif 12 bulan',
    ],
    maxGuests: 1000, maxEvents: 3, maxSections: 16, customDomain: true, qrCheckIn: true,
    rsvpFields: ['name', 'message', 'attendance', 'count', 'accommodation', 'allergies'],
    sortOrder: 3, isActive: true,
  },
];

const TEMPLATES = [
  // Elegant Series
  { slug: 'arcana', name: 'Arcana', series: 'ELEGANT', badge: 'BEST_SELLER', religion: 'ISLAM', mood: ['Nature', 'Lush', 'Dreamy'], main: '#66513E', accent: '#968484', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'harmony', name: 'Harmony', series: 'ELEGANT', badge: 'BEST_SELLER', religion: 'CHRISTIAN', mood: ['Elegant', 'Warm', 'Rustic'], main: '#735D53', accent: '#D8613C', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'aether-blue', name: 'Aether Blue', series: 'ELEGANT', badge: 'NONE', religion: 'CHRISTIAN', mood: ['Fresh', 'Airy', 'Breezy'], main: '#37516D', accent: '#6890B9', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'aether-red', name: 'Aether Red', series: 'ELEGANT', badge: 'NONE', religion: 'CHRISTIAN', mood: ['Romantic', 'Bold', 'Passionate'], main: '#600001', accent: '#C2A990', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'sunny', name: 'Sunny', series: 'ELEGANT', badge: 'NEW', religion: 'CHRISTIAN', mood: ['Vibrant', 'Outdoor', 'Cheerful'], main: '#735D53', accent: '#AD9078', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'paradise', name: 'Paradise', series: 'ELEGANT', badge: 'NONE', religion: 'CHRISTIAN', mood: ['Dreamy', 'Coastal', 'Soft'], main: '#223342', accent: '#AD9078', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'roseline', name: 'Roseline', series: 'ELEGANT', badge: 'NONE', religion: 'ISLAM', mood: ['Romantic', 'Blush', 'Soft'], main: '#444040', accent: '#B1C5A4', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },
  { slug: 'sienna', name: 'Sienna', series: 'ELEGANT', badge: 'NONE', religion: 'ISLAM', mood: ['Majestic', 'Classic', 'Timeless'], main: '#253A4B', accent: '#A7C7E7', tierAvailable: ['ESSENTIAL', 'PREMIUM'] },

  // Royal Series
  { slug: 'elixir', name: 'Elixir', series: 'ROYAL', badge: 'NONE', religion: 'CHRISTIAN', mood: ['Cinematic', 'Editorial', 'Warm'], main: '#1A1611', accent: '#BDB6AE', tierAvailable: ['ROYAL'] },
  { slug: 'heritage', name: 'Heritage', series: 'ROYAL', badge: 'NONE', religion: 'CHINESE', mood: ['Cinematic', 'Heritage', 'Editorial'], main: '#1A1611', accent: '#C4944A', tierAvailable: ['ROYAL'] },
  { slug: 'sora', name: 'Sora', series: 'ROYAL', badge: 'NONE', religion: 'CHINESE', mood: ['Cinematic', 'Editorial', 'Champagne'], main: '#1A1611', accent: '#F1C193', tierAvailable: ['ROYAL'] },
  { slug: 'velvet', name: 'Velvet', series: 'ROYAL', badge: 'NONE', religion: 'CHINESE', mood: ['Cinematic', 'Velvet', 'Wine'], main: '#3D1E26', accent: '#BDB6AE', tierAvailable: ['ROYAL'] },
  { slug: 'zen', name: 'Zen', series: 'ROYAL', badge: 'NONE', religion: 'CHINESE', mood: ['Cinematic', 'Zen', 'Minimal'], main: '#1A1611', accent: '#B1C4CD', tierAvailable: ['ROYAL'] },
];

const ADDONS = [
  { slug: 'custom-domain', name: 'Custom Domain', description: 'Pakai domain sendiri (kalian.com).', price: 150000, tierCode: 'PREMIUM' as const, sortOrder: 1 },
  { slug: 'qr-checkin', name: 'QR Check-in', description: 'QR per tamu, check-in real-time di lokasi.', price: 100000, tierCode: 'PREMIUM' as const, sortOrder: 2 },
  { slug: 'extra-guests-500', name: 'Extra 500 Tamu', description: 'Tambah kapasitas 500 tamu.', price: 75000, sortOrder: 3 },
  { slug: 'extra-guests-1000', name: 'Extra 1000 Tamu', description: 'Tambah kapasitas 1000 tamu.', price: 125000, sortOrder: 4 },
  { slug: 'extra-months-3', name: 'Perpanjang 3 Bulan', description: 'Perpanjang masa aktif 3 bulan.', price: 50000, sortOrder: 5 },
  { slug: 'extra-months-6', name: 'Perpanjang 6 Bulan', description: 'Perpanjang masa aktif 6 bulan.', price: 90000, sortOrder: 6 },
  { slug: 'extra-months-12', name: 'Perpanjang 12 Bulan', description: 'Perpanjang masa aktif 12 bulan.', price: 150000, sortOrder: 7 },
  { slug: 'remove-branding', name: 'Hapus Branding akarasa', description: 'Hapus logo footer.', price: 50000, sortOrder: 8 },
  { slug: 'extra-gallery-20', name: 'Gallery 20 Foto', description: 'Tambah kapasitas gallery.', price: 50000, sortOrder: 9 },
  { slug: 'video-background', name: 'Video Background', description: 'Ganti cover foto dengan video.', price: 100000, tierCode: 'PREMIUM' as const, sortOrder: 10 },
  { slug: 'ig-story-template', name: 'Instagram Story Template', description: 'Template Story IG untuk tamu.', price: 50000, sortOrder: 11 },
  { slug: 'love-story-video', name: 'Love Story Video', description: 'Embed video prewedding.', price: 75000, sortOrder: 12 },
  { slug: 'gift-registry', name: 'Gift Registry', description: 'Link Tokopedia/Shopee wishlist.', price: 50000, sortOrder: 13 },
  { slug: 'priority-support', name: 'Priority Support', description: 'WhatsApp dedicated 24/7.', price: 100000, sortOrder: 14 },
];

const SECTIONS_ELEGANT = ['cover', 'quotes', 'couple', 'event', 'dresscode', 'verse', 'guest', 'countdown', 'rsvp', 'loveStory', 'gallery', 'gift', 'closing'];
const SECTIONS_ROYAL = [...SECTIONS_ELEGANT.slice(0, 12), 'rundown', 'weddingFrame', 'closing'];

async function main() {
  console.log('🌱 Seeding akarasa...');

  // 1. Tiers
  console.log('  ↳ Tiers (3)...');
  for (const tier of TIERS) {
    await db.tier.upsert({
      where: { code: tier.code },
      create: tier,
      update: tier,
    });
  }

  // 2. Add-ons
  console.log('  ↳ Add-ons (14)...');
  for (const addon of ADDONS) {
    await db.addOn.upsert({
      where: { slug: addon.slug },
      create: { id: `addon-${addon.slug}`, ...addon, isPublished: true },
      update: { ...addon, isPublished: true },
    });
  }

  // 3. Templates
  console.log('  ↳ Templates (13)...');
  for (const tpl of TEMPLATES) {
    const isRoyal = tpl.series === 'ROYAL';
    const config = {
      palette: {
        main: tpl.main,
        accent: tpl.accent,
        background: isRoyal ? '#0E0B08' : '#FFFFFF',
        text: isRoyal ? '#F5EFE0' : '#1A1611',
      },
      typography: { display: 'Cormorant Garamond', body: 'Plus Jakarta Sans' },
      verse: tpl.religion === 'ISLAM'
        ? { type: 'quran', text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu...', source: 'QS. Ar-Rum: 21' }
        : { type: 'bible', text: 'So they are no longer two, but one flesh.', source: 'Matthew 19:6' },
    };

    await db.template.upsert({
      where: { slug: tpl.slug },
      create: {
        slug: tpl.slug,
        name: tpl.name,
        series: tpl.series,
        badge: tpl.badge,
        religion: tpl.religion,
        mood: tpl.mood,
        description: `Desain ${tpl.name} — ${tpl.mood.join(' · ')}`,
        previewUrl: `/i/demo-${tpl.slug}`,
        coverType: isRoyal ? (tpl.slug === 'heritage' || tpl.slug === 'velvet' ? 'VIDEO' : tpl.slug === 'sora' ? 'SLIDESHOW' : 'PHOTO') : 'STAGE_PARALLAX',
        palette: config.palette,
        typography: config.typography,
        verse: config.verse,
        sections: isRoyal ? SECTIONS_ROYAL : SECTIONS_ELEGANT,
        config,
        tierAvailable: tpl.tierAvailable,
        isPublished: true,
        sortOrder: TEMPLATES.indexOf(tpl) + 1,
      },
      update: {
        name: tpl.name,
        mood: tpl.mood,
        description: `Desain ${tpl.name} — ${tpl.mood.join(' · ')}`,
        previewUrl: `/i/demo-${tpl.slug}`,
        palette: config.palette,
        typography: config.typography,
        verse: config.verse,
        sections: isRoyal ? SECTIONS_ROYAL : SECTIONS_ELEGANT,
        config,
        tierAvailable: tpl.tierAvailable,
        isPublished: true,
      },
    });
  }

  console.log('\n✅ Seed complete!');
  console.log(`   ${TIERS.length} tiers, ${ADDONS.length} add-ons, ${TEMPLATES.length} templates`);
  console.log('   → Visit http://localhost:3000/katalog to see them.');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
