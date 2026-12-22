import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-700.css'
import '@fontsource/caveat/latin-700.css'
import './styles.css'
import ProjectArchivePage from './ProjectArchivePage'

const root = document.getElementById('root')!
if (root.hasChildNodes()) hydrateRoot(root, <ProjectArchivePage />)
else createRoot(root).render(<ProjectArchivePage />)
