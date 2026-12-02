<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal.js'
const { el, revealStyle } = useScrollReveal()

const skills = [
  // Development
  { src: '/assets/html.svg',              label: 'HTML5' },
  { src: '/assets/js.svg',                label: 'JavaScript' },
  { src: '/assets/skills/typescript.svg', label: 'TypeScript', learning: true },
  { src: '/assets/skills/vuedotjs.svg',   label: 'Vue' },
  { src: '/assets/skills/tailwindcss.svg', label: 'Tailwind CSS' },
  { src: '/assets/skills/php.svg',        label: 'PHP', learning: true },
  { src: '/assets/skills/wordpress.svg',  label: 'WordPress', learning: true },
  { src: '/assets/skills/github.svg',     label: 'Git & GitHub' },
  { src: '/assets/skills/appwrite-logo.svg',   label: 'Appwrite', learning: true },
  { src: '/assets/skills/claude-logo.svg',     label: 'Claude' },
  // Design
  { src: '/assets/figma.svg', label: 'Figma', wide: true },
  { src: '/assets/ps.svg',    label: 'Photoshop' },
  { src: '/assets/ai.svg',    label: 'Illustrator' },
  { src: '/assets/id.svg',    label: 'InDesign' },
  { src: '/assets/pr.svg',    label: 'Premiere' },
  { src: '/assets/skills/canva.svg', label: 'Canva' },
]
</script>

<template>
  <section
    ref="el"
    id="skills"
    class="scroll-mt-12 flex flex-col relative overflow-hidden"
  >
    <div class="relative flex-1 flex flex-col items-center justify-center px-4 md:px-8 pt-16 pb-24 gap-12 md:gap-16">

      <h2
        class="skills-title font-bold text-center text-black dark:text-white"
        :style="revealStyle(0)"
      >
        my skills
      </h2>

      <div class="flex flex-wrap justify-center gap-3 max-w-[1200px]">
        <div
          v-for="(skill, i) in skills"
          :key="skill.label"
          class="skill-card group relative flex flex-col items-center justify-center gap-2 w-[104px] py-4 rounded-xl
                 border border-black/10 dark:border-white/10
                 bg-black/[0.02] dark:bg-white/[0.03]
                 hover:border-[#ea2490]/40 hover:bg-[#ea2490]/5
                 transition-all duration-200 cursor-default"
          :style="revealStyle(i * 80)"
        >
          <span
            v-if="skill.learning"
            class="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[#ea2490] px-2 py-0.5 text-[9px] font-medium uppercase tracking-wide text-white opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
          >
            learning now
          </span>
          <img
            class="skill-icon"
            :src="skill.src"
            :alt="skill.label"
            :class="skill.wide ? 'max-h-9 max-w-9 w-auto h-auto' : 'w-9 h-9 object-contain'"
          >
          <span class="text-[12px] font-light text-black/70 dark:text-white/70 text-center leading-tight">{{ skill.label }}</span>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.skill-card:hover .skill-icon {
  animation: skill-bounce 0.9s ease-in-out;
}

@keyframes skill-bounce {
  0%   { transform: translateY(0) rotate(0deg); }
  40%  { transform: translateY(-4px) rotate(-2deg); }
  70%  { transform: translateY(0) rotate(1deg); }
  100% { transform: translateY(0) rotate(0deg); }
}

@media (prefers-reduced-motion: reduce) {
  .skill-card:hover .skill-icon { animation: none; }
}

.skills-title {
  font-size: clamp(64px, 8vw, 128px);
  line-height: 1.05;
}
</style>
