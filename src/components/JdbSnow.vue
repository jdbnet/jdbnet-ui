<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps({
  storageKey: { type: String, default: 'jdbnet-ui:snow' },
})

const canvas = ref(null)
let frame = 0
let flakes = []
let width = 0
let height = 0
let running = false

function enabled() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (localStorage.getItem(props.storageKey) === 'off') return false
  } catch {
    // If storage is blocked, keep the seasonal default.
  }
  const now = new Date()
  return now.getMonth() === 11
}

function makeFlake(fromTop) {
  return {
    x: Math.random() * width,
    y: fromTop ? -12 : Math.random() * height,
    r: 1 + Math.random() * 2,
    vy: 18 + Math.random() * 28,
    vx: -8 + Math.random() * 16,
    o: 0.35 + Math.random() * 0.45,
    rot: Math.random() * Math.PI * 2,
    dr: -0.4 + Math.random() * 0.8,
  }
}

function drawSnowflake(context, x, y, size, rotation) {
  context.save()
  context.translate(x, y)
  context.rotate(rotation)
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.lineWidth = Math.max(0.45, size * 0.38)
  const arm = size * 2.75
  const branchAt = arm * 0.55
  const branchLen = arm * 0.34
  for (let i = 0; i < 6; i++) {
    context.beginPath()
    context.moveTo(0, 0)
    context.lineTo(0, -arm)
    context.moveTo(0, -branchAt)
    context.lineTo(branchLen * 0.5, -(branchAt + branchLen * 0.38))
    context.moveTo(0, -branchAt)
    context.lineTo(-branchLen * 0.5, -(branchAt + branchLen * 0.38))
    context.stroke()
    context.rotate(Math.PI / 3)
  }
  context.restore()
}

function resize() {
  const node = canvas.value
  if (!node) return
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  node.width = Math.floor(width * ratio)
  node.height = Math.floor(height * ratio)
  node.style.width = `${width}px`
  node.style.height = `${height}px`
  const context = node.getContext('2d')
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  const count = Math.min(48, Math.max(16, Math.round(width / 32)))
  flakes = Array.from({ length: count }, () => makeFlake(false))
}

function draw(time) {
  if (!running) return
  const node = canvas.value
  if (!node) return
  const context = node.getContext('2d')
  const step = Math.min((time - (draw.last || time)) / 1000, 0.05)
  draw.last = time
  context.clearRect(0, 0, width, height)
  context.strokeStyle = '#fff'
  for (const flake of flakes) {
    flake.y += flake.vy * step
    flake.x += flake.vx * step
    flake.rot += flake.dr * step
    if (flake.y > height + 12) {
      const next = makeFlake(true)
      flake.x = next.x
      flake.y = next.y
      flake.r = next.r
      flake.vy = next.vy
      flake.vx = next.vx
      flake.o = next.o
      flake.rot = next.rot
      flake.dr = next.dr
    }
    context.globalAlpha = flake.o
    drawSnowflake(context, flake.x, flake.y, flake.r, flake.rot)
  }
  context.globalAlpha = 1
  frame = window.requestAnimationFrame(draw)
}

function start() {
  if (running || document.visibilityState === 'hidden') return
  running = true
  draw.last = 0
  frame = window.requestAnimationFrame(draw)
}

function stop() {
  running = false
  if (frame) window.cancelAnimationFrame(frame)
  frame = 0
}

function onVisibility() {
  if (document.visibilityState === 'hidden') stop()
  else start()
}

onMounted(() => {
  if (!enabled()) return
  resize()
  window.addEventListener('resize', resize)
  document.addEventListener('visibilitychange', onVisibility)
  start()
})

onBeforeUnmount(() => {
  stop()
  window.removeEventListener('resize', resize)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="jdb-snow" aria-hidden="true" />
</template>
