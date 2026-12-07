import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { Container, Eyebrow, Heading } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';

export const metadata = { title: 'Tentang akarasa' };

export default function TentangPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-akar-putih">
        <Container size="narrow" className="py-16">
          <ScrollReveal direction="fade">
            <Eyebrow>tentang kami</Eyebrow>
            <Heading className="text-balance">akarasa — akar yang menumbuhkan rasa</Heading>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={100}>
            <div className="mt-8 prose prose-lg max-w-none text-netral-700 leading-relaxed space-y-5">
              <p>
                Pernikahan adalah akar dari sebuah keluarga. Undangan adalah rasa pertama yang kita
                bagikan kepada orang terkasih. Dari sinilah nama <strong>akarasa</strong> lahir —
                gabungan dua kata sederhana yang bermakna dalam.
              </p>
              <p>
                Kami percaya undangan pernikahan tidak harus mahal untuk terasa istimewa. Tapi juga
                tidak harus generik untuk terjangkau. Setiap detail — dari pilihan ayat pembuka,
                palette warna, hingga label tombol "Buka Undangan" — adalah ruang untuk pasangan
                menuliskan rasa mereka sendiri.
              </p>
              <p>
                akarasa dibangun di Indonesia, untuk pasangan Indonesia. Itu sebabnya kami
                mendukung akad nikah Islam penuh (3 dari 13 desain kami khusus Islam dengan
                QS. Ar-Rum: 21 sebagai pembuka), holy matrimony Kristen, dan tea pai Tionghoa.
                Bahasa Indonesia sebagai default, bukan terjemahan dari English.
              </p>
              <p>
                Kami menggunakan teknologi modern — Next.js, Prisma, Midtrans, Cloudflare R2 —
                tapi dengan pendekatan yang sama dengan industri wedding traditional: setiap
                undangan dibuat dengan hati, bukan template yang dipaksa rapi.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200} className="mt-12 grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-akar-krem/40 p-6">
              <p className="font-display text-3xl text-akar-tanah">13</p>
              <p className="text-sm text-netral-700 mt-1">desain tersedia, dari Elegant ke Royal series</p>
            </div>
            <div className="rounded-2xl bg-akar-krem/40 p-6">
              <p className="font-display text-3xl text-akar-tanah">3</p>
              <p className="text-sm text-netral-700 mt-1">tier fleksibel: Essential, Premium, Royal</p>
            </div>
            <div className="rounded-2xl bg-akar-krem/40 p-6">
              <p className="font-display text-3xl text-akar-tanah">100%</p>
              <p className="text-sm text-netral-700 mt-1">dibuat di Indonesia, untuk pasar Indonesia</p>
            </div>
          </ScrollReveal>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
