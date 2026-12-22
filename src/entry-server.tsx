import { renderToString } from 'react-dom/server'
import App from './App'
import ProjectArchivePage from './ProjectArchivePage'

export function renderPortfolio() {
  return renderToString(<App />)
}

export function renderProjectArchive() {
  return renderToString(<ProjectArchivePage />)
}
