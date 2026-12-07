import Link from 'next/link';
import { Container, Button } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';
import { site } from '@akarasa/config';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-akar-krem to-akar-putih">
      {/* Decorative botanical */}
      <div className="absolute inset-0 pointer-events-none opacity-30" aria-hidden="true">
        <svg viewBox="0 0 1200 800" className="absolute right-0 top-0 h-[600px] w-[600px] text-daun-sage">
          <path d="M600 100 Q700 300 800 500 Q700 700 600 800" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M650 200 Q750 350 800 500" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
        </svg>
      </div>

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <ScrollReveal direction="up">
            <p className="eyebrow">{site.tagline}</p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <h1 className="heading-1 text-balance">
              Undangan pernikahan digital yang berakar dari rasa.
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={200}>
            <p className="mt-6 text-lg sm:text-xl text-netral-700 leading-relaxed text-pretty max-w-2xl">
              13 desain elegan. 3 tier fleksibel. Personalisasi nama tamu, RSVP real-time, music,
              gallery, wedding gift — semua dalam satu tautan. Mulai dari Rp 295.000.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={300}>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild={false}>
                <Link href="/app/dashboard">Buat Undangan →</Link>
              </Button>
              <Button variant="outline" asChild={false}>
                <Link href="/katalog">Lihat Katalog</Link>
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={400}>
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-netral-500">
              <span className="inline-flex items-center gap-2">
                <span className="text-daun-hijau">✓</span> Tanpa biaya tersembunyi
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-daun-hijau">✓</span> Aktif 3-12 bulan
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-daun-hijau">✓</span> Support Bahasa Indonesia
              </span>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
