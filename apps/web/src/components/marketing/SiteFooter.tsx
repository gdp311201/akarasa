import { Logo } from '@akarasa/ui';
import { navigation, site } from '@akarasa/config';
import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="border-t border-netral-300/40 bg-akar-krem/40">
      <div className="container-akarasa py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="full" size="md" />
            <p className="mt-4 text-sm text-netral-700 leading-relaxed max-w-sm">
              {site.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-akar-tanah hover:text-akar-gelap transition-colors" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2.2c3.2 0 3.6 0 4.8.07 3.3.15 4.8 1.7 4.95 4.95.07 1.2.07 1.5.07 4.78s0 3.6-.07 4.8c-.15 3.25-1.65 4.8-4.95 4.95-1.2.07-1.5.07-4.8.07s-3.6 0-4.8-.07c-3.3-.15-4.8-1.7-4.95-4.95C2.2 15.6 2.2 15.3 2.2 12s0-3.6.07-4.8C2.4 4 3.9 2.4 7.2 2.27 8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.07-2.5.1-3.6 1.2-3.7 3.7-.07 1.2-.07 1.6-.07 4.7s0 3.5.07 4.7c.1 2.5 1.2 3.6 3.7 3.7 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c2.5-.1 3.6-1.2 3.7-3.7.07-1.2.07-1.6.07-4.7s0-3.5-.07-4.7c-.1-2.5-1.2-3.6-3.7-3.7-1.2-.07-1.6-.07-4.7-.07zm0 3.1a5 5 0 110 10 5 5 0 010-10zm0 1.8a3.2 3.2 0 100 6.4 3.2 3.2 0 000-6.4zm5.2-3.4a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" /></svg>
              </a>
              <a href={site.contact.tiktok} target="_blank" rel="noopener noreferrer" className="text-akar-tanah hover:text-akar-gelap transition-colors" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M19.6 6.3a4.6 4.6 0 01-3-1.5V15a5.6 5.6 0 11-5.6-5.6c.3 0 .6 0 .9.1v2.6a3 3 0 102.1 2.9V2h2.5a4.6 4.6 0 003.6 3.6v2.7z" /></svg>
              </a>
              <a href={site.contact.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-akar-tanah hover:text-akar-gelap transition-colors" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 2a10 10 0 00-8.6 15l-1.4 5 5.1-1.3A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.9-.1.1-.3.1-.5 0-.7-.3-1.4-.6-2-1.4-.5-.6-.9-1.3-1-1.5-.1-.2 0-.4.1-.5l.4-.4c.1-.1.1-.3.2-.4 0-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 4 3.4.6.2 1 .4 1.3.5.6.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1z" /></svg>
              </a>
            </div>
          </div>

          {navigation.footer.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-akar-gelap mb-4">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-netral-700 hover:text-akar-tanah transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-netral-300/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-netral-500">
            © {new Date().getFullYear()} {site.name}. {site.tagline}.
          </p>
          <p className="text-xs text-netral-500">
            Dibuat dengan ♥ di Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}
