<script setup>
// Pink sparkle trail that follows the mouse, plus a little burst on click.
// Desktop only (mouse/trackpad), and switched off for "reduce motion".
import { onMounted, onUnmounted } from 'vue'

const STAR = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="#ea2490" d="M12 0C12.6 6.6 17.4 11.4 24 12C17.4 12.6 12.6 17.4 12 24C11.4 17.4 6.6 12.6 0 12C6.6 11.4 11.4 6.6 12 0Z"/></svg>'
const MAX_SPARKLES = 40

let layer = null
let active = 0
let lastX = 0
let lastY = 0
let lastTime = 0

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function spawn(x, y, { size, dx, dy, duration }) {
  if (!layer || active >= MAX_SPARKLES) return
  const s = document.createElement('span')
  s.className = 'sparkle'
  s.innerHTML = STAR
  s.style.left = x + 'px'
  s.style.top = y + 'px'
  s.style.width = size + 'px'
  s.style.height = size + 'px'
  s.style.setProperty('--dx', dx + 'px')
  s.style.setProperty('--dy', dy + 'px')
  s.style.setProperty('--rot', rand(-120, 120) + 'deg')
  s.style.animationDuration = duration + 'ms'
  active++
  s.addEventListener('animationend', () => {
    s.remove()
    active--
  })
  layer.appendChild(s)
}

function onMove(e) {
  const now = performance.now()
  const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY)
  if (dist < 22 || now - lastTime < 40) return
  lastX = e.clientX
  lastY = e.clientY
  lastTime = now
  spawn(e.clientX + rand(-6, 6), e.clientY + rand(-6, 6), {
    size: rand(10, 16),
    dx: rand(-12, 12),
    dy: rand(8, 26),
    duration: rand(600, 900),
  })
}

function onClick(e) {
  const count = 8
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + rand(-0.2, 0.2)
    const dist = rand(28, 52)
    spawn(e.clientX, e.clientY, {
      size: rand(12, 20),
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      duration: rand(550, 750),
    })
  }
}

let enabled = false

onMounted(() => {
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!finePointer || reduceMotion) return

  enabled = true
  layer = document.createElement('div')
  layer.className = 'sparkle-layer'
  layer.setAttribute('aria-hidden', 'true')
  document.body.appendChild(layer)
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('click', onClick)
})

onUnmounted(() => {
  if (!enabled) return
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('click', onClick)
  layer?.remove()
  layer = null
})
</script>

<template>
  <span class="hidden"></span>
</template>

<style>
/* Not scoped: the sparkles are created with plain JavaScript */
.sparkle-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  overflow: hidden;
}

.sparkle {
  position: absolute;
  display: block;
  pointer-events: none;
  transform: translate(-50%, -50%);
  animation-name: sparkle-fade;
  animation-timing-function: ease-out;
  animation-fill-mode: forwards;
  filter: drop-shadow(0 0 4px rgba(234, 36, 144, 0.6));
}

@keyframes sparkle-fade {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.5) rotate(0deg);
  }
  25% {
    opacity: 1;
    transform: translate(calc(-50% + var(--dx) * 0.4), calc(-50% + var(--dy) * 0.4)) scale(1.1) rotate(calc(var(--rot) * 0.3));
  }
  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0) rotate(var(--rot));
  }
}
</style>
