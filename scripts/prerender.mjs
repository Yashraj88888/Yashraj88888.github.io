import { readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const output = new URL('../dist/', import.meta.url)
const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined
if (siteUrl) {
  if (siteUrl.protocol !== 'https:' || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be a public HTTPS base URL without credentials, a query, or a fragment.')
  }
  if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/'
}

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

const vite = await createServer({
  appType: 'custom',
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
})

try {
  const { renderPortfolio, renderProjectArchive } = await vite.ssrLoadModule('/src/entry-server.tsx')
  const { pageMetadata, structuredData } = await vite.ssrLoadModule('/src/data/seo.ts')
  const { securityHeaders } = await vite.ssrLoadModule('/scripts/hosting-headers.ts')
  const pages = [
    ['home', renderPortfolio],
    ['archive', renderProjectArchive],
  ]
  const mount = '<div id="root"></div>'

  for (const [page, render] of pages) {
    const metadata = pageMetadata[page]
    const file = new URL(metadata.path + 'index.html', output)
    const template = await readFile(file, 'utf8')
    if (!template.includes(mount)) throw new Error('Missing React root in ' + file.pathname)

    const canonical = siteUrl && new URL(metadata.path, siteUrl).href
    const image = siteUrl && new URL(metadata.image, siteUrl).href
    const social = [
      ['og:type', page === 'home' ? 'profile' : 'website'],
      ['og:site_name', 'Yashraj Sakunde · Engineering Sketchbook'],
      ['og:title', metadata.title],
      ['og:description', metadata.description],
      ...(canonical ? [['og:url', canonical], ['og:image', image], ['og:image:alt', metadata.imageAlt]] : []),
    ].map(([key, value]) => `<meta property="${key}" content="${escape(value)}">`)
    const twitter = [
      ['twitter:card', 'summary'],
      ['twitter:title', metadata.title],
      ['twitter:description', metadata.description],
      ...(image ? [['twitter:image', image], ['twitter:image:alt', metadata.imageAlt]] : []),
    ].map(([key, value]) => `<meta name="${key}" content="${escape(value)}">`)
    const data = JSON.stringify(structuredData(page, siteUrl)).replace(/</g, '\\u003c')
    const metadataMarkup = [
      ...social,
      ...twitter,
      ...(canonical ? [`<link rel="canonical" href="${escape(canonical)}">`] : []),
      `<script type="application/ld+json">${data}</script>`,
    ].join('\n    ')
    const document = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(metadata.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, () => `<meta name="description" content="${escape(metadata.description)}">`)
      .replace('</head>', () => '  ' + metadataMarkup + '\n  </head>')
      .replace(mount, () => '<div id="root">' + render() + '</div>')
    await writeFile(file, document)
  }

  const sitemap = siteUrl && new URL('sitemap.xml', siteUrl).href
  if (sitemap) {
    const locations = Object.values(pageMetadata).map(({ path }) => '  <url><loc>' + escape(new URL(path, siteUrl).href) + '</loc></url>').join('\n')
    await writeFile(new URL('sitemap.xml', output), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations + '\n</urlset>\n')
  }
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\n' + (sitemap ? '\nSitemap: ' + sitemap + '\n' : ''))
  const pageLink = (path) => siteUrl ? new URL(path, siteUrl).href : './' + path
  await writeFile(new URL('llms.txt', output), [
    '# Yashraj Sakunde',
    '',
    '> Portfolio covering AI/ML engineering, financial software, research, and product engineering.',
    '',
    '## Portfolio',
    '',
    `- [Profile and experience](${pageLink('')})`,
    `- [Engineering projects and GitHub links](${pageLink('projects/')})`,
    `- [Education and certifications](${pageLink('#education')})`,
    `- [Research Square preprint](https://doi.org/10.21203/rs.3.rs-8472732/v1)`,
    '',
  ].join('\n'))
  const headers = '/*\n' + Object.entries(securityHeaders).map(([name, value]) => '  ' + name + ': ' + value).join('\n') + '\n\n'
  await writeFile(new URL('_headers', output), headers + [
    '/',
    '  Cache-Control: public, max-age=0, must-revalidate',
    '/projects/',
    '  Cache-Control: public, max-age=0, must-revalidate',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/images/*',
    '  Cache-Control: public, max-age=86400',
    '',
  ].join('\n'))
} finally {
  await vite.close()
}
