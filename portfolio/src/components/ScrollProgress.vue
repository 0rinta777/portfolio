<script setup>
// Thin pink bar at the very top that fills up as you scroll down the page
import { ref, onMounted, onUnmounted } from 'vue'

const progress = ref(0)
let frame = null

function update() {
  frame = null
  const scrollable = document.documentElement.scrollHeight - window.innerHeight
  progress.value = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0
}

function onScroll() {
  if (frame === null) frame = requestAnimationFrame(update)
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame !== null) cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none" aria-hidden="true">
    <div
      class="h-full w-full origin-left bg-[#ea2490] shadow-[0_0_8px_rgba(234,36,144,0.8)]"
      :style="{ transform: `scaleX(${progress})` }"
    ></div>
  </div>
</template>
