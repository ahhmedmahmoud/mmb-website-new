import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const html = readFileSync(join(dist, 'index.html'), 'utf8')

const { SEO, ROUTES, SITE_ORIGIN, SITE_NAME } = await import('../src/seo.js')

function inject(page, lang = 'ar') {
  const m = SEO[page][lang]
  const path = page === '/' ? '/' : page
  const url = `${SITE_ORIGIN}${path}`
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_ORIGIN,
    email: 'info@mmbass.com',
    telephone: '+20-2-23104136',
  })
  return html
    .replace(/<html lang="[^"]*" dir="[^"]*"/, `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`)
    .replace('</head>', `    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="ar" href="${url}" />
    <link rel="alternate" hreflang="en" href="${url}" />
    <meta property="og:title" content="${esc(m.title)}" />
    <meta property="og:description" content="${esc(m.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />
    <script type="application/ld+json">${ld}</script>
  </head>`)
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

for (const route of ROUTES) {
  const out = route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, inject(route))
}

const urls = ROUTES.map((r) => `  <url><loc>${SITE_ORIGIN}${r === '/' ? '/' : r}</loc><changefreq>weekly</changefreq></url>`).join('\n')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`)
console.log(`prerendered ${ROUTES.length} routes`)
