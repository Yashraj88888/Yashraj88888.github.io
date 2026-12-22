import { readdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const output = new URL('../dist/', import.meta.url)
const siteUrl = new URL(process.env.SITE_URL || 'https://yashraj88888.github.io/')
if (siteUrl.protocol !== 'https:' || siteUrl.username || siteUrl.password || siteUrl.search || siteUrl.hash) {
  throw new Error('SITE_URL must be a public HTTPS base URL without credentials, a query, or a fragment.')
}
if (!siteUrl.pathname.endsWith('/')) siteUrl.pathname += '/'

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

const assetFiles = await readdir(new URL('assets/', output))
const criticalFonts = assetFiles.filter((name) => /^kalam-latin-(400|700)-.*\.woff2$/.test(name)).sort()

const vite = await createServer({
  appType: 'custom',
  configFile: false,
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
})

try {
  const { renderPortfolio, renderProjectArchive } = await vite.ssrLoadModule('/src/entry-server.tsx')
  const { pageMetadata, structuredData } = await vite.ssrLoadModule('/src/data/seo.ts')
  const { firstNameOutline, lastNameOutline } = await vite.ssrLoadModule('/src/data/signature.ts')
  const { securityHeaders } = await vite.ssrLoadModule('/scripts/hosting-headers.ts')
  const pages = [
    ['home', renderPortfolio],
    ['archive', renderProjectArchive],
  ]
  const mount = '<div id="root"></div>'
  const loaderMarkup = `
    <div id="page-loader" aria-hidden="true">
      <style>
        #page-loader{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:#fff;pointer-events:none;opacity:0;animation:ldrShow .16s .09s ease forwards;transition:opacity .26s ease}
        #page-loader.is-done{opacity:0!important;animation:none}
        #page-loader svg{width:min(250px,62vw);height:auto;overflow:visible}
        #page-loader .ldr-first{animation:ldrWriteFirst 2.3s ease-in-out infinite}
        #page-loader .ldr-last{animation:ldrWriteLast 2.3s ease-in-out infinite}
        @keyframes ldrShow{to{opacity:1}}
        @keyframes ldrWriteFirst{
          0%{clip-path:inset(0 100% 0 0);opacity:.18}
          34%{clip-path:inset(0 0 0 0);opacity:1}
          62%{clip-path:inset(0 0 0 0);opacity:1}
          86%{clip-path:inset(0 0 0 0);opacity:0}
          100%{clip-path:inset(0 100% 0 0);opacity:0}
        }
        @keyframes ldrWriteLast{
          0%,18%{clip-path:inset(0 100% 0 0);opacity:0}
          54%{clip-path:inset(0 0 0 0);opacity:1}
          68%{clip-path:inset(0 0 0 0);opacity:1}
          92%{clip-path:inset(0 0 0 0);opacity:0}
          100%{clip-path:inset(0 100% 0 0);opacity:0}
        }
        @media (prefers-reduced-motion:reduce){#page-loader{display:none}}
      </style>
      <svg viewBox="-7 -6 1214 360" aria-hidden="true">
        <g class="ldr-first">
          <path d="${firstNameOutline}" transform="translate(-1.5,1.5)" fill="none" stroke="#435d80" stroke-width="2.2" opacity=".45" />
          <path d="${firstNameOutline}" fill="#314869" stroke="#263852" stroke-width="1.4" />
        </g>
        <g class="ldr-last">
          <path d="${lastNameOutline}" transform="translate(-1.8,1.5)" fill="none" stroke="#854f52" stroke-width="2.2" opacity=".45" />
          <path d="${lastNameOutline}" fill="#653e43" stroke="#59353c" stroke-width="1.4" />
        </g>
      </svg>
    </div>
    <script>
      (function(){
        var el=document.getElementById('page-loader');
        if(!el)return;
        var closed=false;
        function hide(){
          if(closed)return;
          closed=true;
          el.classList.add('is-done');
          setTimeout(function(){el.remove()},280);
        }
        var img=document.querySelector('.portrait-image');
        var imgDone=!img||img.complete?Promise.resolve():new Promise(function(r){img.addEventListener('load',r,{once:true});img.addEventListener('error',r,{once:true});});
        var fontsDone=document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve();
        Promise.all([imgDone,fontsDone]).then(hide);
        window.addEventListener('load',hide,{once:true});
        setTimeout(hide,2200);
      })();
    </script>`

  for (const [page, render] of pages) {
    const metadata = pageMetadata[page]
    const file = new URL(metadata.path + 'index.html', output)
    const template = await readFile(file, 'utf8')
    if (!template.includes(mount)) throw new Error('Missing React root in ' + file.pathname)

    const prefix = page === 'archive' ? '../' : './'
    const canonical = new URL(metadata.path, siteUrl).href
    const image = new URL(metadata.image, siteUrl).href
    const preloads = [
      ...criticalFonts.map((name) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="${prefix}assets/${name}">`),
      ...(page === 'home' ? [
        `<link rel="preload" as="image" fetchpriority="high" imagesrcset="images/portrait-480.webp 480w, images/portrait-640.webp 640w, images/portrait-900.webp 900w" imagesizes="(max-width: 767px) 82vw, (max-width: 1280px) 44vw, 588px">`,
      ] : []),
    ]
    const social = [
      ['og:type', page === 'home' ? 'profile' : 'website'],
      ['og:site_name', 'Yashraj Sakunde · Engineering Sketchbook'],
      ['og:title', metadata.title],
      ['og:description', metadata.description],
      ['og:url', canonical],
      ['og:image', image],
      ['og:image:alt', metadata.imageAlt],
    ].map(([key, value]) => `<meta property="${key}" content="${escape(value)}">`)
    const twitter = [
      ['twitter:card', 'summary'],
      ['twitter:title', metadata.title],
      ['twitter:description', metadata.description],
      ['twitter:image', image],
      ['twitter:image:alt', metadata.imageAlt],
    ].map(([key, value]) => `<meta name="${key}" content="${escape(value)}">`)
    const data = JSON.stringify(structuredData(page, siteUrl)).replace(/</g, '\\u003c')
    const metadataMarkup = [
      ...preloads,
      ...social,
      ...twitter,
      `<link rel="canonical" href="${escape(canonical)}">`,
      `<script type="application/ld+json">${data}</script>`,
    ].join('\n    ')
    let document = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(metadata.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, () => `<meta name="description" content="${escape(metadata.description)}">`)
      .replace('</head>', () => '    ' + metadataMarkup + '\n  </head>')
      .replace(mount, () => '<div id="root">' + render() + '</div>' + (page === 'home' ? loaderMarkup : ''))
    await writeFile(file, document)
  }

  const sitemap = new URL('sitemap.xml', siteUrl).href
  const locations = Object.values(pageMetadata).map(({ path }) => '  <url><loc>' + escape(new URL(path, siteUrl).href) + '</loc></url>').join('\n')
  await writeFile(new URL('sitemap.xml', output), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations + '\n</urlset>\n')
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\n\nSitemap: ' + sitemap + '\n')
  const pageLink = (path) => new URL(path, siteUrl).href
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
