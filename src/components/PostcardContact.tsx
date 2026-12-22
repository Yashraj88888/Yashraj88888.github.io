import { ArrowUpRight, FlaskConical, Github, Linkedin, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolioData'
import { PostcardForm } from './PostcardForm'
import { RoughBox } from './RoughBox'
import { SectionHeading } from './SectionHeading'

const profileIcons = { github: Github, linkedin: Linkedin, researchgate: FlaskConical }

export function PostcardContact() {
  return (
    <section id="contact" className="folio-section contact-section" aria-labelledby="contact-title">
      <SectionHeading id="contact">Send a Postcard</SectionHeading>
      <RoughBox className="postcard">
        <div className="postcard-layout">
          <div className="postcard-letter">
            <p className="postcard-greeting handwriting">Hello,</p>
            <p>{portfolio.signOff}</p>
            <p className="signature">
              <img src="images/signature.webp" width="408" height="154" loading="lazy" decoding="async" alt="Yashraj Sakunde’s handwritten signature" />
            </p>
            <address>
              <a className="text-link" href={'mailto:' + portfolio.email}><Mail size={17} aria-hidden="true" />{portfolio.email}</a>
              {Object.entries(portfolio.profiles).map(([key, profile]) => {
                const Icon = profileIcons[key as keyof typeof profileIcons]
                return (
                  <a className="text-link" key={key} href={profile.href} target="_blank" rel="noreferrer">
                    <Icon size={17} aria-hidden="true" />{profile.label}<ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )
              })}
            </address>
          </div>
          <div className="hydration-slot" id="postcard-hydration"><PostcardForm recipient={portfolio.email} /></div>
        </div>
      </RoughBox>
    </section>
  )
}
