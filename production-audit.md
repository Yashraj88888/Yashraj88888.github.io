# Portfolio production audit

## Scope and findings

Audited both Vite pages, the prerender step, static assets, navigation, animations, the project dialogs, the postcard form, and the résumé links. The baseline already rendered public content in HTML. It also hydrated the entire homepage, served a 185 KB portrait in the Lighthouse mobile profile, skipped from H1 to H3 in the archive, and served HTML at the missing robots URL. There is no configured public origin.

The requested visible edits are CGPA **8.56**, the **India Blockchain Week 2024** conference attendee entry, and the supplied handwritten signature in the postcard near the end. The official conference name is used in the portfolio. [India Blockchain Week archive](https://indiablockchainweek.com/past-editions)

## Measured before and after

Two Chrome Lighthouse mobile runs per page and build used the same simulated throttling and local Vite preview. Ranges show both runs. JavaScript payload uses Chrome resource timing and counts the compressed JS received on the first view. All times are laboratory measurements.

| Measure | Home before | Home after | Archive before | Archive after |
| --- | ---: | ---: | ---: | ---: |
| Lighthouse performance | 82–96 | 98 | 100 | 100 |
| Lighthouse accessibility | 100 | 100 | 98 | 100 |
| Lighthouse best practices | 100 | 100 | 100 | 100 |
| Lighthouse SEO | 92 | 100 | 92 | 100 |
| Largest Contentful Paint | 2.86 s | 2.41 s | 0.90 s | 0.91 s |
| Total Blocking Time | 4–518 ms | 42–45 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0–0.0013 | about 0.001 | 0.029 | 0.010 |
| Main-thread work | 624–1,275 ms | 656–945 ms | 451–522 ms | 453–649 ms |
| First-view JavaScript | 89.0 KB | 51.4 KB | 72.4 KB | 73.6 KB |
| Total Lighthouse transfer | 468 KB | 352 KB | 232 KB | 243 KB |
| Lighthouse requests | 16 | 16 | 12 | 15 |

The home page transfers about 42% less initial JavaScript. The archive incurs a small transfer increase from structured metadata and the split JavaScript assets. Its two Lighthouse performance runs stayed at 100. The wide baseline TBT range shows run-to-run variance. Field INP and real-user Core Web Vitals require a deployed site with traffic. [Core Web Vitals definitions](https://web.dev/articles/vitals)

## Implementation and files

| Area | Files and changes |
| --- | --- |
| Build and discovery | [Prerender script](scripts/prerender.mjs), [SEO data](src/data/seo.ts), and [publication data](src/data/publications.ts) generate unique titles, descriptions, Open Graph and X fields, robots.txt, and llms.txt. The structured graph includes Person, ProfilePage, WebSite, CreativeWork, SoftwareSourceCode, ScholarlyArticle, and the archive’s BreadcrumbList. The conference paper carries its acceptance status and the preprint carries its registered DOI. [ProfilePage guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Preprint registration](https://api.crossref.org/works/10.21203%2Frs.3.rs-8472732%2Fv1) |
| Routing and hosting | [Vite configuration](vite.config.ts) serves real missing-page responses and redirects local index aliases. [Header policy](scripts/hosting-headers.ts) emits same-origin resource restrictions, framing and MIME protections, permissions limits, and a referrer policy. The generated host file sets long-lived caching for fingerprinted assets and revalidation for HTML. |
| Rendering and media | [Home entry](src/main.tsx) hydrates the existing navigation, pencil, and form. Project hydration starts near the section or on interaction. [Pencil animation](src/components/ScrollPencilPath.tsx) batches layout reads on resize and uses cached geometry on scroll. [Hero](src/components/HeroSection.tsx) and [project image component](src/components/TapedImage.tsx) add a 640 px portrait source and intrinsic image dimensions. |
| Navigation and accessibility | [Project grid](src/components/ProjectGrid.tsx) and [archive](src/ProjectArchivePage.tsx) use a correct heading sequence, named modal controls, and shareable project fragments. [Portfolio shell](src/App.tsx) sends the skip link to the main landmark. [Postcard form](src/components/PostcardForm.tsx) rejects whitespace-only messages and opens the visitor’s email draft. |
| Requested content | [Portfolio data](src/data/portfolioData.ts), [education](src/components/JourneySkillsEducation.tsx), [extracurriculars](src/components/CampusLearningSections.tsx), and [postcard](src/components/PostcardContact.tsx) render the three requested edits. |

## Verification and deployment

- Production builds passed. Chrome, Firefox, and Playwright WebKit passed at 390, 768, and 1440 px. Checks covered keyboard focus, skip navigation, native dialogs, shareable fragment links, reduced motion, archive search, responsive timeline scrolling, valid and invalid form inputs, and 301 and 404 responses. A delayed project bundle preserved the first click. The six Chrome axe checks returned zero violations in the tested WCAG tag set.
- Full-page comparisons used the same viewport, fonts, reduced-motion setting, and decoded images. The archive was pixel-identical at 390 and 1440 px. Home sections above the requested content edits had identical bounding boxes at all three sizes. The 768 px comparison showed small image rasterization differences around the CashTrack screenshots with matching image geometry. The first four sampled pencil transforms matched the baseline.
- Both pages expose their professional text, project summaries, and profile links with JavaScript disabled. The Google Drive résumé responded with HTTP 200 and identified the expected PDF. The bundled two-page résumé yielded 634 words through text extraction. The PDF is untagged. These checks establish text availability for recruiters and crawlers.
- Static same-origin links and their anchors resolved. The npm advisory check reported zero known dependency vulnerabilities.
- The 640 px portrait and signature are WebP. The signature asset is [public/images/signature.webp](public/images/signature.webp). The built-in ImageGen tool extracted the ink from the supplied photograph at `Images/sign/sign.jpeg`. It used this prompt. “Background extraction for an existing portfolio signature asset. The attached photograph is the edit target. Remove only the off-white paper, texture, lighting and shadows, yielding real alpha transparency. Faithfully preserve the original black ink, exact handwritten loop around the Y, the original small dot above the j, the irregular edges, and the long diagonal underline. Keep the exact original geometry and slant. Crop to a wide horizontal canvas around the existing signature with a small transparent margin. The output is the isolated existing ink strokes only. No added text, redraw, white fill, paper, or decoration.”
- The public origin is unset. A separate build against a test HTTPS origin verified canonical URLs, absolute social image URLs, a two-page XML sitemap, and the matching robots declaration. [Deployment settings](howtosmooth.md) · [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- Physical iOS and Android devices, Safari and Edge product builds, live indexing, host-level headers, and field interaction latency remain deployment checks. Project cases use fragments of the two existing indexable pages, with per-project structured metadata and shared social previews per page.
