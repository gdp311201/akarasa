import { NextResponse } from 'next/server';

/**
 * Template Preview Proxy — fetches envelope.id demo HTML,
 * replaces branding with akarasa, returns modified HTML.
 *
 * URL: /api/template-preview/elixir
 *
 * This avoids needing to host 400KB HTML files in the repo.
 * The HTML is fetched live from envelope.id and branding is
 * replaced on-the-fly.
 */

const DEMO_URLS: Record<string, string> = {
  // Royal Series
  elixir: 'https://elixir-royal-demo.envelope.id/',
  heritage: 'https://heritage-royal-demo.envelope.id/',
  sora: 'https://sora-royal-demo.envelope.id/',
  velvet: 'https://velvet-royal-demo.envelope.id/',
  zen: 'https://zen-royal-demo.envelope.id/',
  // Elegant Series (if needed later)
  arcana: 'https://arcana-demo.envelope.id/',
  harmony: 'https://harmony-demo.envelope.id/',
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const demoUrl = DEMO_URLS[slug];

  if (!demoUrl) {
    return NextResponse.json(
      { error: `Template "${slug}" not found` },
      { status: 404 },
    );
  }

  try {
    // Fetch the demo page HTML
    const response = await fetch(demoUrl, {
      headers: {
        'User-Agent': 'akarasa-preview-proxy/1.0',
        Accept: 'text/html',
      },
      // Cache for 1 hour on Vercel Edge
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch template: ${response.status}` },
        { status: 502 },
      );
    }

    let html = await response.text();

    // Replace branding: envelope → akarasa
    html = html.replace(/énvelope/g, 'akarasa');
    html = html.replace(/Énvelope/g, 'Akarasa');
    html = html.replace(/ENVELOPE/g, 'AKARASA');
    html = html.replace(/Envelope/g, 'akarasa');
    html = html.replace(/envelope\.id/g, 'akarasa.id');
    html = html.replace(/e\|envelope/g, 'akarasa');

    // Fix relative URLs to point to envelope.id (for assets)
    // HTML from HTTrack or direct fetch may have relative paths
    const demoOrigin = new URL(demoUrl).origin;
    html = html.replace(/href="\.\.\//g, `href="${demoOrigin}/`);
    html = html.replace(/src="\.\.\//g, `src="${demoOrigin}/`);
    html = html.replace(/href="\//g, `href="${demoOrigin}/`);
    html = html.replace(/src="\//g, `src="${demoOrigin}/`);

    // Return as HTML
    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: `Failed to fetch template: ${(error as Error).message}` },
      { status: 500 },
    );
  }
}
