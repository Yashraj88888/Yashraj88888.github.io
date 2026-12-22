import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-700.css'
import '@fontsource/caveat/latin-700.css'
import './styles.css'
import { FolioNav } from './components/FolioNav'
import { PostcardForm } from './components/PostcardForm'
import { ScrollPencilPath } from './components/ScrollPencilPath'
import { attachVentureWave } from './components/ventureWave'

function hydrateFeaturedProjects(root: HTMLElement) {
  const grid = root.querySelector('.project-grid')
  if (!grid) return

  let loading = false
  let requestedProject: string | undefined
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) void load()
  }, { rootMargin: '500px 0px' })

  async function load() {
    if (loading) return
    loading = true
    try {
      const [{ ProjectGrid }, { featuredProjects }] = await Promise.all([
        import('./components/ProjectGrid'),
        import('./data/projectData'),
      ])
      observer.disconnect()
      root.removeEventListener('click', captureClick)
      root.removeEventListener('focusin', onFocus)
      hydrateRoot(root, <ProjectGrid projects={featuredProjects} initialProject={requestedProject} />)
    } catch {
      loading = false
    }
  }

  function captureClick(event: MouseEvent) {
    const trigger = (event.target as Element).closest<HTMLButtonElement>('.project-open')
    if (trigger) {
      requestedProject = trigger.dataset.projectId
      void load()
    }
  }

  function onFocus() {
    void load()
  }

  root.addEventListener('click', captureClick)
  root.addEventListener('focusin', onFocus)
  observer.observe(grid)
  if (window.location.hash.startsWith('#project-')) void load()
}

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  hydrateRoot(document.getElementById('folio-hydration')!, <FolioNav />)
  hydrateRoot(document.getElementById('pencil-hydration')!, <ScrollPencilPath />)
  const postcard = document.getElementById('postcard-hydration')!
  const recipient = postcard.querySelector('form')!.getAttribute('action')!.slice('mailto:'.length)
  hydrateRoot(postcard, <PostcardForm recipient={recipient} />)
  hydrateFeaturedProjects(document.getElementById('projects-hydration')!)
  const ventureTrack = document.querySelector<HTMLElement>('.venture-track')
  if (ventureTrack) attachVentureWave(ventureTrack)
} else {
  void import('./App').then(({ default: App }) => createRoot(root).render(<App />))
}
