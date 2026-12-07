import { redirect } from 'next/navigation';
import { db } from '@akarasa/db';

/**
 * /i/by-domain — handles custom domain routing.
 * Middleware rewrites custom-domain requests here with ?domain=<host>.
 * We look up the CustomDomain table and redirect to /i/<slug>.
 */
export default async function ByDomainPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const { domain } = await searchParams;
  if (!domain) {
    return <div>Domain tidak valid</div>;
  }

  const customDomain = await db.customDomain.findUnique({
    where: { domain },
    select: { invitation: { select: { slug: true } } },
  });

  if (!customDomain?.invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-akar-gelap text-akar-putih p-6 text-center">
        <div>
          <h1 className="font-display text-3xl mb-2">Domain belum terdaftar</h1>
          <p className="text-akar-pasir/80">
            Domain <strong>{domain}</strong> belum di-link ke undangan manapun.
            Hubungi pemilik undangan untuk verifikasi.
          </p>
        </div>
      </div>
    );
  }

  redirect(`/i/${customDomain.invitation.slug}`);
}
