// Writes one HTML file per page (own title, description, canonical and structured data),
// plus sitemap.xml, robots.txt and 404.html. Runs as part of `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname } from 'node:path';

const { render, SEO, SITE, NOT_FOUND, FAQ, POSTS } = await import('../dist-ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const json = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replaceAll('<', '\\u003c')}</script>`;
const url = (path) => SITE + (path === '/' ? '/' : path);

function structured(path, title, description) {
  const out = [];
  if (path !== '/') {
    const parts = path.split('/').filter(Boolean);
    const trail = [['Home', '/'], ...parts.map((_, i) => { const p = `/${parts.slice(0, i + 1).join('/')}`; return [SEO[p][0].split(' | ')[0], p]; })];
    out.push(json({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(p) })) }));
  }
  if (path === '/faq') out.push(json({ '@type': 'FAQPage', mainEntity: FAQ.flatMap(([, list]) => list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))) }));
  if (POSTS.some((p) => `/blog/${p.slug}` === path)) out.push(json({ '@type': 'BlogPosting', headline: title, description, mainEntityOfPage: url(path), author: { '@id': `${SITE}/#organization` }, publisher: { '@id': `${SITE}/#organization` } }));
  return out.join('\n    ');
}

function page(path, [title, description], extra) {
  let html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
  return html.replace('</head>', () => `  ${extra}\n  </head>`);
}

for (const [path, meta] of Object.entries(SEO)) {
  const [title, description] = meta;
  const head = [
    `<link rel="canonical" href="${url(path)}" />`,
    `<meta property="og:url" content="${url(path)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    structured(path, title, description),
  ].join('\n    ');
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(path, meta, head));
}
writeFileSync('dist/404.html', page('/404', NOT_FOUND, '<meta name="robots" content="noindex" />'));
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(SEO).map((p) => `  <url><loc>${url(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`${Object.keys(SEO).length} pages prerendered, sitemap.xml and robots.txt written`);
