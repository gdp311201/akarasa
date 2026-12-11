import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';
import { FloatingWhatsApp } from '@/components/marketing/FloatingWhatsApp';
import { Container, Eyebrow, Heading, Badge } from '@akarasa/ui';
import { ALL_TEMPLATES } from '@akarasa/invitations';
import Link from 'next/link';

export const metadata = { title: 'Katalog Desain — akarasa' };

export default function KatalogPage() {
  const elegant = ALL_TEMPLATES.filter((t) => t.series === 'elegant');
  const royal = ALL_TEMPLATES.filter((t) => t.series === 'royal');

  return (
    <>
      <SiteHeader />
      <main className="bg-akar-putih">
        <Container className="py-12">
          <Eyebrow>13 desain tersedia</Eyebrow>
          <Heading>Pilih desain yang mewakili kalian berdua</Heading>
          <p className="mt-4 text-netral-700 max-w-2xl">
            Setiap desain punya mood, palette, dan cerita sendiri. Klik untuk preview live — seolah-olah Anda adalah tamu.
          </p>

          <TemplateGroup title="Elegant Series" subtitle="Mulai Rp 295.000 · Essential & Premium tier" templates={elegant} className="mt-12" />
          <TemplateGroup title="Royal Series" subtitle="Rp 700.000 · Royal tier" templates={royal} className="mt-16" />
        </Container>
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}

function TemplateGroup({ title, subtitle, templates, className }: {
  title: string; subtitle: string; templates: typeof ALL_TEMPLATES; className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <h2 className="font-display text-2xl text-akar-gelap">{title}</h2>
        <p className="text-sm text-netral-500">{subtitle}</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((tpl) => {
          // Royal templates: direct link to static HTML (no iframe, full page)
          // Elegant templates: React demo route
          const previewHref = tpl.series === 'royal'
            ? `/templates/${tpl.slug}.html`
            : `/i/demo/${tpl.slug}?to=Tamu+Undangan`;

          return (
            <a
              key={tpl.slug}
              href={previewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl overflow-hidden border border-netral-300/40 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="relative aspect-[3/4] flex flex-col items-center justify-center p-6 text-center"
                style={{ background: `linear-gradient(135deg, ${tpl.palette.main}20, ${tpl.palette.accent}20)` }}>
                <p className="font-display text-3xl text-akar-gelap">{tpl.name}</p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                  {tpl.mood.map((m) => (
                    <span key={m} className="text-[10px] uppercase tracking-wider text-netral-500">{m}</span>
                  ))}
                </div>
                <div className="mt-4 h-12 w-12 rounded-full" style={{ backgroundColor: tpl.palette.main }} />
                <div className="mt-2 flex gap-1">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.accent }} />
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.background }} />
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.text }} />
                </div>
                {tpl.badge && tpl.badge !== 'none' && (
                  <Badge variant={tpl.badge === 'best-seller' ? 'best-seller' : 'new'} className="absolute top-3 right-3">
                    {tpl.badge === 'best-seller' ? 'Best Seller' : 'New'}
                  </Badge>
                )}
              </div>
              <div className="p-4 flex items-center justify-between">
                <p className="text-xs uppercase tracking-wider text-akar-kayu">
                  {tpl.religion === 'islam' ? 'Islam' : tpl.religion === 'christian' ? 'Kristen' : tpl.religion === 'chinese' ? 'Kristen + Tea Pai' : 'Sekuler'}
                </p>
                <p className="text-xs font-medium text-akar-tanah group-hover:underline">Preview →</p>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
