<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const canvasRef = ref(null)
let raf = 0
const petals = []

function random(min, max) {
  return Math.random() * (max - min) + min
}

class Petal {
  constructor(w, h) {
    this.reset(w, h, true)
  }
  reset(w, h, initial = false) {
    this.x = random(0, w)
    this.y = initial ? random(-h, h) : -random(20, h * 0.4)
    this.z = random(0.3, 1.2)
    this.r = random(4, 11) * this.z
    this.rot = random(0, Math.PI * 2)
    this.spin = random(-0.02, 0.02)
    this.vx = random(-0.35, 0.35)
    this.vy = random(0.6, 1.8) * (0.6 + this.z * 0.5)
    this.hue = random(320, 350)
  }
  step(w, h) {
    this.x += this.vx + Math.sin(this.y * 0.01) * 0.15
    this.y += this.vy
    this.rot += this.spin
    if (this.y > h + 40) this.reset(w, h)
    if (this.x < -30) this.x = w + 20
    if (this.x > w + 30) this.x = -20
  }
  draw(ctx) {
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rot)
    ctx.scale(this.z, this.z)
    const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, this.r)
    grd.addColorStop(0, `hsla(${this.hue}, 90%, 82%, 0.95)`)
    grd.addColorStop(0.55, `hsla(${this.hue}, 85%, 70%, 0.35)`)
    grd.addColorStop(1, `hsla(${this.hue}, 80%, 55%, 0)`)
    ctx.fillStyle = grd
    ctx.beginPath()
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
      const x = Math.cos(a) * this.r
      const y = Math.sin(a) * this.r * 0.55
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }
}

function resize(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const { clientWidth: w, clientHeight: h } = canvas
  canvas.width = w * dpr
  canvas.height = h * dpr
  const ctx = canvas.getContext('2d')
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { w, h, ctx }
}

let cleanup = () => {}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  let { w, h, ctx } = resize(canvas)
  const count = Math.floor((w * h) / 22000)
  for (let i = 0; i < count; i++) petals.push(new Petal(w, h))

  const onResize = () => {
    ;({ w, h, ctx } = resize(canvas))
  }
  window.addEventListener('resize', onResize)

  const loop = () => {
    ctx.clearRect(0, 0, w, h)
    for (const p of petals) {
      p.step(w, h)
      p.draw(ctx)
    }
    raf = requestAnimationFrame(loop)
  }
  loop()

  cleanup = () => {
    window.removeEventListener('resize', onResize)
    cancelAnimationFrame(raf)
  }
})

onUnmounted(() => cleanup())
</script>

<template>
  <canvas
    ref="canvasRef"
    class="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-70"
    aria-hidden="true"
  />
</template>
