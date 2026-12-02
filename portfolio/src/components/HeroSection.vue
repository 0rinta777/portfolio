<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal.js'
const { el, revealStyle } = useScrollReveal()

// Typing text under the heading: types out once, then stays
const fullText = 'multimedia design student'
const typed = ref('')
let timer = null

onMounted(() => {
  // People who turn on "reduce motion" see the full text straight away
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.value = fullText
    return
  }

  let i = 0
  function tick() {
    i++
    typed.value = fullText.slice(0, i)
    if (i < fullText.length) timer = setTimeout(tick, 75)
  }

  // Wait for the heading to fade in first
  timer = setTimeout(tick, 900)
})

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <section
    ref="el"
    id="hero"
    class="min-h-screen flex flex-col justify-center items-center relative pt-[80px] px-6 md:px-0"
  >
    <div class="flex-1 flex flex-col items-center justify-center w-full gap-6 md:gap-10">
      <h1
        class="hero-title text-center font-bold leading-tight text-black dark:text-white"
        :style="revealStyle(0)"
      >
        welcome to <br>
        my <span class="text-[#ea2490]">portfolio.</span>
      </h1>

      <p
        class="hero-sub text-center font-light text-black/80 dark:text-white/80"
        :style="revealStyle(150)"
      >
        i'm orinta, a <span class="text-[#ea2490]">{{ typed }}</span><span class="caret" aria-hidden="true"></span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero-title {
  font-size: clamp(80px, 11vw, 160px);
  line-height: 1.05;
}

.hero-sub {
  font-size: clamp(18px, 2.2vw, 34px);
  min-height: 1.5em;
}

.caret {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-left: 4px;
  vertical-align: -0.12em;
  background: #ea2490;
  animation: caret-blink 1s steps(1) infinite;
}

@keyframes caret-blink {
  50% { opacity: 0; }
}

@media (max-width: 767px) {
  .hero-title {
    font-size: clamp(36px, 10vw, 56px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .caret { animation: none; }
}
</style>
