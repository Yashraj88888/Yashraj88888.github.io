import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-700.css'
import '@fontsource/caveat/latin-700.css'
import './styles.css'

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

function observeOnce(target: Element | null, rootMargin: string, callback: () => void) {
  if (!target) return
  let done = false
  const run = () => {
    if (done) return
    done = true
    observer.disconnect()
    callback()
  }
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) run()
  }, { rootMargin })
  observer.observe(target)
}

function scheduleAfterPaint(task: () => void) {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(task, { timeout: 250 })
  } else {
    setTimeout(task, 0)
  }
}

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  scheduleAfterPaint(async () => {
    const [{ FolioNav }, { ScrollPencilPath }] = await Promise.all([
      import('./components/FolioNav'),
      import('./components/ScrollPencilPath'),
    ])
    hydrateRoot(document.getElementById('folio-hydration')!, <FolioNav />)
    hydrateRoot(document.getElementById('pencil-hydration')!, <ScrollPencilPath />)
  })

  const postcard = document.getElementById('postcard-hydration')!
  observeOnce(postcard.parentElement, '700px 0px', () => {
    void import('./components/PostcardForm').then(({ PostcardForm }) => {
      const recipient = postcard.querySelector('form')!.getAttribute('action')!.slice('mailto:'.length)
      hydrateRoot(postcard, <PostcardForm recipient={recipient} />)
    })
  })

  const ventureTrack = document.querySelector<HTMLElement>('.venture-track')
  observeOnce(ventureTrack, '500px 0px', () => {
    if (!ventureTrack) return
    void import('./components/ventureWave').then(({ attachVentureWave }) => attachVentureWave(ventureTrack))
  })

  hydrateFeaturedProjects(document.getElementById('projects-hydration')!)
} else {
  void import('./App').then(({ default: App }) => createRoot(root).render(<App />))
}
