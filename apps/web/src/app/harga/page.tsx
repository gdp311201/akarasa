import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { FloatingWhatsApp } from '@/components/marketing/FloatingWhatsApp';
import { Container, Eyebrow, Heading, Button, Badge } from '@akarasa/ui';
import { TIERS, ADDONS, formatRupiah } from '@akarasa/config';
import Link from 'next/link';
import { cn } from '@akarasa/ui';

export const metadata = { title: 'Harga & Paket' };

export default function HargaPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-akar-putih">
        <Container className="py-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Eyebrow>transparan, bayar sekali</Eyebrow>
            <Heading>Harga jujur, tanpa biaya tersembunyi</Heading>
            <p className="mt-4 text-netral-700">
              Semua paket sudah termasuk hosting, SSL, dan support. Pilih yang paling pas untuk skala pernikahanmu.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <div
                key={tier.code}
                className={cn(
                  'relative rounded-2xl p-6 sm:p-8 border-2',
                  tier.code === 'premium' ? 'border-akar-tanah bg-akar-putih shadow-lg lg:scale-105' : 'border-netral-300/40 bg-akar-putih',
                )}
              >
                {tier.code === 'premium' && (
                  <Badge variant="best-seller" className="absolute -top-3 left-1/2 -translate-x-1/2">Terpopuler</Badge>
                )}
                <h3 className="font-display text-2xl text-akar-gelap">{tier.name}</h3>
                <p className="mt-1 text-sm text-netral-700 min-h-[40px]">{tier.description}</p>
                <div className="mt-6">
                  <span className="font-display text-4xl text-akar-tanah">{formatRupiah(tier.activePrice ?? tier.price)}</span>
                  <span className="text-sm text-netral-500"> /undangan</span>
                </div>
                <Button asChild={false} variant={tier.code === 'premium' ? 'primary' : 'outline'} fullWidth className="mt-6">
                  <Link href={`/app/checkout?tier=${tier.code}`}>Pilih {tier.name}</Link>
                </Button>
                <ul className="mt-6 space-y-3 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-daun-hijau shrink-0 mt-0.5">
                        <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-netral-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Add-ons detail */}
          <div id="addon" className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="font-display text-3xl text-akar-gelap">Add-on Opsional</h2>
              <p className="mt-3 text-netral-700">Tambah fitur sesuai kebutuhan, bayar sekali per undangan.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ADDONS.map((a) => (
                <div key={a.slug} className="flex items-start justify-between gap-3 rounded-xl bg-akar-krem/40 p-4">
                  <div>
                    <p className="font-medium text-akar-tanah text-sm">{a.name}</p>
                    <p className="text-xs text-netral-500 mt-1">{a.description}</p>
                    {a.tierCode && <Badge variant="soft" className="mt-2">Min. {a.tierCode}</Badge>}
                  </div>
                  <span className="text-sm font-medium text-akar-gelap whitespace-nowrap">+{formatRupiah(a.price)}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}
