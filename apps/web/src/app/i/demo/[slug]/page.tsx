import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { InvitationRenderer, getTemplateConfig, ALL_TEMPLATES } from '@akarasa/invitations';
import type { InvitationData, RSVPSubmission } from '@akarasa/types';

/**
 * Demo route — renders any template with hardcoded demo data.
 * No database needed. Used by katalog "Preview →" links.
 *
 * URL: /i/demo/elixir?to=Tamu+Undangan
 */

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}

export async function generateStaticParams() {
  return ALL_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getTemplateConfig(slug);
  if (!config) return { title: 'Template tidak ditemukan' };
  return {
    title: `Preview ${config.name} — akarasa`,
    description: `Preview desain undangan ${config.name}. ${config.mood.join(' · ')}.`,
    openGraph: { title: `Preview ${config.name} — akarasa`, type: 'website' },
  };
}

const DEMO_COUPLES: Record<string, { bride: string; groom: string; date: string; venue: string; address: string }> = {
  elixir: { bride: 'Kezia', groom: 'Hansen', date: '2026-04-11T08:00:00+07:00', venue: 'Gereja Santo Petrus', address: 'Jl. Casablanca No.88, Jakarta' },
  heritage: { bride: 'Michelle', groom: 'Daniel', date: '2026-06-20T08:00:00+07:00', venue: 'Ballroom Hotel Mulia', address: 'Jl. Asia Afrika, Senayan, Jakarta' },
  sora: { bride: 'Evelyn', groom: 'Samuel', date: '2026-06-20T10:00:00+07:00', venue: 'The Ritz-Carlton Ballroom', address: 'Jl. Sudirman Kav. 52, Jakarta' },
  velvet: { bride: 'Katryn', groom: 'Topik', date: '2026-06-20T11:00:00+07:00', venue: 'Grand Ballroom Shangri-La', address: 'Jl. Jend. Sudirman Kav. 1, Jakarta' },
  zen: { bride: 'Sophie', groom: 'Rendra', date: '2026-06-20T09:00:00+07:00', venue: 'Aksara Ballroom', address: 'Jl. Kemang Raya No.4, Jakarta' },
};

export default async function DemoPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { to } = await searchParams;

  const config = getTemplateConfig(slug);
  if (!config) notFound();

  const demo = DEMO_COUPLES[slug] ?? { bride: 'Kezia', groom: 'Hansen', date: '2026-04-11T08:00:00+07:00', venue: 'Gereja', address: 'Jakarta' };
  const guestName = to ?? 'Tamu Undangan';

  const data: InvitationData = {
    id: `demo-${slug}`,
    slug: `demo-${slug}`,
    templateSlug: slug,
    tier: 'royal',

    cover: {
      title: 'The Wedding of',
      coupleName: `${demo.bride} & ${demo.groom}`,
      dateLabel: new Date(demo.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      backgroundUrl: config.cover.assets.bg,
      videoUrl: config.cover.videoUrl,
    },
    quotes: {
      text: 'Love is not about how many days, months, or years you have been together. It is about how much you love each other every single day.',
      author: 'Unknown',
    },
    couple: {
      bride: {
        name: demo.bride,
        fullName: `${demo.bride} Andersen`,
        fatherName: 'Bapak Andersen',
        motherName: 'Ibu Andersen',
        igHandle: `@${demo.bride.toLowerCase()}.ig`,
        order: 1,
      },
      groom: {
        name: demo.groom,
        fullName: `${demo.groom} Wijaya`,
        fatherName: `Bapak ${demo.groom} Sr.`,
        motherName: `Ibu ${demo.groom}`,
        igHandle: `@${demo.groom.toLowerCase()}.ig`,
        order: 2,
      },
    },
    event: {
      sessions: [
        { id: 'holy-matrimony', label: 'Holy Matrimony', date: demo.date, startTime: '10:00', endTime: '12:00', venue: { name: demo.venue, address: demo.address, mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(demo.venue)}` } },
        { id: 'tea-pai', label: 'Tea Pai', date: demo.date, startTime: '12:30', endTime: '13:30', venue: { name: demo.venue, address: demo.address, mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(demo.venue)}` } },
        { id: 'reception', label: 'Reception', date: demo.date, startTime: '18:00', endTime: '21:00', venue: { name: demo.venue, address: demo.address, mapsUrl: `https://maps.google.com/?q=${encodeURIComponent(demo.venue)}` } },
      ],
      liveStreamUrl: undefined,
      liveStreamLabel: 'Live Streaming',
    },
    dresscode: {
      swatches: (config.palette.dresscode ?? [config.palette.main, config.palette.accent, '#FFFFFF']).map((hex, i) => ({ name: ['Main', 'Accent', 'Neutral'][i] ?? `Color ${i+1}`, hex })),
      note: 'Mohon kenakan pakaian dengan palet warna di atas.',
    },
    verse: config.verse,
    guest: {
      greeting: 'Kepada Bapak/Ibu/Saudara/i',
      name: guestName,
      openInvitationLabel: 'Buka Undangan',
      isPersonalized: !!to,
    },
    countdown: {
      targetDate: demo.date,
      labels: { days: 'Hari', hours: 'Jam', minutes: 'Menit', seconds: 'Detik' },
      saveToDateLabel: 'Simpan Tanggal',
    },
    rsvp: {
      fields: [
        { key: 'name', type: 'text', label: 'Nama', required: true },
        { key: 'attendance', type: 'radio', label: 'Kehadiran', required: true, options: [{ value: 'ATTENDING', label: 'Hadir' }, { value: 'NOT_ATTENDING', label: 'Tidak Hadir' }, { value: 'MAYBE', label: 'Masih Ragu' }] },
        { key: 'count', type: 'number', label: 'Jumlah Hadir', defaultValue: 1 },
        { key: 'message', type: 'textarea', label: 'Ucapan & Doa' },
      ],
      submitLabel: 'Kirim Ucapan',
      attendanceOptions: [
        { value: 'ATTENDING', label: 'Hadir' },
        { value: 'NOT_ATTENDING', label: 'Tidak Hadir' },
        { value: 'MAYBE', label: 'Masih Ragu' },
      ],
      wishesEnabled: true,
      wishesDisplayLimit: 50,
    },
    loveStory: {
      chapters: [
        { id: '1', title: 'Awal Bertemu', body: 'Kami bertemu pertama kali di sebuah acara teman bersama. Sebuah perjumpaan singkat yang menjadi awal dari segalanya.', date: '2019' },
        { id: '2', title: 'Jatuh Cinta', body: 'Lambat laun, kami menyadari bahwa kami lebih dari sekadar teman. Kami mulai menjalin hubungan yang lebih dekat.', date: '2020' },
        { id: '3', title: 'Tunangan', body: 'Setelah bertahun-tahun bersama, kami memutuskan untuk melangkah ke jenjang berikutnya. Sebuah lamaran yang penuh kejutan dan air mata bahagia.', date: '2025' },
        { id: '4', title: 'Pernikahan', body: 'Dan kini, kami siap untuk mengikat janji suci di hadapan Tuhan dan keluarga. Kami menantikan kehadiran Anda di hari bahagia kami.', date: '2026' },
      ],
    },
    gallery: {
      images: [
        { url: 'https://images.unsplash.com/photo-1606800052052-a08af414f6b9?w=400', alt: 'Prewedding 1' },
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', alt: 'Prewedding 2' },
        { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400', alt: 'Prewedding 3' },
        { url: 'https://images.unsplash.com/photo-1537633552985-df8429d7e297?w=400', alt: 'Prewedding 4' },
        { url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400', alt: 'Prewedding 5' },
        { url: 'https://images.unsplash.com/photo-1519225421980-715cb0b6a5ab?w=400', alt: 'Prewedding 6' },
      ],
      layout: 'masonry',
      lightbox: true,
    },
    gift: {
      items: [
        { id: 'g1', type: 'bank-transfer', bankName: 'BCA', accountNumber: '1234567890', accountName: demo.bride, copyLabel: 'Salin', copiedLabel: 'Tersalin' },
        { id: 'g2', type: 'bank-transfer', bankName: 'Mandiri', accountNumber: '0987654321', accountName: demo.groom, copyLabel: 'Salin', copiedLabel: 'Tersalin' },
      ],
      sendGiftLabel: 'Kirim Hadiah',
      copyRekeningLabel: 'Salin Rekening',
      note: 'Doa restu Anda adalah hadiah terindah. Namun jika ingin memberi tanda kasih, kami menyediakan amplop digital.',
    },
    closing: {
      message: 'Merupakan kebahagiaan dan kehormatan bagi kami jika Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.',
      coupleSignature: `${demo.bride} & ${demo.groom}`,
      footerNote: 'Powered by akarasa',
    },
    music: {
      youtubeUrl: 'https://www.youtube.com/watch?v=IcrbM1l_BoI',
      autoplayOnCoverOpen: true,
    },
    events: { onCoverOpen: undefined },
  };

  const onSubmitRSVP = async (submission: RSVPSubmission) => {
    'use server';
    // Demo mode — no actual submission. In production, this would POST to /api/rsvp.
    console.log('[Demo] RSVP submission:', submission);
  };

  return (
    <InvitationRenderer
      templateSlug={slug}
      data={data}
      onSubmitRSVP={onSubmitRSVP}
      wishes={[
        { id: 'w1', guestName: 'Budi Santoso', message: 'Selamat menempuh hidup baru! Semoga bahagia selalu.', attendance: 'ATTENDING', createdAt: new Date(Date.now() - 86400000).toISOString() },
        { id: 'w2', guestName: 'Siti Rahma', message: 'Barakallahu lakuma wa baraka alaikuma. Semoga sakinah mawaddah warahmah.', attendance: 'ATTENDING', createdAt: new Date(Date.now() - 43200000).toISOString() },
        { id: 'w3', guestName: 'Andi Wijaya', message: 'Congrats on your wedding! Wish I could be there.', attendance: 'MAYBE', createdAt: new Date(Date.now() - 3600000).toISOString() },
      ]}
    />
  );
}
