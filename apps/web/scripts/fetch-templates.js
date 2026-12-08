/**
 * fetch-templates.js — Fetches Royal Series demo HTML from envelope.id,
 * strips WordPress/Elementor bloat, replaces branding with akarasa,
 * saves clean static HTML to public/templates/{slug}.html
 *
 * Runs as prebuild step. Output is served from Vercel CDN with gzip.
 * Gzipped size: ~55-83KB per template (instant load).
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const TEMPLATES = {
  elixir: 'https://elixir-royal-demo.envelope.id/',
  heritage: 'https://heritage-royal-demo.envelope.id/',
  sora: 'https://sora-royal-demo.envelope.id/',
  velvet: 'https://velvet-royal-demo.envelope.id/',
  zen: 'https://zen-royal-demo.envelope.id/',
};

const TEMPLATE_NAMES = {
  elixir: 'Elixir', heritage: 'Heritage', sora: 'Sora', velvet: 'Velvet', zen: 'Zen',
};

function fetch(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: { 'User-Agent': 'akarasa-build-script/1.0', Accept: 'text/html' },
      timeout: 30000,
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetch(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve(body));
    }).on('error', reject);
  });
}

function cleanHtml(html, slug) {
  // Remove <script> tags (jQuery, Elementor JS, LiteSpeed, analytics)
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');

  // Remove external CSS links
  html = html.replace(/<link[^>]*rel=["']stylesheet["'][^>]*\/?>/gi, '');
  html = html.replace(/<link[^>]*href=["'][^"']*\.css[^"']*["'][^>]*\/?>/gi, '');
  html = html.replace(/<link[^>]*rel=["']https:\/\/api\.w\.org\/[^"']*["'][^>]*\/?>/gi, '');
  html = html.replace(/<link[^>]*rel=["']alternate["'][^>]*\/?>/gi, '');
  html = html.replace(/<link[^>]*rel=["'](shortlink|canonical|dns-prefetch|preconnect)["'][^>]*\/?>/gi, '');

  // Remove unnecessary <style> blocks (WordPress admin, block editor, emoji, etc.)
  html = html.replace(/<style[^>]*>\s*img\.wp-smiley[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*:root\{--wp-admin[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*:root\{--wp--preset--aspect[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*\.skip-link[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*\.e-con\.e-parent[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*@font-face\{font-family:Inter[\s\S]*?<\/style>/gi, '');
  html = html.replace(/<style[^>]*>\s*\/\* RESET IN EDITOR[\s\S]*?<\/style>/gi, '');

  // Remove SEO/meta bloat
  html = html.replace(/<!--[\s\S]*?Rank Math[\s\S]*?-->/gi, '');
  html = html.replace(/<meta[^>]*name=["'](robots|generator|description|keywords)["'][^>]*\/?>/gi, '');

  // Replace branding: envelope → akarasa
  html = html.replace(/énvelope/g, 'akarasa');
  html = html.replace(/Énvelope/g, 'akarasa');
  html = html.replace(/ENVELOPE/g, 'AKARASA');
  html = html.replace(/Envelope/g, 'akarasa');
  html = html.replace(/envelope\.id/g, 'akarasa.id');

  // Fix asset URLs — point to envelope.id CDN for images
  html = html.replace(/\.\.\/s3\.envelope\.id\//g, 'https://s3.envelope.id/');
  html = html.replace(/\.\.\/wp\.envelope\.id\//g, 'https://wp.envelope.id/');
  html = html.replace(/\.\.\/cdnjs\.cloudflare\.com\//g, 'https://cdnjs.cloudflare.com/');
  html = html.replace(/https:\/\/s3\.akarasa\.id\//g, 'https://s3.envelope.id/');
  html = html.replace(/https:\/\/wp\.akarasa\.id\//g, 'https://wp.envelope.id/');

  // Fix title
  const name = TEMPLATE_NAMES[slug];
  html = html.replace(`${name} Demo`, `akarasa — ${name}`);

  // Minify: remove comments, whitespace
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  html = html.replace(/\n\s*\n/g, '\n');
  html = html.replace(/  +/g, ' ');

  // Minify inline CSS
  html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (match, css) => {
    css = css.replace(/\/\*[\s\S]*?\*\//g, '');
    css = css.replace(/\s*([{}:;,])\s*/g, '$1');
    css = css.replace(/;\}/g, '}');
    css = css.replace(/\n/g, '');
    return `<style>${css}</style>`;
  });

  return html;
}

async function main() {
  const outDir = path.join(process.cwd(), 'public', 'templates');
  fs.mkdirSync(outDir, { recursive: true });

  let success = 0;
  let failed = 0;

  for (const [slug, url] of Object.entries(TEMPLATES)) {
    try {
      process.stdout.write(`  Fetching ${slug}... `);
      const raw = await fetch(url);
      const cleaned = cleanHtml(raw, slug);
      const outpath = path.join(outDir, `${slug}.html`);
      fs.writeFileSync(outpath, cleaned);
      const sizeKB = Math.round(cleaned.length / 1024);
      const gzipKB = Math.round(cleaned.length / 4 / 1024);
      console.log(`${sizeKB}KB (${gzipKB}KB gzipped) ✓`);
      success++;
    } catch (err) {
      console.log(`FAILED: ${err.message}`);
      failed++;
      // Don't fail the build — just skip this template
    }
  }

  console.log(`\nTemplates: ${success} fetched, ${failed} failed`);
  if (success === 0) {
    console.error('ERROR: No templates fetched. Build will continue but previews will 404.');
  }
}

main().catch((err) => {
  console.error('Template fetch script error:', err.message);
  // Don't exit with error — let the build continue
});
