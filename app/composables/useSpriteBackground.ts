import { BM, type SpriteName } from '~/data/sprites'

const TOKENS = [
  '</>', '{ }', '=>', 'TS', 'JS', 'CSS', 'git', '01', '[ ]', '&&', 'npm', 'bun', '<div>', 'fn()', '404', '++',
  'ref()', 'const',
]
const BITMAPS: SpriteName[] = ['vue', 'nuxt', 'ghost', 'invader', 'heart', 'pad']

interface Drifter {
  img: HTMLCanvasElement
  x: number
  y: number
  vx: number
  vy: number
  a: number
}
interface Star {
  x: number
  y: number
  p: number
}

function bitmapCanvas(rows: string[], color: string, cell: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = (rows[0]?.length ?? 1) * cell
  c.height = rows.length * cell
  const ctx = c.getContext('2d')
  if (!ctx) return c
  ctx.fillStyle = color
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) if (row[i] === '#') ctx.fillRect(i * cell, j * cell, cell, cell)
  })
  return c
}

function textCanvas(text: string, color: string, px: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  if (!ctx) return c
  const font = `${px}px "Press Start 2P", monospace`
  ctx.font = font
  c.width = Math.ceil(ctx.measureText(text).width) + 4
  c.height = px + 8
  ctx.font = font
  ctx.fillStyle = color
  ctx.textBaseline = 'top'
  ctx.fillText(text, 2, 4)
  return c
}

/**
 * Drifting pixel sprites and twinkling stars on a canvas that fills its parent.
 * Runs only while the canvas is near the viewport, and draws one still frame for reduced motion.
 */
export function useSpriteBackground(canvas: Ref<HTMLCanvasElement | null>, dark: boolean) {
  let raf = 0
  let dead = false
  let resizeObserver: ResizeObserver | undefined
  let visibilityObserver: IntersectionObserver | undefined

  onMounted(async () => {
    const cv = canvas.value
    const host = cv?.parentElement
    const ctx = cv?.getContext('2d')
    if (!cv || !host || !ctx) return

    const reduce = prefersReducedMotion()
    await fontsReady()
    if (dead) return

    const color = dark ? '#b8101f' : '#0a0506'
    const alpha = dark ? 0.42 : 0.3
    const library: HTMLCanvasElement[] = []
    for (const name of BITMAPS) {
      library.push(bitmapCanvas(BM[name], color, 4), bitmapCanvas(BM[name], color, 7))
    }
    TOKENS.forEach((t, i) => library.push(textCanvas(t, color, i % 3 ? 16 : 24)))

    let w = 0
    let h = 0
    let drifters: Drifter[] = []
    let stars: Star[] = []
    let visible = false
    let last = 0

    const draw = (dt: number, now: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of drifters) {
        s.y -= s.vy * dt
        s.x += s.vx * dt
        if (s.y < -s.img.height) {
          s.y = h + 10
          s.x = Math.random() * w
        }
        if (s.x < -s.img.width) s.x = w
        else if (s.x > w) s.x = -s.img.width
        ctx.globalAlpha = alpha * s.a
        ctx.drawImage(s.img, Math.round(s.x / 4) * 4, Math.round(s.y / 4) * 4)
      }
      ctx.fillStyle = color
      for (const t of stars) {
        if ((((now / 700 + t.p) | 0) % 3) === 0) continue
        ctx.globalAlpha = alpha * 0.8
        ctx.fillRect(Math.round(t.x / 8) * 8, Math.round(t.y / 8) * 8, 4, 4)
      }
      ctx.globalAlpha = 1
    }

    const seed = () => {
      w = cv.width = Math.max(1, Math.round(host.clientWidth))
      h = cv.height = Math.max(1, Math.round(host.clientHeight))
      const n = Math.max(9, Math.min(30, Math.round((w * h) / 46000)))
      drifters = Array.from({ length: n }, () => ({
        img: library[Math.floor(Math.random() * library.length)]!,
        x: Math.random() * w,
        y: Math.random() * h,
        vy: 7 + Math.random() * 16,
        vx: (Math.random() - 0.5) * 6,
        a: 0.55 + Math.random() * 0.45,
      }))
      stars = Array.from({ length: Math.round(n * 1.6) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        p: Math.random() * 10,
      }))
      draw(0, performance.now())
    }

    const frame = (now: number) => {
      if (!visible || dead) {
        raf = 0
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      draw(dt, now)
      raf = requestAnimationFrame(frame)
    }

    resizeObserver = new ResizeObserver(seed)
    resizeObserver.observe(host)
    visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting
        if (visible && !reduce && !raf) {
          last = performance.now()
          raf = requestAnimationFrame(frame)
        }
      },
      { rootMargin: '120px' },
    )
    visibilityObserver.observe(host)
  })

  onBeforeUnmount(() => {
    dead = true
    cancelAnimationFrame(raf)
    resizeObserver?.disconnect()
    visibilityObserver?.disconnect()
  })
}
