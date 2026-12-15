// The sitemap, built from astro.config.mjs `site`. Add a page here when one is added.
// <lastmod> is the date of the last commit that touched what the page is built from, so it only moves
// when the page really changed (the deploy workflow checks out the full history for this).
// Without git history (a zip build), it falls back to the build date.
import { execFileSync } from 'node:child_process';

const shared = ['src/content/site.js', 'src/layouts/Base.astro', 'public/site.css'];
const pages = [
  { path: '/', from: ['src/pages/index.astro', ...shared, 'public/img'] },
  { path: '/credits/', from: ['src/pages/credits.astro', ...shared] },
];

const lastmod = (files) => {
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim();
    if (iso) return iso.slice(0, 10);
  } catch {}
  return new Date().toISOString().slice(0, 10);
};

export function GET({ site }) {
  const urls = pages
    .map((p) => `  <url>\n    <loc>${new URL(p.path, site).href}</loc>\n    <lastmod>${lastmod(p.from)}</lastmod>\n  </url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
