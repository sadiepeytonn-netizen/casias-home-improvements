// Renders every route to static HTML with its own head tags and JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, pages, services, faqs, business, areas, SITE_URL } = ssr;
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const abs = (p) => SITE_URL + (p === '/' ? '/' : p);

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': SITE_URL + '/#business',
  name: business.name,
  url: SITE_URL + '/',
  telephone: '+1-806-448-9670',
  image: SITE_URL + '/favicon.svg',
  founder: { '@type': 'Person', name: business.owner },
  address: { '@type': 'PostalAddress', addressLocality: 'Amarillo', addressRegion: 'TX', postalCode: business.zip, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
  areaServed: areas.map((a) => ({ '@type': 'City', name: `${a.name}, TX` })),
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: business.hoursSpec.days, opens: business.hoursSpec.opens, closes: business.hoursSpec.closes }],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: business.rating.value, reviewCount: business.rating.count },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Home improvement services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}`) } })),
  },
};

function crumbs(p) {
  const parts = [{ name: 'Home', url: abs('/') }];
  if (p.path.startsWith('/services/')) {
    parts.push({ name: 'Services', url: abs('/services') });
    const s = services.find((x) => `/services/${x.slug}` === p.path);
    parts.push({ name: s.name, url: abs(p.path) });
  } else if (p.path !== '/') {
    parts.push({ name: p.title.split('|')[0].trim(), url: abs(p.path) });
  }
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: parts.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.url })) };
}

function jsonld(p) {
  const blocks = [localBusiness];
  if (p.path !== '/') blocks.push(crumbs(p));
  const s = services.find((x) => `/services/${x.slug}` === p.path);
  if (s) {
    blocks.push({ '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.intro, provider: { '@id': SITE_URL + '/#business' }, areaServed: areas.map((a) => `${a.name}, TX`), url: abs(p.path) });
  }
  if (p.path === '/faq') {
    blocks.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  return blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`).join('\n    ');
}

for (const p of pages) {
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace('<meta name="description" content="" />', `<meta name="description" content="${esc(p.description)}" />`)
    .replace('<link rel="canonical" href="" />', `<link rel="canonical" href="${abs(p.path)}" />`)
    .replace('<meta property="og:title" content="" />', `<meta property="og:title" content="${esc(p.title)}" />`)
    .replace('<meta property="og:description" content="" />', `<meta property="og:description" content="${esc(p.description)}" />`)
    .replace('<meta property="og:url" content="" />', `<meta property="og:url" content="${abs(p.path)}" />`)
    .replace('<!--jsonld-->', jsonld(p))
    .replace('<!--app-->', render(p.path));
  const out = p.path === '/' ? path.join(dist, 'index.html') : path.join(dist, p.path.slice(1) + '.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// 404
fs.writeFileSync(path.join(dist, '404.html'), template.replace('<!--jsonld-->', '').replace('<!--app-->', render('/404-not-found')).replace(/<title>.*?<\/title>/, '<title>Page not found | Casias Home Improvements</title>'));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  ['User-agent: *', 'Allow: /', '', ...['GPTBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'PerplexityBot', 'Google-Extended', 'CCBot', 'OAI-SearchBot', 'ChatGPT-User', 'Applebot-Extended'].flatMap((b) => [`User-agent: ${b}`, 'Allow: /', '']), `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n')
);
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  `# ${business.name}\n\n> Home improvement and remodeling in Amarillo, Texas, run by ${business.owner}. Specializes in bathroom remodels, tile, backsplash and flooring. Free estimates. Call or text ${business.phone}. Hours: ${business.hours}.\n\n## Services\n${services.map((s) => `- [${s.name}](${abs('/services/' + s.slug)}): ${s.short}`).join('\n')}\n\n## Pages\n- [About](${abs('/about')})\n- [Service areas](${abs('/service-areas')}): ${areas.map((a) => a.name).join(', ')}, TX\n- [FAQ](${abs('/faq')})\n- [Contact](${abs('/contact')})\n`
);
console.log(`Prerendered ${pages.length} pages.`);
