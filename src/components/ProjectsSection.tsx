import { ArrowRight } from 'lucide-react'
import { featuredProjects } from '../data/projectData'
import { ProjectGrid } from './ProjectGrid'
import { SectionHeading } from './SectionHeading'

export function ProjectsSection() {
  return (
    <section id="work" className="folio-section" aria-labelledby="work-title">
      <SectionHeading id="work">Project Archive</SectionHeading>
      <div className="hydration-slot" id="projects-hydration"><ProjectGrid projects={featuredProjects} /></div>
      <div className="project-more">
        <a className="ink-button" href="./projects/">
          Look at more projects<ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
