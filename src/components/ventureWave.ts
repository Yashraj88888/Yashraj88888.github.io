const KNOTS = [
  { x: 50, y: 29 },
  { x: 150, y: 15 },
  { x: 250, y: 40 },
  { x: 350, y: 20 },
  { x: 450, y: 42 },
  { x: 550, y: 18 },
] as const

function buildWavePath(offsets: readonly number[], yShift = 0, handleOffset = 44) {
  let d = `M${KNOTS[0].x} ${(KNOTS[0].y + offsets[0] + yShift).toFixed(2)}`
  for (let i = 0; i < KNOTS.length - 1; i++) {
    const a = KNOTS[i]
    const b = KNOTS[i + 1]
    const ya = a.y + offsets[i] + yShift
    const yb = b.y + offsets[i + 1] + yShift
    d += ` C${a.x + handleOffset} ${ya.toFixed(2)} ${b.x - handleOffset} ${yb.toFixed(2)} ${b.x} ${yb.toFixed(2)}`
  }
  return d
}

export function attachVentureWave(track: HTMLElement): () => void {
  const line = track.querySelector<SVGSVGElement>('.venture-line')
  const paths = line ? Array.from(line.querySelectorAll<SVGPathElement>('path')) : []
  const items = Array.from(track.querySelectorAll<HTMLElement>('.venture-timeline > li'))
  if (paths.length < 2 || items.length !== KNOTS.length) return () => {}

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const current = new Array<number>(KNOTS.length).fill(0)
  const target = new Array<number>(KNOTS.length).fill(0)
  const velocity = new Array<number>(KNOTS.length).fill(0)
  let frame = 0

  const render = () => {
    paths[0].setAttribute('d', buildWavePath(current, 0, 45))
    paths[1].setAttribute('d', buildWavePath(current, 1.8, 42))

    for (let i = 0; i < items.length; i++) {
      const dy = current[i]
      const strength = Math.max(0, Math.min(1, -dy / 14))
      const item = items[i]
      item.style.setProperty('--wave-y', `${dy.toFixed(2)}px`)
      item.style.setProperty('--wave-scale', (1 + strength * 0.055).toFixed(4))
      item.style.setProperty('--dot-scale', (1 + strength * 0.45).toFixed(3))
      item.style.setProperty('--dot-fill', strength.toFixed(3))
      item.style.zIndex = strength > 0.45 ? '2' : strength > 0.1 ? '1' : ''
    }
  }

  const tick = () => {
    frame = 0
    let moving = false
    for (let i = 0; i < KNOTS.length; i++) {
      const force = (target[i] - current[i]) * 0.15
      velocity[i] = (velocity[i] + force) * 0.7
      current[i] += velocity[i]
      if (Math.abs(target[i] - current[i]) > 0.02 || Math.abs(velocity[i]) > 0.02) {
        moving = true
      } else {
        current[i] = target[i]
        velocity[i] = 0
      }
    }
    render()
    if (moving) frame = requestAnimationFrame(tick)
  }

  const ensureTick = () => {
    if (frame === 0) frame = requestAnimationFrame(tick)
  }

  const setWaveAt = (svgX: number) => {
    for (let i = 0; i < KNOTS.length; i++) {
      const u = (KNOTS[i].x - svgX) / 132
      target[i] = -14 * Math.exp(-u * u) * Math.cos(u * 0.92)
    }
    ensureTick()
  }

  const resetWave = () => {
    target.fill(0)
    ensureTick()
  }

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || motion.matches) return
    const rect = track.getBoundingClientRect()
    if (rect.width <= 0) return
    const svgX = ((event.clientX - rect.left) / rect.width) * 600
    setWaveAt(Math.max(0, Math.min(600, svgX)))
  }

  const onPointerLeave = () => resetWave()

  const onMotionChange = () => {
    if (!motion.matches) return
    if (frame !== 0) {
      cancelAnimationFrame(frame)
      frame = 0
    }
    target.fill(0)
    current.fill(0)
    velocity.fill(0)
    render()
  }

  track.addEventListener('pointermove', onPointerMove, { passive: true })
  track.addEventListener('pointerleave', onPointerLeave)
  motion.addEventListener('change', onMotionChange)

  return () => {
    if (frame !== 0) cancelAnimationFrame(frame)
    track.removeEventListener('pointermove', onPointerMove)
    track.removeEventListener('pointerleave', onPointerLeave)
    motion.removeEventListener('change', onMotionChange)
  }
}
