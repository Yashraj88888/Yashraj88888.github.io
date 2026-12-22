import { useEffect, useRef } from 'react'
import { ArrowUpRight, MoveHorizontal } from 'lucide-react'
import { portfolio } from '../data/portfolioData'
import { cashtrackApp } from '../data/projectData'
import { RoughBox } from './RoughBox'
import { SectionHeading } from './SectionHeading'
import { SketchMark } from './SketchMark'
import { TechnologyIcon } from './TechnologyIcon'
import { attachVentureWave } from './ventureWave'

const cashtrackMilestones = [
  { date: 'The starting point', title: '20-mark lab project', detail: 'An expense tracker built for a class assignment.', photo: 'lab.webp', alt: 'CashTrack teammates on an early video call' },
  { date: 'July 2025', title: 'Code Cubicles 4.0', detail: 'Top 15 of 3,000+ teams nationwide. Demoed at Microsoft Hyderabad.', photo: 'code-cubicles.webp', alt: 'The CashTrack team outside Microsoft Hyderabad' },
  { date: '2026 Hult cycle', title: 'Hult Prize MAHE', detail: 'Won the finance track, took home ₹10,000, and earned OnCampus mentorship.', photo: 'hult-mahe.webp', alt: 'The CashTrack team holding its Hult Prize MAHE trophy' },
  { date: 'January 2026', title: 'FinHack', detail: 'Won the fintech hackathon and a ₹5,000 prize with our three-person team.', photo: 'finhack.webp', alt: 'The CashTrack team receiving its FinHack award' },
  { date: 'March 2026', title: 'Innovation Mela', detail: 'Gathered feedback from 100+ people who reviewed CashTrack at our booth.', photo: 'innovation-mela.webp', alt: 'The CashTrack team at its Innovation Mela booth' },
  { date: 'April 2026', title: 'Hult Prize India Nationals 2026', detail: 'Represented CashTrack at IIT Bombay as a national finalist.', photo: 'hult-nationals.webp', alt: 'The CashTrack team at IIT Bombay for the national finals' },
]

export function JourneySection() {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    return attachVentureWave(track)
  }, [])

  return (
    <section id="journey" className="folio-section" aria-labelledby="journey-title">
      <SectionHeading id="journey">Entrepreneurial Journey</SectionHeading>
      <div className="venture-intro">
        <img src="images/logos/cashtrack-wordmark.webp" width="116" height="116" loading="lazy" decoding="async" alt="CashTrack logo with Chippy" />
        <div>
          <p><strong>CashTrack</strong> is a personal finance app that grew out of a lab assignment. It automates expense tracking, helps friends split bills, and makes everyday money decisions easier with Chippy and an AI chatbot.</p>
          <a className="text-link" href={cashtrackApp} target="_blank" rel="noreferrer">View CashTrack on Google Play <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <p className="venture-swipe small-caps"><MoveHorizontal size={15} aria-hidden="true" /> Scroll across to explore the milestones</p>
      <div className="venture-scroll" role="region" aria-label="CashTrack milestones" tabIndex={0}>
        <div className="venture-track" ref={trackRef}>
          <svg className="venture-line" viewBox="0 -20 600 76" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <path d="M50 29 C95 29 105 15 150 15 C195 15 205 40 250 40 C295 40 305 20 350 20 C395 20 405 42 450 42 C495 42 505 18 550 18" />
            <path d="M50 30.8 C92 30.8 108 16.8 150 16.8 C192 16.8 208 41.8 250 41.8 C292 41.8 308 21.8 350 21.8 C392 21.8 408 43.8 450 43.8 C492 43.8 508 19.8 550 19.8" opacity=".35" />
          </svg>
          <ol className="venture-timeline">
            {cashtrackMilestones.map(({ date, title, detail, photo, alt }) => (
              <li key={title}>
                <span className="venture-checkpoint" aria-hidden="true" />
                <img className="venture-photo" src={'images/cashtrack-journey/' + photo} width="240" height="180" alt={alt} loading="lazy" decoding="async" />
                <p className="small-caps">{date}</p>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="venture-reflection">CashTrack taught me to talk to customers early, explain the product in investor pitches, and build around how students in India actually pay, split bills, and budget.</p>
    </section>
  )
}

export function SkillsSection() {
  return (
    <section id="skills" className="folio-section" aria-labelledby="skills-title">
      <SectionHeading id="skills">Skills &amp; Expertise</SectionHeading>
      <div className="skill-grid">
        {portfolio.skills.map(({ label, items }) => (
          <article className="skill-group" key={label}>
            <h3>{label}</h3>
            <ul aria-label={label}>
              {items.map((skill) => <li key={skill}><TechnologyIcon name={skill} size={15} /><span>{skill}</span></li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export function EducationSection() {
  return (
    <section id="education" className="folio-section" aria-labelledby="education-title">
      <SectionHeading id="education">Education</SectionHeading>
      {portfolio.education.map(({ school, degree, years, cgpa }) => (
        <RoughBox className="education-card" key={school}>
          <article>
            <div>
              <p className="small-caps education-date">{years} · Manipal, India</p>
              <h3>{school}</h3>
              <p className="education-degree">{degree} · CGPA {cgpa}</p>
              <p className="education-details"><SketchMark name="rosette" />Achiever’s Scholarship</p>
            </div>
            <img className="education-emblem" src="images/logos/mit-manipal.webp" width="148" height="163" alt="Manipal Institute of Technology emblem" loading="lazy" decoding="async" />
          </article>
        </RoughBox>
      ))}
    </section>
  )
}
