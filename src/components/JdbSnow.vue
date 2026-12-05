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
    y: fromTop ? -8 : Math.random() * height,
    r: 1 + Math.random() * 2,
    vy: 18 + Math.random() * 28,
    vx: -8 + Math.random() * 16,
    o: 0.35 + Math.random() * 0.45,
  }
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
  context.fillStyle = '#fff'
  for (const flake of flakes) {
    flake.y += flake.vy * step
    flake.x += flake.vx * step
    if (flake.y > height + 6) {
      const next = makeFlake(true)
      flake.x = next.x
      flake.y = next.y
      flake.r = next.r
      flake.vy = next.vy
      flake.vx = next.vx
      flake.o = next.o
    }
    context.globalAlpha = flake.o
    context.beginPath()
    context.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
    context.fill()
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
