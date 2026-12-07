import Link from 'next/link';
import { Container, Eyebrow, Heading, Button, Badge } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';
import { TIERS, ADDONS, formatRupiah } from '@akarasa/config';
import { cn } from '@akarasa/ui';

export function Packages() {
  return (
    <section id="packages" className="py-20 sm:py-24 bg-akar-krem/30">
      <Container>
        <ScrollReveal direction="fade" className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>harga transparan</Eyebrow>
          <Heading>Pilih paket yang pas untuk pernikahanmu</Heading>
          <p className="mt-4 text-netral-700">
            Bayar sekali, tidak ada langganan. Semua paket sudah termasuk hosting, SSL, dan support.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, idx) => (
            <ScrollReveal key={tier.code} direction="up" delay={idx * 100}>
              <div
                className={cn(
                  'relative h-full rounded-2xl p-6 sm:p-8 border-2 transition-all',
                  tier.code === 'premium'
                    ? 'border-akar-tanah bg-akar-putih shadow-lg lg:scale-105'
                    : 'border-netral-300/40 bg-akar-putih hover:border-akar-pasir',
                )}
              >
                {tier.code === 'premium' && (
                  <Badge variant="best-seller" className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Terpopuler
                  </Badge>
                )}
                <h3 className="font-display text-2xl text-akar-gelap">{tier.name}</h3>
                <p className="mt-1 text-sm text-netral-700 min-h-[40px]">{tier.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl text-akar-tanah">
                    {formatRupiah(tier.activePrice ?? tier.price)}
                  </span>
                  <span className="text-sm text-netral-500">/undangan</span>
                </div>
                <Button
                  asChild={false}
                  variant={tier.code === 'premium' ? 'primary' : 'outline'}
                  fullWidth
                  className="mt-6"
                >
                  <Link href={`/app/checkout?tier=${tier.code}`}>Pilih {tier.name}</Link>
                </Button>
                <ul className="mt-6 space-y-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-daun-hijau shrink-0 mt-0.5">
                        <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-netral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Add-ons */}
        <ScrollReveal direction="fade" className="mt-16">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl text-akar-gelap">Add-on Opsional</h3>
            <p className="mt-2 text-sm text-netral-700">Tambah fitur sesuai kebutuhan, bayar sekali per undangan.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ADDONS.slice(0, 9).map((addon) => (
              <div key={addon.slug} className="flex items-start justify-between gap-3 rounded-xl bg-akar-putih p-4 border border-netral-300/40">
                <div>
                  <p className="font-medium text-akar-tanah text-sm">{addon.name}</p>
                  <p className="text-xs text-netral-500 mt-1">{addon.description}</p>
                </div>
                <span className="text-sm font-medium text-akar-gelap whitespace-nowrap">
                  +{formatRupiah(addon.price)}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-netral-500">
            Lihat semua {ADDONS.length} add-on di <Link href="/harga#addon" className="text-akar-tanah hover:underline">halaman harga</Link>.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
