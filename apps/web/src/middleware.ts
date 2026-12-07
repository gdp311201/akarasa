import { NextResponse, type NextRequest } from 'next/server';

/**
 * Middleware:
 * - Protect /app/* routes (require session) — handled in route handlers via auth()
 * - Custom domain routing: detect requests to non-akarasa.id hosts and rewrite
 *   to /i/[slug]?domain=<host>
 * - Locale: id-ID default
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get('host') ?? '';
  const apexDomains = ['akarasa.id', 'www.akarasa.id', 'staging.akarasa.id', 'localhost:3000', 'vercel.app'];

  // Custom domain routing
  // (Real impl: lookup CustomDomain table by host → rewrite to invitation slug)
  if (!apexDomains.some((d) => host.endsWith(d))) {
    const url = request.nextUrl.clone();
    url.pathname = '/i/by-domain';
    url.searchParams.set('domain', host);
    return NextResponse.rewrite(url);
  }

  // Add invite link preview header
  const response = NextResponse.next();
  if (pathname.startsWith('/i/')) {
    response.headers.set('X-Content-Type-Options', 'nosniff');
  }

  return response;
}

export const config = {
  matcher: ['/((?!api/|_next/|_static/|_vercel|favicon.ico|robots.txt|sitemap.xml).*)'],
};
