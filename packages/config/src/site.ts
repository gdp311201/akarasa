/**
 * Site-wide metadata + brand constants.
 */
export const site = {
  name: 'akarasa',
  tagline: 'akar yang menumbuhkan rasa',
  taglineLong: 'akar yang kuat menumbuhkan rasa yang tulus',
  description:
    'Undangan pernikahan digital Indonesia. Akar yang kuat menumbuhkan rasa yang tulus — pilih dari 13 desain, 3 tier fleksibel, mulai dari Rp 295.000.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://akarasa.id',
  ogImage: '/og/default.png',
  locale: 'id_ID',

  contact: {
    email: 'hai@akarasa.id',
    whatsapp: '+62 822-1122-5002',
    whatsappLink: 'https://wa.me/6282211225002',
    instagram: 'https://instagram.com/akarasa.id',
    tiktok: 'https://tiktok.com/@akarasa.id',
    youtube: 'https://youtube.com/@akarasa',
  },

  social: {
    instagram: '@akarasa.id',
    tiktok: '@akarasa.id',
    youtube: 'akarasa',
  },
} as const;

export const navigation = {
  main: [
    { label: 'Katalog', href: '/katalog' },
    { label: 'Harga', href: '/harga' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Blog', href: '/blog' },
    { label: 'Kontak', href: '/kontak' },
  ],
  footer: [
    {
      title: 'Produk',
      links: [
        { label: 'Katalog Desain', href: '/katalog' },
        { label: 'Harga & Paket', href: '/harga' },
        { label: 'Add-on', href: '/harga#addon' },
        { label: 'Demo', href: '/demo' },
      ],
    },
    {
      title: 'Perusahaan',
      links: [
        { label: 'Tentang akarasa', href: '/tentang' },
        { label: 'Blog', href: '/blog' },
        { label: 'Karir', href: '/karir' },
        { label: 'Kontak', href: '/kontak' },
      ],
    },
    {
      title: 'Bantuan',
      links: [
        { label: 'FAQ', href: '/#faq' },
        { label: 'Cara Pesan', href: '/#process' },
        { label: 'Syarat & Ketentuan', href: '/tos' },
        { label: 'Kebijakan Privasi', href: '/privacy' },
      ],
    },
  ],
} as const;
