import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { db } from '@akarasa/db';
import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import Link from 'next/link';
import { Container, Button, Badge } from '@akarasa/ui';
import { formatRupiah, formatDateID } from '@akarasa/config';

export const metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const invitations = await db.invitation.findMany({
    where: { userId: session.user.id },
    include: {
      template: true,
      tier: true,
      _count: { select: { guests: true, rsvps: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <>
      <SiteHeader />
      <main className="bg-akar-krem/30 min-h-screen">
        <Container className="py-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-display text-3xl text-akar-gelap">Undangan Saya</h1>
              <p className="text-netral-700 mt-1">Kelola semua undangan pernikahan Anda di satu tempat.</p>
            </div>
            <Button asChild={false}>
              <Link href="/katalog">+ Buat Undangan Baru</Link>
            </Button>
          </div>

          {invitations.length === 0 ? (
            <div className="rounded-2xl bg-akar-putih p-12 text-center border border-netral-300/40">
              <div className="text-5xl mb-4" aria-hidden>🌿</div>
              <h2 className="font-display text-2xl text-akar-gelap mb-2">Belum ada undangan</h2>
              <p className="text-netral-700 mb-6 max-w-md mx-auto">
                Mulai dari memilih desain di katalog, isi data pernikahan, lalu bagikan ke tamu. Hanya butuh 30 menit.
              </p>
              <Button asChild={false}>
                <Link href="/katalog">Pilih Desain Pertama Anda</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {invitations.map((inv) => (
                <Link
                  key={inv.id}
                  href={`/app/builder/${inv.id}`}
                  className="block rounded-2xl bg-akar-putih p-5 border border-netral-300/40 hover:shadow-md hover:border-akar-pasir transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-display text-xl text-akar-gelap">{inv.brideName} & {inv.groomName}</p>
                      <p className="text-xs text-netral-500 mt-1">{inv.template?.name} · {inv.tier.name}</p>
                    </div>
                    <Badge variant={inv.status === 'PUBLISHED' ? 'best-seller' : 'soft'}>
                      {inv.status === 'PUBLISHED' ? 'Live' : inv.status === 'DRAFT' ? 'Draft' : 'Archived'}
                    </Badge>
                  </div>
                  <div className="text-sm text-netral-700 space-y-1">
                    <p>📅 {inv.weddingDate ? formatDateID(inv.weddingDate, { weekday: undefined }) : 'Tanggal belum diisi'}</p>
                    <p>👥 {inv._count.guests} tamu terdaftar</p>
                    <p>💌 {inv._count.rsvps} RSVP</p>
                  </div>
                  {inv.status === 'PUBLISHED' && (
                    <p className="mt-3 text-xs text-akar-tanah">
                      🔗 akarasa.id/i/{inv.slug}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
