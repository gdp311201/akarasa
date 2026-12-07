import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { db, invitationRepo, rsvpRepo } from '@akarasa/db';
import { InvitationRenderer, getTemplateConfig } from '@akarasa/invitations';
import type { InvitationData, RSVPSubmission } from '@akarasa/types';
import { formatDateID } from '@akarasa/config';
import { analytics, EVENTS } from '@/lib/analytics';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await db.invitation.findUnique({
    where: { slug },
    select: { brideName: true, groomName: true, weddingDate: true, template: { select: { name: true } } },
  });

  if (!invitation) return { title: 'Undangan tidak ditemukan' };

  const coupleName = `${invitation.brideName} & ${invitation.groomName}`;
  return {
    title: `Undangan Pernikahan ${coupleName}`,
    description: `Anda diundang ke pernikahan ${coupleName}${invitation.weddingDate ? ` pada ${formatDateID(invitation.weddingDate)}` : ''}. Konfirmasi kehadiran dan berikan ucapan terbaik Anda.`,
    openGraph: {
      title: `Undangan Pernikahan ${coupleName}`,
      description: `Anda diundang ke pernikahan ${coupleName}. Klik untuk membuka undangan.`,
      type: 'website',
    },
  };
}

export default async function InvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const invitation = await invitationRepo.findBySlug(slug);

  if (!invitation || invitation.status !== 'PUBLISHED') {
    notFound();
  }

  if (invitation.expiresAt && new Date() > invitation.expiresAt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-akar-gelap text-akar-putih p-6 text-center">
        <div>
          <h1 className="font-display text-3xl mb-2">Undangan sudah berakhir</h1>
          <p className="text-akar-pasir/80">Masa aktif undangan ini telah habis.</p>
        </div>
      </div>
    );
  }

  // Track view (fire-and-forget on server)
  analytics.track(EVENTS.invitationViewed, {
    invitationId: invitation.id,
    slug: invitation.slug,
    template: invitation.template?.slug,
  });

  // Fetch wishes (RSVPs marked public)
  const wishes = await rsvpRepo.findByInvitation(invitation.id, { onlyPublic: true, limit: 50 });

  // Build InvitationData for the renderer
  const data: InvitationData = {
    id: invitation.id,
    slug: invitation.slug,
    templateSlug: invitation.template?.slug ?? 'arcana',
    tier: invitation.tierCode.toLowerCase() as never,

    cover: {
      title: 'The Wedding of',
      coupleName: `${invitation.brideName} & ${invitation.groomName}`,
      dateLabel: invitation.weddingDate ? formatDateID(invitation.weddingDate) : undefined,
      backgroundUrl: (invitation.coverAssets as { bg?: string })?.bg,
      videoUrl: (invitation.coverAssets as { videoUrl?: string })?.videoUrl,
    },
    quotes: {
      text: 'My heart is stronger now that you\'re in it.',
      author: 'The Secret World of Arrietty',
    },
    couple: {
      bride: {
        name: invitation.brideName,
        fullName: invitation.couple?.brideFullName ?? invitation.brideName,
        fatherName: invitation.couple?.brideFatherName ?? undefined,
        motherName: invitation.couple?.brideMotherName ?? undefined,
        igHandle: invitation.couple?.brideIG ?? undefined,
        order: invitation.couple?.brideOrder ?? 1,
      },
      groom: {
        name: invitation.groomName,
        fullName: invitation.couple?.groomFullName ?? invitation.groomName,
        fatherName: invitation.couple?.groomFatherName ?? undefined,
        motherName: invitation.couple?.groomMotherName ?? undefined,
        igHandle: invitation.couple?.groomIG ?? undefined,
        order: invitation.couple?.groomOrder ?? 2,
      },
    },
    event: {
      sessions: (invitation.events as Array<{
        id: string; label: string; date: string; startTime: string; endTime: string;
        venue: { name: string; address: string; mapsUrl?: string };
      }>) ?? [],
      liveStreamUrl: undefined,
    },
    dresscode: invitation.dresscode as { swatches: Array<{ name: string; hex: string }>; note?: string } ?? { swatches: [] },
    verse: (invitation.verse as never) ?? getTemplateConfig(invitation.template?.slug ?? 'arcana')!.verse,
    guest: {
      greeting: invitation.guestGreeting,
      name: 'Tamu Undangan',
      openInvitationLabel: invitation.openInvitationLabel,
      isPersonalized: false,
    },
    countdown: {
      targetDate: invitation.weddingDate?.toISOString() ?? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      labels: { days: 'Hari', hours: 'Jam', minutes: 'Menit', seconds: 'Detik' },
      saveToDateLabel: 'Simpan Tanggal',
    },
    rsvp: {
      fields: invitation.tier.rsvpFields.map((key) => ({
        key,
        type: key === 'message' ? 'textarea' : key === 'count' ? 'number' : 'text',
        label: key === 'name' ? 'Nama' : key === 'message' ? 'Ucapan' : key === 'attendance' ? 'Kehadiran' : key === 'count' ? 'Jumlah Hadir' : key,
        required: true,
      })),
      submitLabel: 'Berikan Ucapan',
      attendanceOptions: [
        { value: 'ATTENDING', label: 'Hadir' },
        { value: 'NOT_ATTENDING', label: 'Tidak Hadir' },
        { value: 'MAYBE', label: 'Masih Ragu' },
      ],
      wishesEnabled: true,
      wishesDisplayLimit: 50,
    },
    loveStory: (invitation.customContent as { loveStory?: { chapters: Array<{ id: string; title: string; date?: string; body: string; image?: string }> } })?.loveStory ?? {
      chapters: [
        { id: '1', title: 'Awal Bertemu', body: 'Kisah kami bermula...', date: '2018' },
        { id: '2', title: 'Tunangan', body: 'Setelah sekian lama...', date: '2024' },
        { id: '3', title: 'Pernikahan', body: 'Dan kini kami siap...', date: '2026' },
      ],
    },
    gallery: {
      images: invitation.galleryImages.map((url) => ({ url })),
      lightbox: true,
    },
    gift: {
      items: invitation.gifts.map((g) => {
        if (g.type === 'BANK_TRANSFER') {
          return {
            id: g.id, type: 'bank-transfer' as const,
            bankName: g.bankName ?? '', accountNumber: g.accountNumber ?? '',
            accountName: g.accountName ?? '', bankLogo: g.bankLogo ?? undefined,
            copyLabel: 'Salin Rekening', copiedLabel: 'Berhasil Disalin',
          };
        }
        if (g.type === 'PHYSICAL') {
          return {
            id: g.id, type: 'physical' as const,
            recipientName: g.recipientName ?? '', phoneNumber: g.phoneNumber ?? undefined,
            address: g.address ?? '', city: g.city ?? undefined, postalCode: g.postalCode ?? undefined,
          };
        }
        if (g.type === 'EWALLET') {
          return {
            id: g.id, type: 'ewallet' as const,
            walletType: (g.eWalletType ?? 'GoPay') as never,
            number: g.eWalletNumber ?? '', qrCode: g.eWalletQR ?? undefined,
          };
        }
        return { id: g.id, type: 'registry' as const, label: g.label, url: '#' };
      }),
      sendGiftLabel: 'Kirim Hadiah',
      copyRekeningLabel: 'Salin Rekening',
    },
    closing: {
      message: 'Merupakan kebahagiaan dan kehormatan bagi kami jika Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
      coupleSignature: `${invitation.brideName} & ${invitation.groomName}`,
      footerNote: 'Kami yang berbahagia',
    },
    music: {
      youtubeUrl: invitation.musicUrl ?? undefined,
      autoplayOnCoverOpen: true,
    },
    events: { onCoverOpen: undefined },
  };

  // Submit RSVP handler
  const onSubmitRSVP = async (submission: RSVPSubmission) => {
    'use server';
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ?? 'Failed to submit RSVP');
    }
  };

  return (
    <InvitationRenderer
      templateSlug={invitation.template?.slug ?? 'arcana'}
      data={data}
      onSubmitRSVP={onSubmitRSVP}
      wishes={wishes.map((w) => ({
        id: w.id,
        guestName: w.guestName,
        message: w.message,
        attendance: w.attendance,
        createdAt: w.createdAt.toISOString(),
      }))}
    />
  );
}
