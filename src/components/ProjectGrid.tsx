import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Lock, X } from 'lucide-react'
import { projectAnchor } from '../data/projectData'
import type { Project } from '../data/projectData'
import { RoughBox } from './RoughBox'
import { SketchMark } from './SketchMark'
import { TapedImage } from './TapedImage'
import { TechnologyIcon } from './TechnologyIcon'

function ProjectLinks({ links, note }: Pick<Project, 'links' | 'note'>) {
  return (links.length > 0 || note) && (
    <div className="card-links">
      {note && <span className="project-private"><Lock size={13} aria-hidden="true" />{note}</span>}
      {links.map(({ label, href }) => (
        <a className="text-link" key={href} href={href} target="_blank" rel="noreferrer">
          {label}<ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

function ProjectStack({ stack }: Pick<Project, 'stack'>) {
  return stack.length > 0 && (
    <ul className="tags" aria-label="Technology stack">
      {stack.map((tool) => <li key={tool}><TechnologyIcon name={tool} /><span>{tool}</span></li>)}
    </ul>
  )
}

export function ProjectGrid({ projects, assetBase = '', heading = 'h3', initialProject }: {
  projects: readonly Project[]
  assetBase?: string
  heading?: 'h2' | 'h3'
  initialProject?: string
}) {
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const returnHash = useRef('')
  const Heading = heading

  useEffect(() => {
    const readHash = () => {
      const project = projects.find(({ id }) => '#' + projectAnchor(id) === window.location.hash)
      if (project) setSelected(project)
      else if (dialog.current?.open) dialog.current.close()
    }
    window.addEventListener('hashchange', readHash)
    readHash()
    return () => window.removeEventListener('hashchange', readHash)
  }, [projects])

  useEffect(() => {
    const project = projects.find(({ id }) => id === initialProject)
    if (project) openProject(project)
    // Replay an early interaction once after this portion of the page hydrates.
  }, [initialProject, projects])

  function openProject(project: Project) {
    returnHash.current = window.location.hash
    history.replaceState(history.state, '', '#' + projectAnchor(project.id))
    setSelected(project)
  }

  function onClose() {
    if (selected && window.location.hash === '#' + projectAnchor(selected.id)) {
      history.replaceState(history.state, '', window.location.pathname + window.location.search + returnHash.current)
    }
    returnHash.current = ''
    setSelected(null)
  }

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal()
  }, [selected])

  return (
    <>
      <div className="project-grid">
        {projects.map((project) => (
          <RoughBox key={project.id} className={'project-box accent-' + project.accent}>
            <article className="project-sheet" id={projectAnchor(project.id)}>
              {project.visual && <TapedImage visual={project.visual} assetBase={assetBase} />}
              <div className="project-meta small-caps"><span>{project.category}</span><time>{project.year}</time></div>
              <Heading>
                <button type="button" className="project-open" data-project-id={project.id} aria-haspopup="dialog" aria-controls="project-detail-dialog" onClick={() => openProject(project)}>
                  {project.logo && <img className="project-logo" src={assetBase + project.logo} width="40" height="40" alt="" loading="lazy" decoding="async" />}
                  {project.title}<SketchMark name="expand" className="project-expand-mark" />
                </button>
              </Heading>
              <p className="project-description">{project.description}</p>
              {project.metric && <p className="project-note handwriting">{project.metric}</p>}
              <ProjectStack stack={project.stack} />
              <ProjectLinks links={project.links} note={project.note} />
            </article>
          </RoughBox>
        ))}
      </div>

      <dialog
        id="project-detail-dialog"
        ref={dialog}
        className={'project-dialog accent-' + (selected?.accent ?? 'blue')}
        aria-labelledby={selected ? 'project-dialog-title' : undefined}
        onClose={onClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        {selected && (
          <article className="project-detail">
            <div className="project-detail-header">
              <p className="small-caps">{selected.category} · {selected.year}</p>
              <button type="button" className="project-close" aria-label="Close project" onClick={() => dialog.current?.close()}>
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <h2 id="project-dialog-title">
              {selected.logo && <img className="project-logo" src={assetBase + selected.logo} width="46" height="46" alt="" />}
              {selected.title}
            </h2>
            <p className="project-detail-intro">{selected.description}</p>
            {selected.metric && <p className="project-detail-metric handwriting">{selected.metric}</p>}
            {selected.visual && <TapedImage visual={selected.detailVisual ?? selected.visual} assetBase={assetBase} />}
            {selected.approach && <div className="project-detail-note"><h3>How it works</h3><p>{selected.approach}</p></div>}
            {selected.impact && <div className="project-detail-note"><h3>Impact</h3><p>{selected.impact}</p></div>}
            {selected.stack.length > 0 && <div className="project-detail-note"><h3>Technology</h3><ProjectStack stack={selected.stack} /></div>}
            <ProjectLinks links={selected.links} note={selected.note} />
          </article>
        )}
      </dialog>
    </>
  )
}
