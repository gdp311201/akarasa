import { Logo } from '@akarasa/ui';
import { navigation } from '@akarasa/config';
import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-netral-300/40 bg-akar-putih/80 backdrop-blur-md">
      <div className="container-akarasa flex h-16 items-center justify-between">
        <Logo variant="wordmark" size="md" />

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navigation.main.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-akar-tanah hover:text-akar-gelap transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden sm:inline-block text-sm font-medium text-akar-tanah hover:text-akar-gelap transition-colors"
          >
            Masuk
          </Link>
          <Link
            href="/app/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-full bg-akar-tanah px-5 text-sm font-medium text-akar-putih hover:bg-akar-gelap transition-colors"
          >
            Buat Undangan
          </Link>
        </div>
      </div>
    </header>
  );
}
