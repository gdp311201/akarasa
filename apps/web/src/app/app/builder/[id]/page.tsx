import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { db } from '@akarasa/db';
import { SiteHeader } from '@/components/marketing/SiteHeader';
import { Container, Badge, Button } from '@akarasa/ui';
import Link from 'next/link';
import { ALL_TEMPLATES } from '@akarasa/invitations';

export const metadata = { title: 'Builder' };

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const { id } = await params;
  const invitation = await db.invitation.findUnique({
    where: { id },
    include: { template: true, tier: true, _count: { select: { guests: true, rsvps: true } } },
  });

  if (!invitation || invitation.userId !== session.user.id) {
    redirect('/app/dashboard');
  }

  const tabs = [
    { id: 'konten', label: 'Konten', icon: '✏️' },
    { id: 'desain', label: 'Desain', icon: '🎨' },
    { id: 'tamu', label: 'Tamu', icon: '👥' },
    { id: 'rsvp', label: 'RSVP', icon: '💌' },
    { id: 'hadiah', label: 'Hadiah', icon: '🎁' },
    { id: 'publikasi', label: 'Publikasi', icon: '🚀' },
  ];

  return (
    <>
      <SiteHeader />
      <main className="bg-akar-krem/30 min-h-screen">
        <Container className="py-8">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="font-display text-2xl text-akar-gelap">{invitation.brideName} & {invitation.groomName}</h1>
                <Badge variant={invitation.status === 'PUBLISHED' ? 'best-seller' : 'soft'}>
                  {invitation.status}
                </Badge>
              </div>
              <p className="text-sm text-netral-500">
                {invitation.template?.name} · {invitation.tier.name} · slug: <code className="text-akar-tanah">{invitation.slug}</code>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild={false}>
                <Link href={`/i/${invitation.slug}?to=Preview`} target="_blank">Preview</Link>
              </Button>
              <Button asChild={false}>
                <Link href={`/i/${invitation.slug}`} target="_blank">Lihat Undangan →</Link>
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6 border-b border-netral-300/40 pb-3">
            {tabs.map((tab) => (
              <Link
                key={tab.id}
                href={`/app/builder/${invitation.id}/${tab.id === 'konten' ? '' : tab.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-akar-tanah hover:bg-akar-pasir/30 transition-colors"
              >
                <span aria-hidden>{tab.icon}</span>
                {tab.label}
              </Link>
            ))}
          </div>

          {/* Default: Konten tab placeholder */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-2xl bg-akar-putih p-6 border border-netral-300/40">
              <h2 className="font-display text-xl text-akar-gelap mb-4">Detail Pernikahan</h2>
              <p className="text-sm text-netral-700 mb-6">Isi data pasangan, tanggal, dan venue. Perubahan disimpan otomatis.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-akar-tanah">Nama Mempelai Wanita</label>
                  <input
                    defaultValue={invitation.brideName}
                    className="mt-1.5 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base"
                    placeholder="cth: Putri Maharani"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-akar-tanah">Nama Mempelai Pria</label>
                  <input
                    defaultValue={invitation.groomName}
                    className="mt-1.5 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base"
                    placeholder="cth: Budi Santoso"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-akar-tanah">Tanggal Pernikahan</label>
                  <input
                    type="date"
                    defaultValue={invitation.weddingDate?.toISOString().split('T')[0]}
                    className="mt-1.5 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-akar-tanah">Venue</label>
                  <input
                    className="mt-1.5 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2 text-base"
                    placeholder="cth: Ballroom Hotel Mulia"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2">
                <span className="text-xs text-netral-500">Auto-saved 2s ago</span>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-akar-putih p-5 border border-netral-300/40">
                <h3 className="font-display text-lg text-akar-gelap mb-3">Statistik</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-netral-700">Tamu terdaftar</span><span className="font-medium text-akar-tanah">{invitation._count.guests}</span></div>
                  <div className="flex justify-between"><span className="text-netral-700">RSVP masuk</span><span className="font-medium text-akar-tanah">{invitation._count.rsvps}</span></div>
                  <div className="flex justify-between"><span className="text-netral-700">Berakhir</span><span className="font-medium text-akar-tanah">{invitation.expiresAt ? new Date(invitation.expiresAt).toLocaleDateString('id-ID') : '—'}</span></div>
                </div>
              </div>

              <div className="rounded-2xl bg-akar-putih p-5 border border-netral-300/40">
                <h3 className="font-display text-lg text-akar-gelap mb-3">Ganti Desain</h3>
                <p className="text-xs text-netral-500 mb-3">Pakai desain lain dengan tier yang sama (gratis).</p>
                <div className="grid grid-cols-2 gap-2">
                  {ALL_TEMPLATES.filter((t) => t.series === 'elegant').slice(0, 4).map((t) => (
                    <Link
                      key={t.slug}
                      href={`/app/builder/${invitation.id}?template=${t.slug}`}
                      className="rounded-lg border border-netral-300/40 p-3 text-center text-xs hover:border-akar-pasir"
                    >
                      <div className="h-10 rounded mb-1" style={{ background: t.palette.main }} />
                      {t.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
