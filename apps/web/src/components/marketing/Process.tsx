import { Container, Eyebrow, Heading } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';

const STEPS = [
  {
    n: '01',
    title: 'Pilih Desain',
    body: 'Telusuri 13 desain kami. Filter berdasarkan religion, mood, atau series. Setiap desain punya preview live — klik untuk lihat.',
    duration: '5 menit',
  },
  {
    n: '02',
    title: 'Isi Data & Konten',
    body: 'Masukkan nama mempelai, tanggal, venue, love story, gallery foto, rekening gift. Auto-save tiap 5 detik, tidak akan hilang.',
    duration: '30 menit',
  },
  {
    n: '03',
    title: 'Bayar Sekali',
    body: 'Pilih tier (Essential/Premium/Royal) + add-on (custom domain, QR check-in, dll). Bayar via Midtrans — BCA, GoPay, QRIS, semua bisa.',
    duration: '2 menit',
  },
  {
    n: '04',
    title: 'Bagikan Tautan',
    body: 'Undangan aktif dalam 1 menit setelah pembayaran. Bagikan tautan ke tamu via WhatsApp/Email. Lihat RSVP real-time di dashboard.',
    duration: 'instan',
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 sm:py-24 bg-akar-krem/30">
      <Container>
        <ScrollReveal direction="fade" className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>cara pesan</Eyebrow>
          <Heading>4 langkah, selesai dalam 40 menit</Heading>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, idx) => (
            <ScrollReveal key={step.n} direction="up" delay={idx * 100}>
              <div className="relative h-full rounded-2xl bg-akar-putih p-6 shadow-sm border border-netral-300/40">
                <span className="font-display text-5xl text-akar-pasir/60">{step.n}</span>
                <h3 className="mt-4 font-display text-xl text-akar-gelap">{step.title}</h3>
                <p className="mt-2 text-sm text-netral-700 leading-relaxed">{step.body}</p>
                <p className="mt-4 text-xs uppercase tracking-wider text-akar-kayu">
                  ⏱ {step.duration}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
