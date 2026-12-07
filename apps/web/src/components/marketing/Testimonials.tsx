import { Container, Eyebrow, Heading } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';

interface Testimonial {
  couple: string;
  date: string;
  venue: string;
  tier: string;
  quote: string;
  rating: number;
}

const TESTIMONIALS: Testimonial[] = [
  {
    couple: 'Chelsea & Evan',
    date: '1 Februari 2025',
    venue: 'Balai Sartika, Bandung',
    tier: 'Premium',
    quote:
      'Pas banget buat kami yang mau undangan elegan tapi budget masuk akal. Personalisasi nama tamu bikin keluarga kami seneng banget — "Wah, undangannya panggil nama aku!".',
    rating: 5,
  },
  {
    couple: 'Katrina & Joel',
    date: '14 Februari 2026',
    venue: 'Plaza Rafaela Garden, Bandung',
    tier: 'Premium',
    quote:
      'Stage parallax-nya keren, terasa kayak film. RSVP real-time bantu banget — kita tau siapa yang hadir tanpa nanya satu-satu. Worth every rupiah.',
    rating: 5,
  },
  {
    couple: 'Tania & Kevin',
    date: '14 Februari 2026',
    venue: 'The Hermitage, Menteng',
    tier: 'Royal',
    quote:
      'Pilih Royal karena mau 3 sesi (Holy Matrimony + Tea Pai + Reception). Rundown terintegrasi, tamu tinggal lihat jadwal. Wedding Frame IG Highlights-nya juga viral di story tamu.',
    rating: 5,
  },
  {
    couple: 'Putri & Budi',
    date: '20 Maret 2026',
    venue: 'Ballroom Hotel Mulia, Jakarta',
    tier: 'Royal',
    quote:
      'QR check-in-nya bikin panitia acara gampang banget. Tamu dateng, scan QR, langsung masuk dashboard real-time. Tamu yang belom dateng kelihatan juga. Game changer.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-24 bg-akar-putih">
      <Container>
        <ScrollReveal direction="fade" className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>kata mereka</Eyebrow>
          <Heading>Tamu undangan kami, keluarga kami</Heading>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, idx) => (
            <ScrollReveal key={t.couple} direction={idx % 2 === 0 ? 'right' : 'left'} delay={idx * 100}>
              <figure className="h-full rounded-2xl bg-akar-krem/40 p-6 sm:p-8">
                <div className="flex items-center gap-1 mb-4 text-bunga-merah" aria-label={`${t.rating} dari 5 bintang`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 18l-6.2 3.2L7 14.2 2 9.4l7-.9z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="font-display text-lg text-akar-gelap leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-akar-tanah">{t.couple}</p>
                    <p className="text-netral-500">{t.date} · {t.venue}</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-akar-tanah/10 px-3 py-1 text-xs font-medium text-akar-tanah">
                    {t.tier}
                  </span>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
