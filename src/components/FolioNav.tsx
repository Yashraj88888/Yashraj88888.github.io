import { useEffect, useState } from 'react'

export const folios = [
  { id: 'intro', numeral: 'I', label: 'Introduction', pigment: 'rust' },
  { id: 'experience', numeral: 'II', label: 'Industry Experience', pigment: 'sage' },
  { id: 'research', numeral: 'III', label: 'Research Experience', pigment: 'teal' },
  { id: 'skills', numeral: 'IV', label: 'Skills & Expertise', pigment: 'blue' },
  { id: 'work', numeral: 'V', label: 'Project Archive', pigment: 'blue' },
  { id: 'publications', numeral: 'VI', label: 'Publications', pigment: 'violet' },
  { id: 'achievements', numeral: 'VII', label: 'Achievements', pigment: 'ochre' },
  { id: 'journey', numeral: 'VIII', label: 'Entrepreneurial Journey', pigment: 'blue' },
  { id: 'extracurriculars', numeral: 'IX', label: 'Extracurriculars', pigment: 'sage' },
  { id: 'education', numeral: 'X', label: 'Education', pigment: 'teal' },
  { id: 'coursework', numeral: 'XI', label: 'Certifications', pigment: 'ochre' },
  { id: 'contact', numeral: 'XII', label: 'Contact', pigment: 'rust' },
] as const

export function FolioNav() {
  const [active, setActive] = useState('intro')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting)
      if (current) setActive(current.target.id)
    }, { rootMargin: '-20% 0px -56% 0px' })

    folios.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <aside className="folio-rail">
      <nav aria-label="Folio index">
        <div className="folio-caption">
          <svg viewBox="0 0 40 32" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6c7-2 12-1 16 3 4-4 10-5 16-3l-1 20c-5-1-11 0-15 3-5-3-10-4-15-3ZM20 9l0 19M8 11l8 2m-8 3 8 2m-8 3 8 2m8-10 8-2m-8 7 8-2m-8 7 8-2" />
            <path d="m3 9-1 19c6-1 10 0 15 2m6 0c5-2 9-3 15-2l-1-19" opacity=".55" />
          </svg>
          <span>Folio Index</span>
        </div>
        <ol className="folio-links">
          {folios.map(({ id, numeral, label, pigment }) => (
            <li key={id} className={'folio-tab pencil-' + pigment}>
              <a href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setActive(id)}>
                <span className="folio-number">
                  <svg viewBox="0 0 36 33" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
                    <path className="tab-paper" d="M3 8Q3 4 8 4L30 3l2 24q-9 0-15 3L4 27Z" fill="currentColor" stroke="none" />
                    <path d="M3 8Q3 4 8 4L30 3l2 24q-9 0-15 3L4 27ZM5 7l24-2 1 20" />
                    <path d="m5 24 3 4m0-6 5 7m-1-5 5 5m10-22 3 5" opacity=".54" />
                  </svg>
                  <span>{numeral}</span>
                </span>
                <span className="folio-label">{label}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className={'mobile-folio pencil-' + folios.find((folio) => folio.id === active)?.pigment}>
          <label className="small-caps" htmlFor="folio-select">Folio index</label>
          <select id="folio-select" value={active} onChange={(event) => {
            const id = event.currentTarget.value
            setActive(id)
            window.location.hash = id
          }}>
            {folios.map(({ id, numeral, label }) => (
              <option key={id} value={id}>{numeral} · {label}</option>
            ))}
          </select>
        </div>
      </nav>
    </aside>
  )
}
