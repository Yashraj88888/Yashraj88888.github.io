import { useEffect, useRef } from 'react'

type Point = readonly [number, number]
type Stroke = { from: Point; handle: Point; approach: Point; end: Point }

// Each point is a fraction across and down its section.
const bends: Record<string, readonly Point[]> = {
  experience: [[.72, .22], [.60, .75]],
  work: [[.53, .12], [.33, .43], [.75, .69], [.61, .9]],
  research: [[.61, .29], [.35, .73]],
  extracurriculars: [[.28, .24], [.55, .77]],
  publications: [[.70, .35], [.39, .81]],
  achievements: [[.42, .25], [.76, .58], [.57, .88]],
  skills: [[.41, .42], [.60, .80]],
  education: [[.71, .54]],
  coursework: [[.32, .26], [.46, .74]],
  journey: [[.67, .35], [.76, .63], [.52, .88]],
  contact: [[.36, .3], [.49, .61], [.62, .92]],
}

function drawTrail(points: Point[], width: number): Stroke[] {
  const slopes = points.map(([x, y], index) => {
    const before = points[index - 1] ?? points[index]
    const after = points[index + 1] ?? points[index]
    const slope = (after[0] - before[0]) / (after[1] - before[1])
    const limit = 3 * Math.min(x - 8, width - x - 8) / Math.max(y - before[1], after[1] - y)
    return Math.max(-limit, Math.min(limit, slope))
  })
  // Even vertical spacing of the control points makes scroll position linear in each curve.
  return points.slice(1).map((end, index) => {
    const from = points[index]
    const step = (end[1] - from[1]) / 3
    return {
      from,
      handle: [from[0] + slopes[index] * step, from[1] + step],
      approach: [end[0] - slopes[index + 1] * step, end[1] - step],
      end,
    }
  })
}

function interpolate(t: number, a: number, b: number, c: number, d: number) {
  const s = 1 - t
  return s ** 3 * a + 3 * s ** 2 * t * b + 3 * s * t ** 2 * c + t ** 3 * d
}

function tangent(t: number, a: number, b: number, c: number, d: number) {
  const s = 1 - t
  return s * s * (b - a) + 2 * s * t * (c - b) + t * t * (d - c)
}

export function ScrollPencilPath() {
  const surface = useRef<SVGSVGElement>(null)
  const trail = useRef<SVGPathElement>(null)
  const echo = useRef<SVGPathElement>(null)
  const tip = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const sketch = surface.current
    const pencil = tip.current
    const main = sketch?.closest('main')
    const pages = main?.querySelector<HTMLElement>('.folio-pages')
    const portrait = main?.querySelector<HTMLElement>('.portrait-art')
    if (!sketch || !pencil || !main || !pages || !portrait) return
    const sections = Array.from(pages.querySelectorAll<HTMLElement>(':scope > .folio-section'))

    const media = window.matchMedia('(prefers-reduced-motion: no-preference)')
    let frame = 0
    let layoutChanged = true
    let documentTop = 0
    let viewportHeight = 1
    let scrollEnd = 0
    let eyeLine = 0
    let beginOffset = 0
    let settleDistance = 1
    let strokes: Stroke[] = []

    const place = () => {
      if (strokes.length === 0) return
      const scroll = Math.max(0, window.scrollY)
      const offset = Math.max(0, scroll - documentTop)
      const readingLine = eyeLine + beginOffset * Math.exp(-offset / settleDistance)
      const nearFooter = Math.max(0, 1 - (scrollEnd - scroll) / viewportHeight)
      const readingY = offset + readingLine + viewportHeight * .48 * nearFooter ** 2
      const { from, handle, approach, end } = strokes.find(({ end }) => end[1] >= readingY) ?? strokes[strokes.length - 1]
      const y = Math.max(from[1], Math.min(end[1], readingY))
      const t = (y - from[1]) / (end[1] - from[1])
      const x = interpolate(t, from[0], handle[0], approach[0], end[0])
      const dx = tangent(t, from[0], handle[0], approach[0], end[0])
      const dy = handle[1] - from[1]
      const angle = Math.atan2(dy, dx) * 180 / Math.PI
      pencil.style.transform = `translate3d(${x}px,${y}px,0) rotate(${angle}deg)`
    }

    function schedule() {
      if (frame !== 0) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (layoutChanged) measure()
        place()
      })
    }

    function scheduleMeasure() {
      layoutChanged = true
      schedule()
    }

    const measure = () => {
      layoutChanged = false
      const sheet = main.getBoundingClientRect()
      const content = pages.getBoundingClientRect()
      const image = portrait.getBoundingClientRect()
      const compact = window.innerWidth < 768
      const start: Point = [image.left - sheet.left + image.width * (compact ? .08 : .87), image.bottom - sheet.top + 12]
      const firstBend: Point = [start[0] + image.width * (compact ? .18 : -.18), start[1] + Math.min(64, image.width * .16)]
      const points: Point[] = sections.flatMap((section) => {
        const bounds = section.getBoundingClientRect()
        return (bends[section.id] ?? []).map(([x, y]): Point => [
          content.left - sheet.left + content.width * x,
          bounds.top - sheet.top + bounds.height * y,
        ])
      })
      const route = [start, firstBend, ...points.filter((point) => point[1] > firstBend[1] + 16)]
      if (route.length < 2) return

      documentTop = sheet.top + window.scrollY
      viewportHeight = window.innerHeight
      scrollEnd = document.documentElement.scrollHeight - viewportHeight
      eyeLine = viewportHeight * .53
      beginOffset = start[1] - eyeLine
      settleDistance = Math.max(viewportHeight * .75, Math.abs(beginOffset) * 1.5)
      strokes = drawTrail(route, sheet.width)
      const path = 'M' + start.map((value) => value.toFixed(2)).join(' ') + strokes
        .map(({ handle, approach, end }) => ' C' + [...handle, ...approach, ...end].map((value) => value.toFixed(2)).join(' ')).join('')
      sketch.setAttribute('viewBox', `0 0 ${sheet.width} ${sheet.height}`)
      trail.current?.setAttribute('d', path)
      echo.current?.setAttribute('d', path)
      pencil.style.opacity = '.88'
    }

    const observer = new ResizeObserver(scheduleMeasure)
    function stop() {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', scheduleMeasure)
      cancelAnimationFrame(frame)
      frame = 0
    }

    const sync = () => {
      stop()
      if (!media.matches) return
      observer.observe(main)
      observer.observe(pages)
      observer.observe(portrait)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', scheduleMeasure, { passive: true })
      scheduleMeasure()
    }

    media.addEventListener('change', sync)
    sync()
    return () => {
      stop()
      media.removeEventListener('change', sync)
    }
  }, [])

  return (
    <div className="scroll-pencil-layer" aria-hidden="true">
      <svg ref={surface} className="scroll-pencil-path" preserveAspectRatio="none">
        <path ref={trail} fill="none" stroke="#546b90" strokeOpacity=".38" vectorEffect="non-scaling-stroke" />
        <path ref={echo} transform="translate(1.4 -.9)" fill="none" stroke="#a04739" strokeOpacity=".22" strokeDasharray="13 3 5 2 27 2" vectorEffect="non-scaling-stroke" />
      </svg>
      <svg ref={tip} className="scroll-pencil-tip" viewBox="-96 -96 192 192">
        <defs>
          <linearGradient id="fp-barrel" x1="0" y1="-1" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c2624" />
            <stop offset="35%" stopColor="#5c3932" />
            <stop offset="68%" stopColor="#2f1d1b" />
            <stop offset="100%" stopColor="#1e1312" />
          </linearGradient>
          <linearGradient id="fp-gold" x1="0" y1="-1" x2="0" y2="1">
            <stop offset="0%" stopColor="#eed084" />
            <stop offset="45%" stopColor="#cc9d43" />
            <stop offset="100%" stopColor="#8d6522" />
          </linearGradient>
        </defs>
        {/* Vintage gold nib */}
        <path d="M0 0 C-5 -1.4 -10 -4.8 -14.5 -4.4 L-20 -3.4 L-20 3.4 L-14.5 4.4 C-10 4.8 -5 1.4 0 0 Z" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".65" strokeLinejoin="round" />
        <path d="M-20 0 L-14.5 4.4 C-10 4.8 -5 1.4 0 0 Z" fill="#8b6220" opacity=".28" />
        {/* Iridium tipping & ink slit */}
        <path d="M0 0 C-2 -.7 -3.4 -1.1 -4.4 -.9 L-4.4 .9 C-3.4 1.1 -2 .7 0 0 Z" fill="#2c2d35" />
        <path d="M-1.5 0 L-11.2 0" stroke="#231b12" strokeWidth=".65" strokeLinecap="round" />
        <circle cx="-11.6" cy="0" r="1.25" fill="#231b12" />
        <path d="M-14 -2.2 Q-16.5 -1.2 -18.2 -2 M-14 2.2 Q-16.5 1.2 -18.2 2" fill="none" stroke="#6c4d1a" strokeWidth=".45" />
        {/* Ebonite feed collar & grip section */}
        <path d="M-20 -3.6 L-22 -3.9 L-22 3.9 L-20 3.6 Z" fill="#26252b" stroke="#1a181c" strokeWidth=".5" />
        <path d="M-22 -3.9 C-26.5 -4.6 -30.5 -5.3 -34 -5.3 L-34 5.3 C-30.5 5.3 -26.5 4.6 -22 3.9 Z" fill="#242228" stroke="#18161b" strokeWidth=".6" />
        <path d="M-23.5 -2.1 C-27 -2.6 -30.5 -3 -33 -3" fill="none" stroke="#5b5763" strokeWidth=".65" opacity=".55" />
        {/* Gold barrel ring */}
        <rect x="-36.8" y="-5.55" width="2.8" height="11.1" rx=".6" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".55" />
        {/* Vintage tortoiseshell/mahogany barrel */}
        <path d="M-36.8 -5.45 L-79 -4.7 C-80.5 -4.7 -81.5 -4.2 -82 -3.7 L-82 3.7 C-81.5 4.2 -80.5 4.7 -79 4.7 L-36.8 5.45 Z" fill="url(#fp-barrel)" stroke="#231614" strokeWidth=".65" />
        <path d="M-39 -2.3 L-78 -2" stroke="#9e6d5c" strokeWidth=".8" opacity=".42" strokeLinecap="round" />
        {/* Blind cap threads / double gold band */}
        <rect x="-80.5" y="-4.7" width="1.6" height="9.4" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".45" />
        <rect x="-83.2" y="-4.4" width="1.4" height="8.8" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".45" />
        {/* Rounded vintage blind cap & finial */}
        <path d="M-83.2 -4.2 L-88.5 -3.7 C-91.8 -3.3 -93.5 -1.8 -93.5 0 C-93.5 1.8 -91.8 3.3 -88.5 3.7 L-83.2 4.2 Z" fill="url(#fp-barrel)" stroke="#231614" strokeWidth=".6" />
        <path d="M-91.2 -2.6 C-92.8 -1.8 -93.5 -1 -93.5 0 C-93.5 1 -92.8 1.8 -91.2 2.6 Z" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".45" />
        {/* Classic vintage pocket clip */}
        <path d="M-87.5 -3.8 L-87.5 -6.2 L-64 -5.8 C-62.2 -5.8 -61 -5.2 -60.5 -4.6 L-63.5 -4.5 L-86 -4.8 Z" fill="url(#fp-gold)" stroke="#3b2d1a" strokeWidth=".5" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
