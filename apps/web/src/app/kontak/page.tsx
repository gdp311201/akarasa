import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { Container, Eyebrow, Heading } from '@akarasa/ui';
import { site } from '@akarasa/config';

export const metadata = { title: 'Kontak' };

export default function KontakPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-akar-putih">
        <Container size="narrow" className="py-16">
          <Eyebrow>hubungi kami</Eyebrow>
          <Heading>Ada pertanyaan? Kami siap bantu.</Heading>
          <p className="mt-4 text-netral-700">
            Tim support kami online 7 hari seminggu, 9-21 WIB. Untuk pertanyaan teknis atau
            konsultasi desain, hubungi via WhatsApp untuk respons tercepat.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <a
              href={site.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-daun-hijau/10 p-6 hover:bg-daun-hijau/20 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-daun-hijau mb-3">
                <path d="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2z" />
              </svg>
              <p className="font-display text-xl text-akar-gelap">WhatsApp</p>
              <p className="text-sm text-netral-700 mt-1">{site.contact.whatsapp}</p>
              <p className="text-xs text-netral-500 mt-2">Respons dalam 5-10 menit (jam kerja)</p>
            </a>

            <a href={`mailto:${site.contact.email}`} className="rounded-2xl bg-akar-tanah/10 p-6 hover:bg-akar-tanah/20 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-akar-tanah mb-3">
                <path d="M3 5h18v14H3zM3 9l9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <p className="font-display text-xl text-akar-gelap">Email</p>
              <p className="text-sm text-netral-700 mt-1">{site.contact.email}</p>
              <p className="text-xs text-netral-500 mt-2">Respons dalam 24 jam</p>
            </a>
          </div>

          <div className="mt-10 rounded-2xl bg-akar-krem/40 p-6">
            <h3 className="font-display text-xl text-akar-gelap mb-3">Kirim pesan langsung</h3>
            <form className="grid gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input placeholder="Nama" className="h-11 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2" />
                <input type="email" placeholder="Email" className="h-11 w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2" />
              </div>
              <textarea placeholder="Pesan Anda..." rows={4} className="w-full rounded-lg border border-netral-300 bg-akar-putih px-3.5 py-2" />
              <button type="submit" className="h-11 rounded-full bg-akar-tanah text-akar-putih font-medium hover:bg-akar-gelap transition-colors">
                Kirim Pesan
              </button>
            </form>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
