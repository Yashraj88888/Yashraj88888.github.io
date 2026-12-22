import { ArrowUpRight } from 'lucide-react'
import { portfolio } from '../data/portfolioData'
import { RoughBox } from './RoughBox'
import { SectionHeading } from './SectionHeading'
import { SketchMark } from './SketchMark'

const clubStyles = [
  { color: 'teal', mark: 'pod' },
  { color: 'ochre', mark: 'chip' },
  { color: 'blue', mark: 'idea' },
  { color: 'violet', mark: 'code' },
  { color: 'rust', mark: 'lectern' },
] as const

export function ExtracurricularsSection() {
  return (
    <section id="extracurriculars" className="folio-section" aria-labelledby="extracurriculars-title">
      <SectionHeading id="extracurriculars">Extracurriculars</SectionHeading>
      <div className="campus-grid">
        {portfolio.involvement.map(({ organization, role, description, link, logo }, index) => {
          const { color, mark } = clubStyles[index % clubStyles.length]
          return (
            <RoughBox className={'campus-card pencil-' + color} key={organization}>
              <article>
                <div className="campus-heading">
                  <div>
                    <p className="small-caps campus-role">{role}</p>
                    <h3>{organization}</h3>
                  </div>
                  {logo ? (
                    <img className={'campus-logo' + (logo.appearance ? ' campus-logo-' + logo.appearance : '')} src={logo.image} alt={logo.alt} width="90" height="64" loading="lazy" decoding="async" />
                  ) : <SketchMark name={mark} className="campus-mark" />}
                </div>
                <p className="campus-description">{description}</p>
                <a className="text-link campus-link" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}<ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            </RoughBox>
          )
        })}
      </div>
    </section>
  )
}

export function CertificationsSection() {
  return (
    <section id="coursework" className="folio-section" aria-labelledby="coursework-title">
      <SectionHeading id="coursework">Certifications</SectionHeading>
      <ul className="learning-grid">
        {portfolio.certifications.map(({ title, issuer, distinction, link, logos }) => (
          <li className="learning-record" key={title}>
            <div>
              <h3>{title}</h3>
              <p className="learning-issuer">{issuer}{distinction && <span> · {distinction}</span>}</p>
              <a className="text-link learning-link" href={link.href} target="_blank" rel="noreferrer" aria-label={link.label + ' for ' + title}>
                {link.label}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="learning-logos" aria-hidden="true">
              {logos.map((logo) => <img key={logo} src={'images/logos/' + logo} width="40" height="40" alt="" loading="lazy" decoding="async" />)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
