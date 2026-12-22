# Yashraj Sakunde · The Engineering Sketchbook

A Vite, React, and TypeScript portfolio with a continuous sketchbook and a searchable project archive.

## Run locally

Use Node 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

`npm run build` type-checks the project and generates the static site in `dist/`. It pre-renders both the [portfolio](index.html) and the [project archive](projects/index.html). Use `npm run preview` to check that build locally.

See the [production audit](production-audit.md) for measured before-and-after results and [howtosmooth.md](howtosmooth.md) for hosting settings.

## Update the portfolio

- Update profile links, the résumé URL, awards, and credentials in [portfolioData.ts](src/data/portfolioData.ts).
- Maintain featured projects in [projectData.ts](src/data/projectData.ts). Add public repositories to [projectArchive.ts](src/data/projectArchive.ts) when they become available on GitHub. The archive ships its repository snapshot with the site.
- Keep experience and publication updates in [ExperienceResearchSection.tsx](src/components/ExperienceResearchSection.tsx) and CashTrack milestones in [JourneySkillsEducation.tsx](src/components/JourneySkillsEducation.tsx).
- Update the launch outlines in [signature.ts](src/data/signature.ts) and the postcard asset in [signature.webp](public/images/signature.webp) when needed. Public images are in [public/images](public/images). The postcard form opens a prefilled draft in the visitor’s email app.

## Sources

| Source | Used for |
| --- | --- |
| [Résumé](public/YashrajSakunde_Resume.pdf) and owner updates | Education, Microsoft internship, conference acceptance, research roles, CashTrack user count, and current profile links |
| [GitHub repositories](https://github.com/Yashraj88888?tab=repositories) and [Freight README](https://github.com/Yashraj88888/Freight-Cost-Monitoring-and-Audit-System) | Selected public repositories, project descriptions, and Freight case-study figures |
| [Public LinkedIn profile](https://in.linkedin.com/in/yashraj-sakunde), [ChipMIT alumni](https://alumni.chipmit.in/), and [loopMIT](https://loopmit.in/) | Awards, clubs, and campus roles |
| [Politecnico di Milano](https://www.coursera.org/account/accomplishments/verify/7C82NQZM8ZF3) and [SUNY](https://www.coursera.org/account/accomplishments/verify/X78HHC2NR3FG) | Public Coursera credential records |
| [MAHE event report](https://www.manipal.edu/mu/news-events/hult-prize-mahe-hosts-successful-hackathon-at-mit-manipal--empow.html) and [M# team recap](https://www.linkedin.com/posts/yvs373_hackathon-victory-financialliteracy-activity-7253253370990223360-SLRA) | Hackathon outcomes, participation, and awards |
| [Research Square preprint](https://doi.org/10.21203/rs.3.rs-8472732/v1) and [IRCABF 2027](https://iimbg.ac.in/conferences/ircabf-2027/) | Preprint results, publication venue, and conference dates |
| [MIT Manipal documentation](https://compliance.manipal.edu/wp-content/uploads/naac24/Criteria-6/6-1-2/6_1_2_-Information-documents-in-support-of-the-case-study.pdf#page=6), [loopMIT](https://loopmit.in), and [ChipMIT](https://chipmit.in) | Original institute and club emblems |
| [IIT Ropar](https://www.uxdt.nic.in/documents/iit/iit-ropar/), [IIT Delhi](https://home.iitd.ac.in/), [IIT Bombay](https://www.iitb.ac.in/), [IIT Madras](https://www.iitm.ac.in/), [SUNY](https://sunysystem.teamdynamix.com/TDClient/277/Portal/KB/PrintArticle?ID=11768), and [Politecnico di Milano](https://www.polimi.it/en/the-politecnico/communication/the-logo) | Original credential issuer marks |
| [Google Play](https://play.google.com/store/apps/details?id=tech.cashtrack.app) and [CashTrack](https://www.cashtrack.tech/about) | Product site, Android release, and screenshots |
| [CashTrack photos](public/images/cashtrack-journey) and [CashTrack wordmark](public/images/logos/cashtrack-wordmark.webp) | Web copies of owner-supplied event photos and product branding |
| [India Blockchain Week 2024](https://indiablockchainweek.com/ibw-2024) | Conference logo and edition information |

The CashTrack and BSI Engine repository URLs in the résumé returned 404 during verification. CashTrack uses its public deployment links. The accepted IIM Bodh Gaya paper uses the official conference link while the paper link is pending.
