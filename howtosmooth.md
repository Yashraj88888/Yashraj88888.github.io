# Keeping the portfolio fast

Run `npm ci && npm run build` and deploy `dist/` as a static site. Both pages are pre-rendered to HTML. Run `npm run preview` to check the production output locally.

## What is optimized

- The homepage loads interaction code for the folio index, pencil and postcard up front. Project cards are already in the HTML. Their interaction code loads near the project section and honors early clicks.
- The pencil uses native scrolling, a passive listener, and one update per animation frame. Layout measurements are batched and kept separate from ordinary scrolling.
- The hero portrait uses three WebP widths. Smaller project, timeline, and credential images are lazy-loaded. The paper grain, pencil cursors, and fonts are local.
- Mali is served in two Latin weights for reading and headings. Caveat is local for handwritten annotations.
- The launch name is drawn with static vector outlines. The postcard loads your transparent signature as a small WebP.

Measured before-and-after results and tested browsers are in the [production audit](production-audit.md).

## Deployment settings

1. When you have a public HTTPS address, set `SITE_URL` to the complete portfolio base URL in the hosting build environment. A build with this variable generates canonical URLs, absolute social image URLs, and `sitemap.xml`. The build accepts a subdirectory if the site is hosted under one. For a subdirectory deployment, configure crawler rules at the domain’s root where applicable.
2. Serve both HTML routes, `/` and `/projects/`, directly from `dist/`. Use the host’s 404 behavior for unknown paths and permanent redirects from explicit `index.html` aliases to the directory URLs. The local preview already handles these checks.
3. Hosts that support `_headers` can read the generated file directly. Apply the same rules in the hosting dashboard or server configuration on other hosts. Keep hashed `assets/` immutable, revalidate both HTML pages, and give unversioned images and the résumé shorter cache lifetimes. Enable Brotli or gzip for text assets. [Cache-Control reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) · [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
4. Verify the final host in Google Search Console and Bing Webmaster Tools, submit the generated sitemap, and inspect the two URLs and their rendered metadata. [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
5. After publishing, run [PageSpeed Insights](https://pagespeed.web.dev/) and try an uncached visit on a real phone. Use field measurements to evaluate LCP, INP, and CLS.
