import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ALL_TEMPLATES } from '@akarasa/invitations';

/**
 * Preview route — renders the actual envelope.id HTML template in an iframe.
 * The HTML files are static, hosted at /templates/{slug}.html in the public directory.
 *
 * URL: /preview/elixir
 */

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_TEMPLATES.filter((t) => t.series === 'royal').map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = ALL_TEMPLATES.find((t) => t.slug === slug);
  if (!config) return { title: 'Template tidak ditemukan' };
  return {
    title: `Preview ${config.name} — akarasa`,
    description: `Preview desain undangan ${config.name}. ${config.mood.join(' · ')}.`,
  };
}

export default async function PreviewPage({ params }: PageProps) {
  const { slug } = await params;
  const config = ALL_TEMPLATES.find((t) => t.slug === slug);
  if (!config || config.series !== 'royal') notFound();

  return (
    <div className="fixed inset-0 flex flex-col bg-akar-gelap">
      {/* Top bar — akarasa branding + back button */}
      <div className="flex items-center justify-between px-4 py-2 bg-akar-gelap text-akar-putih border-b border-akar-kayu/30 z-10">
        <div className="flex items-center gap-3">
          <Link href="/katalog" className="text-sm hover:text-akar-pasir transition-colors">
            ← Katalog
          </Link>
          <span className="text-netral-600">|</span>
          <span className="font-display text-sm">akarasa</span>
          <span className="text-netral-600">—</span>
          <span className="text-sm text-akar-pasir">{config.name}</span>
          <span className="text-[10px] uppercase tracking-wider text-netral-500">
            {config.mood.join(' · ')}
          </span>
        </div>
        <Link
          href="/harga"
          className="text-xs bg-akar-tanah hover:bg-akar-kayu px-3 py-1 rounded-full transition-colors"
        >
          Pakai desain ini →
        </Link>
      </div>

      {/* Iframe — renders the actual template HTML */}
      <iframe
        src={`/templates/${slug}.html`}
        className="flex-1 w-full border-0"
        title={`Preview ${config.name}`}
        allow="autoplay; fullscreen"
      />
    </div>
  );
}
