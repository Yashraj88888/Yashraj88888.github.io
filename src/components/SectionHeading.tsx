import type { ReactNode } from 'react'
import { folios } from './FolioNav'

type SectionId = Exclude<(typeof folios)[number]['id'], 'intro'>

const marks: Record<SectionId, string> = {
  education: 'm8 26 43-17 45 15-44 18L8 26zm17 7v13c14 13 43 13 55-1V33m12-8v23m0 0-2 8h5l-3-8',
  publications: 'm22 7 52 1 9 10 1 38-62 1zm52 1-1 13 10-3M31 22l32-.5m-32 9 43-1m-42 9 35-1m-36 8 39-.8M17 13l-5 1 1 43 4-.4',
  skills: 'M21 17l-13 14 14 12m60-27 14 15-15 13M60 9 41 51m-4-31 5-8m20 28-4 8',

  extracurriculars: 'M50 7c7-1 13 5 14 12s-5 14-12 14-13-6-13-13S43 8 50 7zm-19 49c1-12 10-19 20-19s20 6 22 18m-50-34c5-2 10 3 10 9 0 5-3 9-8 9s-9-4-9-9c0-4 3-8 7-9zm-19 33c3-9 8-13 20-13m55-20c6-1 11 3 11 9 0 5-4 9-8 9-6 0-10-4-10-9 0-4 3-8 7-9zm1 21c10 0 17 4 20 12',
  coursework: 'M12 12l78-3 2 44-79 2zM23 21l40-2m-40 8 29-1m-29 8 33-2m-34 9 20-1m27-16c7-5 17 0 17 9s-9 14-16 10-8-14-1-19zm-1 18-3 10 6-2 3 6 3-11m4-2 5 9-6-1-2 5-4-11',
  work: 'M18 14l67-3 3 38-69 2zM25 22l51-2m-48 7 43-1m-39 15 12-8 9 3 15-7m-4 0 5-1-1 5M20 52l-7 1-3-32 7-1m70 24 7-1-1-35-69 3',
  experience: 'M13 52h24V41h19V29h20V16h16M13 54l25-1m2-10 17-1m3-11 17-1m3-12 12-1M23 41c12-3 18-16 30-19 10-3 21-10 29-16m-10 2 12-4-1 11',
  research: 'M16 31c9-13 28-21 49-16 19 5 29 14 24 22-6 11-30 13-51 6-17-5-26-12-22-18m9 21c-10-10-2-25 12-34 16-11 37-13 45-2 6 9-7 23-21 32-15 10-30 11-36 4m21-15c1-7 11-8 14-2 4 8-11 12-14 2m43 10 6 2m-3-4-1 8',
  achievements: 'M53 7c11-2 23 7 24 19 1 13-8 23-22 24-13 1-24-9-24-21S39 9 53 7zm0 8 3 9 10 1-8 6 3 9-8-6-8 5 3-9-7-6 10 1zM39 44l-8 14 12-3 4 5 6-11m12-4 8 13-10-3-5 4-3-10m-31-22-10-2m13-5-6-7m62 17 10 1m-12-7 9-6',
  journey: 'M9 13c17-5 28-4 42 4 13-8 25-10 44-6l-2 36c-16-3-29-1-42 7-12-8-25-9-40-6zM51 17v35M18 21c9-2 17-1 26 4m-25 4c7-1 15 0 25 4m-24 4c8-1 15 0 24 5m14-17c9-5 17-6 28-5m-27 13c8-4 16-6 26-5m-25 13c8-4 16-5 26-4',
  contact: 'M15 14l71-2 3 38-74 1zM16 15l34 23 35-24M17 47l22-18m48 19L63 30M12 23H5m4 8H1m9 8H4m87-27 7-4m-5 11 9-3',
}

export function SectionHeading({ id, children, note }: {
  id: SectionId
  children: ReactNode
  note?: string
}) {
  const folio = folios.find((entry) => entry.id === id)
  return (
    <header className={'section-heading pencil-' + folio?.pigment}>
      <div>
        <p className="eyebrow small-caps">Folio {folio?.numeral}</p>
        <h2 id={id + '-title'}>{children}</h2>
      </div>
      <div className="section-annotation">
        {note && <p className="section-note handwriting">{note}</p>}
        <svg className="section-sketch" viewBox="0 0 104 64" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d={marks[id]} strokeWidth="1.45" />
          <path d="M15 60 88 57m-65 5 51-3" strokeWidth=".75" opacity=".48" />
        </svg>
      </div>
    </header>
  )
}
