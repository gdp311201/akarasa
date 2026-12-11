'use client';

import Link from 'next/link';
import { Container, Eyebrow, Heading, Badge, Button } from '@akarasa/ui';
import { ScrollReveal } from '@akarasa/engine';
import { ALL_TEMPLATES } from '@akarasa/invitations';

export function DesignCollection() {
  const elegant = ALL_TEMPLATES.filter((t) => t.series === 'elegant');
  const royal = ALL_TEMPLATES.filter((t) => t.series === 'royal');

  return (
    <section id="katalog" className="py-20 sm:py-24 bg-akar-putih">
      <Container>
        <ScrollReveal direction="fade" className="text-center max-w-2xl mx-auto mb-14">
          <Eyebrow>katalog desain</Eyebrow>
          <Heading>13 desain. 1 engine. Tanpa kompromi.</Heading>
          <p className="mt-4 text-netral-700">
            Setiap desain punya mood dan cerita sendiri. Tapi semua dibangun di atas engine yang
            sama — stage parallax cinematic, music YouTube, RSVP real-time.
          </p>
        </ScrollReveal>

        <TemplateGroup title="Elegant Series" subtitle="Paket Essential & Premium · mulai Rp 295.000" templates={elegant} />
        <TemplateGroup title="Royal Series" subtitle="Paket Royal · Rp 700.000" templates={royal} className="mt-16" />

        <ScrollReveal direction="up" className="mt-14 text-center">
          <Button asChild={false} variant="outline">
            <Link href="/katalog">Lihat semua 13 desain →</Link>
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
}

function TemplateGroup({
  title,
  subtitle,
  templates,
  className,
}: {
  title: string;
  subtitle: string;
  templates: typeof ALL_TEMPLATES;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <h3 className="font-display text-2xl text-akar-gelap">{title}</h3>
        <p className="text-sm text-netral-500">{subtitle}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((tpl, idx) => {
          // Royal templates: direct link to static HTML (no iframe, full page)
          // Elegant templates: React demo route
          const previewHref = tpl.series === 'royal'
            ? `/templates/${tpl.slug}.html`
            : `/i/demo/${tpl.slug}?to=Tamu+Undangan`;

          return (
            <ScrollReveal key={tpl.slug} direction="up" delay={idx * 80}>
              <a
                href={previewHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl overflow-hidden border border-netral-300/40 bg-akar-putih hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="relative aspect-[3/4] overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${tpl.palette.main}20, ${tpl.palette.accent}20)` }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <p className="font-display text-3xl text-akar-gelap">{tpl.name}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                      {tpl.mood.map((m) => (
                        <span key={m} className="text-[10px] uppercase tracking-wider text-netral-500">
                          {m}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 h-12 w-12 rounded-full" style={{ backgroundColor: tpl.palette.main }} />
                    <div className="mt-2 flex gap-1">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.accent }} />
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.background }} />
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: tpl.palette.text }} />
                    </div>
                  </div>

                  {tpl.badge && tpl.badge !== 'none' && (
                    <Badge
                      variant={tpl.badge === 'best-seller' ? 'best-seller' : 'new'}
                      className="absolute top-3 right-3"
                    >
                      {tpl.badge === 'best-seller' ? 'Best Seller' : 'New'}
                    </Badge>
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-wider text-akar-kayu">
                      {tpl.religion === 'islam' ? 'Islam' : tpl.religion === 'christian' ? 'Kristen' : tpl.religion === 'chinese' ? 'Kristen + Tea Pai' : 'Sekuler'}
                    </p>
                    <p className="text-xs font-medium text-akar-tanah group-hover:underline">Preview →</p>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
