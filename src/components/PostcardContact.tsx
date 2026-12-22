import { ArrowUpRight, FlaskConical, Github, Linkedin, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolioData'
import { firstNameOutline, lastNameOutline } from '../data/signature'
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
            <p className="signature" aria-label="Yashraj Sakunde">
              <svg viewBox="-7 -6 1214 360" aria-hidden="true">
                <path d={firstNameOutline} fill="#314869" stroke="#263852" strokeWidth="1.4" />
                <path d={lastNameOutline} fill="#653e43" stroke="#59353c" strokeWidth="1.4" />
                <path d="M123 326c206-15 379-11 628-16m110-2c75-3 152-6 230-14" fill="none" stroke="#a04739" strokeWidth="3.2" strokeLinecap="round" opacity=".55" />
              </svg>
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
