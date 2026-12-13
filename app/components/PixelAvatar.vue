<script setup lang="ts">
import { AVATAR_GRID } from '~/data/avatar'

interface Particle {
  hx: number
  hy: number
  x: number
  y: number
  vx: number
  vy: number
}

const DEFAULT_MESSAGE = 'Move over me. Click to shatter.'
const CELL = 8
const RADIUS = 72

const canvas = ref<HTMLCanvasElement | null>(null)
const message = ref(DEFAULT_MESSAGE)
let messageTimer: ReturnType<typeof setTimeout> | undefined
let raf = 0
let visibility: IntersectionObserver | undefined

function say(text: string, ms: number) {
  message.value = text
  clearTimeout(messageTimer)
  messageTimer = setTimeout(() => {
    message.value = DEFAULT_MESSAGE
  }, ms)
}

onMounted(() => {
  const cv = canvas.value
  const ctx = cv?.getContext('2d')
  if (!cv || !ctx) return

  const size = AVATAR_GRID.length * CELL
  cv.width = size
  cv.height = size
  ctx.imageSmoothingEnabled = false

  // Every black cell becomes a particle that springs back to its home position.
  const particles: Particle[] = []
  AVATAR_GRID.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] === '#') particles.push({ hx: i * CELL, hy: j * CELL, x: i * CELL, y: j * CELL, vx: 0, vy: 0 })
    }
  })

  let pointerX = -999
  let pointerY = -999
  let visible = true
  let last = performance.now()
  let greeted = false

  const track = (e: PointerEvent) => {
    const r = cv.getBoundingClientRect()
    pointerX = ((e.clientX - r.left) * cv.width) / r.width
    pointerY = ((e.clientY - r.top) * cv.height) / r.height
  }

  cv.addEventListener('pointermove', track)
  cv.addEventListener('pointerleave', () => {
    pointerX = pointerY = -999
  })
  cv.addEventListener('pointerenter', () => {
    if (greeted) return
    greeted = true
    say('Hey, watch the pixels!', 1800)
  })
  cv.addEventListener('pointerdown', (e) => {
    track(e)
    for (const p of particles) {
      const angle = Math.atan2(p.y - pointerY, p.x - pointerX) + (Math.random() - 0.5) * 1.2
      const speed = 10 + Math.random() * 18
      p.vx += Math.cos(angle) * speed
      p.vy += Math.sin(angle) * speed - 4
    }
    say('Ouch! Rebuilding...', 1800)
  })

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame)
    if (!visible) {
      last = now
      return
    }
    const k = Math.min(2, (now - last) / 16.67)
    last = now
    const damping = Math.pow(0.8, k)

    ctx.fillStyle = '#8f0c19'
    ctx.fillRect(0, 0, size, size)
    ctx.fillStyle = '#0a0506'
    for (const p of particles) {
      const dx = p.x - pointerX
      const dy = p.y - pointerY
      const d2 = dx * dx + dy * dy
      if (d2 < RADIUS * RADIUS) {
        const d = Math.sqrt(d2) || 1
        const push = Math.pow(1 - d / RADIUS, 2) * 15 * k
        p.vx += (dx / d) * push
        p.vy += (dy / d) * push
      }
      p.vx = (p.vx + (p.hx - p.x) * 0.07 * k) * damping
      p.vy = (p.vy + (p.hy - p.y) * 0.07 * k) * damping
      p.x += p.vx * k
      p.y += p.vy * k
      ctx.fillRect(Math.round(p.x / 4) * 4, Math.round(p.y / 4) * 4, CELL, CELL)
    }
  }

  visibility = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
  }, { rootMargin: '80px' })
  visibility.observe(cv)
  raf = requestAnimationFrame(frame)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearTimeout(messageTimer)
  visibility?.disconnect()
})
</script>

<template>
  <div class="avatar px">
    <div class="av-top"><span>Zyad Wael</span><span class="dot" aria-hidden="true" /></div>
    <div class="av-screen">
      <canvas
        ref="canvas"
        role="img"
        aria-label="Pixel art portrait of Zyad wearing round sunglasses. The pixels scatter when you move the pointer over them."
      />
    </div>
    <div class="av-bot" aria-live="polite">{{ message }}</div>
  </div>
</template>
