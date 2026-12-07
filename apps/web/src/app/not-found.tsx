import 'next/error';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-akar-krem to-akar-putih p-6 text-center">
      <div>
        <p className="font-display text-7xl text-akar-pasir">404</p>
        <h1 className="font-display text-2xl text-akar-gelap mt-4">Halaman tidak ditemukan</h1>
        <p className="text-netral-700 mt-2 mb-6">
          Mungkin tautan sudah berakhir atau salah ketik. Coba kembali ke beranda.
        </p>
        <a
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full bg-akar-tanah px-6 text-akar-putih font-medium hover:bg-akar-gelap transition-colors"
        >
          Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}
