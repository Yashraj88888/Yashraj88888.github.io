import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Github, Search } from 'lucide-react'
import { ProjectGrid } from './components/ProjectGrid'
import { PaperCanvas } from './components/PaperCanvas'
import { archiveProjects } from './data/projectArchive'
import { githubProfile } from './data/projectData'

const searchableProjects = archiveProjects.map((project) => ({
  project,
  content: [project.title, project.id, project.category, project.description, ...project.stack].join(' ').toLowerCase(),
}))

export default function ProjectArchivePage() {
  const [query, setQuery] = useState('')
  const normalized = query.toLowerCase().trim()
  const words = normalized.split(/\s+/)
  const results = normalized ? searchableProjects.filter(({ content }) => words.every((word) => content.includes(word))).map(({ project }) => project) : archiveProjects

  return (
    <PaperCanvas>
      <a className="skip-link" href="#archive">Skip to projects</a>
      <main className="archive-layout" id="archive" tabIndex={-1}>
        <header className="archive-header">
          <a className="text-link archive-back" href="../#work"><ArrowLeft size={17} aria-hidden="true" /> Back to portfolio</a>
          <h1>Project Archive</h1>
          <p>Apps, research code, and experiments from my engineering sketchbook.</p>
          <a className="text-link archive-github" href={githubProfile + '?tab=repositories'} target="_blank" rel="noreferrer">
            <Github size={17} aria-hidden="true" /> All GitHub repositories <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>
        <div className="archive-controls">
          <label htmlFor="project-search" className="sr-only">Find a project</label>
          <div className="archive-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" id="project-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a project or technology" />
          </div>
          <p className="small-caps archive-count" role="status">{results.length} {results.length === 1 ? 'project' : 'projects'}</p>
        </div>
        {results.length === 0 && <p className="archive-empty">No matching projects. Try a name like CashTrack or a tool like Python.</p>}
        <ProjectGrid projects={results} assetBase="../" heading="h2" />
      </main>
    </PaperCanvas>
  )
}
