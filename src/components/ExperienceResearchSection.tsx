import { ArrowUpRight } from 'lucide-react'
import { siResearchgate } from 'simple-icons'
import { portfolio } from '../data/portfolioData'
import { conferencePaper, preprint } from '../data/publications'
import { RoughBox } from './RoughBox'
import { SectionHeading } from './SectionHeading'
import { SketchMark } from './SketchMark'
import type { SketchMarkName } from './SketchMark'

const internship = [
  {
    title: 'Multi-agent AI for a Kuwait client',
    mark: 'agents',
    description: 'Built a Python and Azure AI proof of concept for a legacy enterprise portal. A multi-agent orchestration layer coordinated specialized agents, giving the client a path to modernize the portal in place.',
  },
  {
    title: 'Atlas, a meeting agent',
    mark: 'voice',
    description: 'Built a real-time assistant that joins meetings, follows the conversation, and answers questions aloud. I also developed the frontend for an internal intern onboarding platform.',
  },
  {
    title: 'Hackathon × Microsoft Garage',
    mark: 'film',
    description: 'Helped turn our hackathon work into a demo video that reached the Microsoft team in Redmond.',
  },
] as const

function PublicationMetrics({ entries }: { entries: readonly { value: string; label: string }[] }) {
  return (
    <dl className="publication-metrics" aria-label="Research metrics">
      {entries.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function PublicationVenue({ mark, children }: { mark: SketchMarkName; children: string }) {
  return <p className="small-caps dossier-date publication-venue"><SketchMark name={mark} />{children}</p>
}

export function ExperienceSection() {
  return (
    <section id="experience" className="folio-section" aria-labelledby="experience-title">
      <SectionHeading id="experience">Industry Experience</SectionHeading>
      <RoughBox className="dossier internship-sheet">
        <article>
          <div className="internship-heading">
            <div>
              <p className="small-caps dossier-date">May–July 2026 · Hyderabad, India</p>
              <h3 className="microsoft-name">
                <svg className="microsoft-mark" viewBox="0 0 54 54" aria-hidden="true">
                  <path d="M3 4 24 3l1 21-22 1Z" fill="#b96153" />
                  <path d="m29 3 22 1v21l-22-1Z" fill="#637e59" />
                  <path d="m3 30 21-1 1 22-21-1Z" fill="#52789a" />
                  <path d="m30 30 21-1-1 21-21 2Z" fill="#aa8149" />
                  <path d="m4 22 18-16m9 16L48 7M5 50l17-15m10 15 16-15" fill="none" stroke="#fffc" strokeWidth=".75" />
                </svg>
                Microsoft
              </h3>
              <p className="role">Technology Consultant Intern · Cloud &amp; AI</p>
            </div>
          </div>
          <div className="internship-notes">
            {internship.map(({ title, description, mark }) => (
              <div key={title}>
                <h4><SketchMark name={mark} />{title}</h4>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </article>
      </RoughBox>
    </section>
  )
}

export function ResearchSection() {
  return (
    <section id="research" className="folio-section" aria-labelledby="research-title">
      <SectionHeading id="research">Research Experience</SectionHeading>
      <RoughBox className="dossier research-sheet">
        <article>
          <p className="small-caps dossier-date">MIT Manipal · September 2025–Present</p>
          <h3>A Multimodal Framework for Cross-Market Correlations and Indian Sector Forecasting</h3>
          <p className="role">Undergraduate Researcher · Advised by Senior Professor Manohar M. M. Pai</p>
          <div className="research-columns">
            <p className="research-summary">I study how movements in global equity markets can help forecast Indian sector returns. The framework combines domestic indicators and international market signals with a graph model of sector relationships and a time-series model of how they change. It covers more than 250 Indian equities across 19 sectors.</p>
            <div className="research-paper-note">
              <p className="small-caps research-paper-label"><SketchMark name="manuscript" />Paper</p>
              <h4>{conferencePaper.title}</h4>
              <a className="text-link" href="#publications">Accepted at IRCABF 2027 · IIM Bodh Gaya <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </article>
      </RoughBox>
      <aside className="research-aside">
        <p className="small-caps">Research Co-author · loopMIT · 2025–2026</p>
        <h3>Linear Induction Motors in Transport Systems</h3>
        <p>Explored magnetic levitation and contactless hyperloop propulsion through linear motor design, simulation, and testing. Co-authored a manuscript submitted to <em>IEEE Transactions on Transportation Electrification</em>.</p>
      </aside>
    </section>
  )
}

export function PublicationsSection() {
  return (
    <section id="publications" className="folio-section" aria-labelledby="publications-title">
      <SectionHeading id="publications">Publications</SectionHeading>
      <div className="publication-stack">
        <RoughBox className="publication">
          <article>
            <div className="publication-copy">
              <PublicationVenue mark="manuscript">Research Square · January 2026 · Preprint</PublicationVenue>
              <h3>{preprint.title}</h3>
              <p>{preprint.description}</p>
              <div className="card-links">
                <a className="text-link" href={'https://doi.org/' + preprint.doi} target="_blank" rel="noreferrer">Read the preprint <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="text-link" href="https://www.researchgate.net/publication/399484567_Adaptive_Privacy-Preserving_Split-Hierarchical_Federated_Learning_for_Resource-Constrained_IoT_Networks" target="_blank" rel="noreferrer">
                  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d={siResearchgate.path} fill="currentColor" /></svg>
                  ResearchGate <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
            <PublicationMetrics entries={[
              { value: '99.19%', label: 'MNIST test accuracy' },
              { value: '40–60%', label: 'less communication than FedAvg' },
            ]} />
          </article>
        </RoughBox>
        <RoughBox className="publication conference-sheet">
          <article>
            <div className="publication-copy">
              <PublicationVenue mark="lectern">IIM Bodh Gaya · 8–9 January 2027 · Accepted for presentation</PublicationVenue>
              <h3>{conferencePaper.title}</h3>
              <p>{conferencePaper.description}</p>
              <div className="card-links">
                <a className="text-link" href={conferencePaper.conferenceUrl} target="_blank" rel="noreferrer">Conference details <ArrowUpRight size={15} aria-hidden="true" /></a>
                <span className="publication-status">Paper link pending</span>
              </div>
            </div>
            <PublicationMetrics entries={[
              { value: '3', label: 'equity markets studied' },
              { value: '2', label: 'Indian return windows' },
            ]} />
          </article>
        </RoughBox>
      </div>
    </section>
  )
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="folio-section" aria-labelledby="achievements-title">
      <SectionHeading id="achievements">Achievements</SectionHeading>
      <ul className="achievement-list">
        {portfolio.achievements.map(({ title, date, scope, result, description, source }) => (
          <li key={title}>
            <article className="achievement">
              <p className="achievement-result handwriting">{result}</p>
              <div>
                <p className="achievement-scope small-caps">{scope} · {date}</p>
                <h3>{title}</h3>
                <p className="achievement-description">{description}</p>
                {source && (
                  <a className="text-link achievement-source" href={source.href} target="_blank" rel="noreferrer">
                    {source.label}<ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
