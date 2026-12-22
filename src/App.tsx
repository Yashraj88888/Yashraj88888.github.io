import { ArrowUp } from 'lucide-react'
import { portfolio } from './data/portfolioData'
import { PaperCanvas } from './components/PaperCanvas'
import { FolioNav } from './components/FolioNav'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { AchievementsSection, ExperienceSection, PublicationsSection, ResearchSection } from './components/ExperienceResearchSection'
import { CertificationsSection, ExtracurricularsSection } from './components/CampusLearningSections'
import { EducationSection, JourneySection, SkillsSection } from './components/JourneySkillsEducation'
import { PostcardContact } from './components/PostcardContact'
import { ScrollPencilPath } from './components/ScrollPencilPath'

export default function App() {
  return (
    <PaperCanvas>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <main id="main-content" className="page-layout" tabIndex={-1}>
        <div id="pencil-hydration" className="hydration-slot"><ScrollPencilPath /></div>
        <HeroSection />
        <div id="folio-hydration" className="hydration-slot"><FolioNav /></div>
        <div className="folio-pages">
          <ExperienceSection />
          <ResearchSection />
          <ProjectsSection />
          <PublicationsSection />
          <AchievementsSection />
          <SkillsSection />
          <JourneySection />
          <ExtracurricularsSection />
          <EducationSection />
          <CertificationsSection />
          <PostcardContact />
          <footer className="colophon">
            <p>{portfolio.name}</p>
            <a href="#intro" className="text-link">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
          </footer>
        </div>
      </main>
    </PaperCanvas>
  )
}
