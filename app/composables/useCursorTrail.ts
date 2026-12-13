interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  size: number
  color: string
}

const PALETTE_DARK = ['#ff2a3d', '#e3182b', '#b8101f', '#7a0a15', '#f7e9e6']
const PALETTE_CHERRY = ['#ff2a3d', '#e3182b', '#0a0506', '#0a0506', '#f7e9e6']
const MAX_SPARKS = 320

/** Snapped pixel squares that follow the pointer and burst on click. The loop only runs while sparks exist. */
export function useCursorTrail(canvas: Ref<HTMLCanvasElement | null>) {
  let raf = 0
  let cleanup: (() => void) | undefined

  onMounted(() => {
    const cv = canvas.value
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx || prefersReducedMotion()) return

    const sparks: Spark[] = []
    let lastX = -99
    let lastY = -99
    let lastTime = 0

    const resize = () => {
      cv.width = window.innerWidth
      cv.height = window.innerHeight
    }

    const paletteAt = (x: number, y: number) => {
      const band = document.elementFromPoint(x, y)?.closest('.band')
      return band?.classList.contains('cherry') ? PALETTE_CHERRY : PALETTE_DARK
    }

    const spawn = (x: number, y: number, count: number, burst: boolean) => {
      const palette = paletteAt(x, y)
      for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = burst ? 40 + Math.random() * 160 : 10 + Math.random() * 40
        sparks.push({
          x: x + (burst ? 0 : (Math.random() - 0.5) * 14),
          y: y + (burst ? 0 : (Math.random() - 0.5) * 14),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 30 : 0),
          life: 0,
          max: (burst ? 700 : 420) + Math.random() * 400,
          size: Math.random() < 0.2 ? 12 : 6,
          color: palette[Math.floor(Math.random() * palette.length)]!,
        })
      }
      if (!raf) {
        lastTime = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(50, now - lastTime)
      lastTime = now
      ctx.clearRect(0, 0, cv.width, cv.height)
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]!
        p.life += dt
        if (p.life >= p.max) {
          sparks.splice(i, 1)
          continue
        }
        p.vy += (160 * dt) / 1000
        p.x += (p.vx * dt) / 1000
        p.y += (p.vy * dt) / 1000
        const t = p.life / p.max
        ctx.globalAlpha = t < 0.5 ? 1 : t < 0.8 ? 0.65 : 0.3
        ctx.fillStyle = p.color
        ctx.fillRect(Math.floor(p.x / p.size) * p.size, Math.floor(p.y / p.size) * p.size, p.size, p.size)
      }
      ctx.globalAlpha = 1
      raf = sparks.length ? requestAnimationFrame(frame) : 0
      if (!raf) ctx.clearRect(0, 0, cv.width, cv.height)
    }

    const onMove = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 9) return
      lastX = e.clientX
      lastY = e.clientY
      spawn(lastX, lastY, 2, false)
    }
    const onDown = (e: PointerEvent) => spawn(e.clientX, e.clientY, 22, true)

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    cleanup = () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    cleanup?.()
  })
}
