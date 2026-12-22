import { ArrowDown, FileText, FlaskConical, Github, Linkedin } from 'lucide-react'
import { siLeetcode } from 'simple-icons'
import { portfolio } from '../data/portfolioData'
import { firstNameOutline, lastNameOutline } from '../data/signature'

const milestones = [
  { value: '1', label: 'app on Google Play' },
  { value: '50+', label: 'CashTrack users' },
  { value: '2', label: 'research papers', detail: 'One preprint and one accepted conference paper' },
]

const profileLinks = [
  { ...portfolio.profiles.github, icon: <Github size={15} aria-hidden="true" /> },
  { ...portfolio.profiles.linkedin, icon: <Linkedin size={15} aria-hidden="true" /> },
  { ...portfolio.profiles.researchgate, icon: <FlaskConical size={15} aria-hidden="true" /> },
  { ...portfolio.leetcode, icon: <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d={siLeetcode.path} fill="currentColor" /></svg> },
]

export function HeroSection() {
  return (
    <section id="intro" className="hero" aria-labelledby="intro-title" tabIndex={-1}>
      <div className="hero-inner">
        <h1 id="intro-title">
          <span className="sr-only">{portfolio.name}</span>
          <svg viewBox="-7 -6 1214 360" preserveAspectRatio="none" className="hero-name" aria-hidden="true">
            <defs>
              <path id="first-name-outline" d={firstNameOutline} />
              <path id="last-name-outline" d={lastNameOutline} />
              <pattern id="name-blue" width="77" height="67" patternUnits="userSpaceOnUse">
                <rect width="77" height="67" fill="#314869" />
                <image href="images/pigment.webp" width="77" height="67" preserveAspectRatio="none" />
              </pattern>
              <pattern id="name-red" width="69" height="61" patternUnits="userSpaceOnUse">
                <rect width="69" height="61" fill="#653e43" />
                <image href="images/pigment.webp" width="69" height="61" preserveAspectRatio="none" />
              </pattern>
            </defs>
            <g className="name-trials" fill="none" strokeLinecap="round">
              <path d="M765 147l163-3m-707 171 388-7m82 2 204-4" stroke="#6c85a7" />
              <path d="m991 56 30-8m-27 13 46-13m-43 18 37-10m-32 15 49-13m-47 18 36-9m-26 12 33-8m-21 9 29-6" stroke="#b28a50" strokeWidth="1.65" opacity=".72" />
              <path d="m1055 114 7-17m-13 7 19 4m-3-11-9 16" stroke="#a04739" strokeWidth="1.4" />
            </g>
            <g className="name-pencil-traces" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <use href="#first-name-outline" x="-2" y="2" stroke="#435d80" />
              <use href="#first-name-outline" x="2.4" y="-1.3" stroke="#597090" />
              <use href="#last-name-outline" x="-2.4" y="1.6" stroke="#854f52" />
              <use href="#last-name-outline" x="1.8" y="-2.1" stroke="#946264" />
            </g>
            <use href="#first-name-outline" className="name-ink name-first" />
            <use href="#last-name-outline" className="name-ink name-last" />
            <path className="name-flourish" d="M123 323c206-17 379-12 628-17m-600 20c138-13 319-11 548-18m-600 23 123-8m759-15c54-2 104-6 150-15" fill="none" />
          </svg>
        </h1>

        <div className="hero-copy">
          <p className="hero-tagline">{portfolio.tagline}</p>
          <div className="hero-intro">{portfolio.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <div className="hero-actions">
            <div className="hero-profiles">
              <a className="text-link resume-link" href={portfolio.resume} target="_blank" rel="noreferrer">
                <FileText size={15} aria-hidden="true" />View résumé
              </a>
              {profileLinks.map(({ label, href, icon }) => (
                <a className="text-link" key={label} href={href} target="_blank" rel="noreferrer">
                  {icon}{label}
                </a>
              ))}
            </div>
          </div>
          <ul className="hero-milestones" aria-label="Career highlights">
            {milestones.map(({ value, label, detail }) => (
              <li key={label} title={detail}>
                <strong className="handwriting">{value}</strong><span>{label}</span>
                {detail && <span className="sr-only"> · {detail}</span>}
              </li>
            ))}
            <li className="milestone-employer">
              <a href="#experience">
                <strong><img src="images/logos/microsoft.svg" width="18" height="18" alt="" />Microsoft</strong>
                <span>Cloud &amp; AI Consultant Intern</span>
              </a>
            </li>
          </ul>
          <a href="#experience" className="scroll-link">
            <span className="scroll-icon"><ArrowDown size={17} aria-hidden="true" /></span>
            <span className="small-caps">Explore the folios</span>
          </a>
        </div>

        <figure className="hero-portrait">
          <div className="portrait-art">
            <picture>
              <source media="(max-width: 767px)" srcSet="images/portrait-480.webp 480w, images/portrait-640.webp 640w, images/portrait-900.webp 900w" sizes="82vw" />
            <img
              className="portrait-image"
              src={portfolio.portrait}
              srcSet={portfolio.mobilePortrait + ' 480w, images/portrait-640.webp 640w, ' + portfolio.portrait + ' 900w'}
              sizes="(max-width: 767px) 82vw, (max-width: 1280px) 44vw, 588px"
              alt="Colored-pencil portrait of Yashraj Sakunde holding a pencil"
              width="900"
              height="1202"
              {...{ fetchpriority: 'high' }}
              decoding="async"
            />
            </picture>
          </div>
        </figure>
      </div>
    </section>
  )
}
