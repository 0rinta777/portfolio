<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal.js'
const { el, revealStyle } = useScrollReveal()
</script>

<template>
  <section
    ref="el"
    class="min-h-screen flex flex-col relative overflow-hidden"
  >
    <div class="flex-1 flex flex-col lg:flex-row items-center px-6 md:px-[122px] py-12 md:py-20 gap-10 lg:gap-16">

      <!-- Left content -->
      <div id="about" class="scroll-mt-28 flex flex-col gap-8 md:gap-10 flex-1 max-w-full lg:max-w-[660px] w-full">
        <h2
          class="about-title font-bold leading-tight text-black dark:text-white"
          :style="revealStyle(0)"
        >
          <span class="block whitespace-nowrap">nice to</span>
          <span class="block whitespace-nowrap">meet you!</span>
        </h2>

        <p
          class="text-[16px] md:text-[20px] font-light leading-loose md:leading-relaxed text-[#ea2490]"
          :style="revealStyle(80)"
        >
          I'm a 3rd semester Multimedia Design student from Lithuania, currently studying at Syddansk Erhvervsakademi and heading toward a future in IT, specifically Web Development, which I plan to keep studying after graduation. Last year I learned HTML, CSS and Vue, and this semester I'm deep in PHP, WordPress and JavaScript. Design is also very much a part of who I am. I enjoy working on branding, visuals and UX/UI, and I think about usability every time I look at a website. I'm a curious person who wants to learn from professionals in the field, and I'm social and easy-going, always happy to collaborate and pick up new things along the way.
        </p>

        <div class="flex gap-4 md:gap-6 mt-2" :style="revealStyle(160)">
          <a
            href="/CV_ORINTA_JUODGUDYTE.pdf" target="_blank"
            class="text-[15px] font-normal tracking-wide px-6 md:px-8 py-3 md:py-4 min-h-[44px] rounded-full no-underline inline-flex items-center justify-center
                   border border-black/80 dark:border-white/70
                   text-black dark:text-white
                   hover:bg-[#ea2490] hover:border-[#ea2490] hover:text-white
                   transition-colors duration-200"
          >
            CV (PDF)
          </a>
        </div>
      </div>

      
      <!-- The camera image is turned sideways, so the box is only as tall as the camera looks -->
      <div
        class="relative flex-shrink-0 w-[420px] h-[420px] lg:w-[755px] lg:h-[755px] lg:translate-x-[-40px]"
        :style="revealStyle(240)"
      >
        <img
          src="/assets/digicam.webp"
          alt="Orinta Juodgudyte"
          class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none w-[420px] h-[570px] md:h-[580px] lg:w-[755px] lg:h-[1050px] object-contain rotate-90 transition-all duration-500 hover:drop-shadow-[0_0_25px_rgba(234,36,144,0.7)] hover:scale-105"
        >
      </div>

    </div>
  </section>
</template>

<style scoped>
.about-title {
  font-size: clamp(64px, 8vw, 128px);
  line-height: 1.05;
}

@media (max-width: 767px) {
  .about-title {
    font-size: clamp(40px, 10vw, 56px);
  }
}
</style>
