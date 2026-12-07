'use client';

import { useState } from 'react';
import { Container, Eyebrow, Heading } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';
import { cn } from '@akarasa/ui';

const FAQS = [
  {
    q: 'Berapa lama proses pembuatan undangan?',
    a: 'Rata-rata 30-40 menit untuk isi data (nama, tanggal, venue, love story, gallery, gift). Setelah pembayaran konfirmasi (biasanya instan via GoPay/QRIS, 1 jam via VA), undangan langsung aktif. Kamu bisa edit kapan saja selama masa aktif.',
  },
  {
    q: 'Apakah aku bisa ganti desain setelah bayar?',
    a: 'Bisa, selama masih dalam tier yang sama. Misal dari Arcana ke Harmony (keduanya Elegant Series) — gratis. Kalau pindah dari Elegant ke Royal Series, perlu bayar selisih harga tier.',
  },
  {
    q: 'Bagaimana cara bagikan undangan ke tamu?',
    a: 'Setiap undangan punya 1 tautan unik (akarasa.id/slug-kamu). Bagikan via WhatsApp, email, atau unduh QR code untuk cetak. Tamu tinggal klik, tidak perlu install app. Personalisasi nama tamu otomatis via parameter ?to=.',
  },
  {
    q: 'Apa beda Essential, Premium, dan Royal?',
    a: 'Essential (Rp 295rb): 1 desain pilihan, 250 tamu, 2 sesi acara. Premium (Rp 375rb): akses 8 desain Elegant Series, 500 tamu, custom palette. Royal (Rp 700rb): 5 desain sinematik, 1000 tamu, 3 sesi acara (incl. Tea Pai), QR check-in, custom domain, video background.',
  },
  {
    q: 'Apakah support akad nikah Islam (bukan holy matrimony)?',
    a: 'Ya, full support. 3 dari 13 desain kami khusus Islam (Arcana, Roseline, Sienna) dengan ayat QS. Ar-Rum: 21 sebagai pembuka. Untuk Royal tier, kita bisa tambah section khusus akad (khotbah, ijab kabul, mahar display). Bahasa Indonesia sebagai default, bukan terjemahan dari English.',
  },
  {
    q: 'Bagaimana kalau tamu tidak punya internet saat acara?',
    a: 'Undangan tetap bisa diakses offline setelah pertama kali load (cache browser). Untuk check-in panitia, QR code bisa di-scan offline lalu sync saat online. Kami juga sediakan physical invitation print partner sebagai add-on.',
  },
  {
    q: 'Apakah data tamu aman?',
    a: 'Ya. Data disimpan di PostgreSQL (Neon) dengan encryption at rest. Tidak pernah dijual ke pihak ketiga. Setelah undangan expired (3-12 bulan sesuai tier), data tamu + RSVP otomatis dihapus permanen kecuali kamu export dulu.',
  },
  {
    q: 'Bisa custom domain (kamu.com) sebagai ganti akarasa.id/slug?',
    a: 'Bisa, tersedia di Premium dan Royal tier (atau beli add-on Custom Domain Rp 150rb). Setup CNAME di registrar kamu, Vercel auto-provision SSL. Tautan utama jadi kamu.com, akarasa.id/slug tetap redirect.',
  },
  {
    q: 'Bagaimana kalau mau ganti lagu/music?',
    a: 'Music pakai YouTube IFrame API — kamu tinggal paste URL YouTube lagu favorit di builder, langsung aktif. Tidak perlu upload MP3, hemat storage. Untuk Royal tier, bisa pakai MP3 custom upload ke R2.',
  },
  {
    q: 'Refund policy?',
    a: '100% refund kalau undangan belum publish dan belum ada tamu yang buka. 50% refund kalau sudah publish tapi belum 7 hari. Setelah 7 hari, tidak ada refund. Untuk kasus force majeure (acara batal), hubungi kami untuk kasus-per-kasus.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24 bg-akar-krem/30">
      <Container size="narrow">
        <ScrollReveal direction="fade" className="text-center mb-12">
          <Eyebrow>faq</Eyebrow>
          <Heading>Pertanyaan yang sering ditanya</Heading>
        </ScrollReveal>

        <div className="divide-y divide-netral-300/40">
          {FAQS.map((faq, idx) => (
            <ScrollReveal key={faq.q} direction="fade" delay={idx * 30}>
              <button
                type="button"
                onClick={() => setOpen(open === idx ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={open === idx}
              >
                <span className="font-display text-lg text-akar-gelap">{faq.q}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className={cn(
                    'h-5 w-5 text-akar-tanah transition-transform duration-300 shrink-0',
                    open === idx && 'rotate-45',
                  )}
                >
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <div
                className={cn(
                  'grid transition-all duration-300',
                  open === idx ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <p className="text-netral-700 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
