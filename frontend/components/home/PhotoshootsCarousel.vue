<template>
  <section
    class="w-full relative bg-white select-none overflow-hidden"
    @mouseenter="stopAutoSlide"
    @mouseleave="startAutoSlide"
  >
    <div
      class="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <div class="web-container relative">
      <!-- Header -->
      <div class="text-center mb-10 lg:mb-14">
        <h2 class="D2 text-neutral-900 tracking-tight mb-3">
          Engaging Photoshoots for Impact
        </h2>
        <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
          Documenting real moments that showcase our work, people, and impact.
        </p>
      </div>

      <!-- Slider -->
      <div
        class="relative w-full aspect-[16/9] md:aspect-[21/10] max-h-[600px] rounded-[24px] overflow-hidden shadow-xl bg-gray-100"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
      >
        <!-- Slides -->
        <div class="relative w-full h-full">
          <transition name="fade">
            <div :key="currentIndex" class="absolute inset-0 w-full h-full">
              <img
                :src="slides[currentIndex].image"
                :alt="slides[currentIndex].alt"
                class="w-full h-full object-cover"
              />
              <!-- Overlays -->
              <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
              <div class="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/20 to-transparent pointer-events-none"></div>
              <div class="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black/20 to-transparent pointer-events-none"></div>
            </div>
          </transition>
        </div>

        <!-- Left Arrow -->
        <button
        v-if="slides.length > 1"
          @click="prevSlide(); restartAutoSlide()"
          class="absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-[#4197C399] hover:bg-white/50 backdrop-blur-md text-white transition-all shadow-lg active:scale-90 z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Right Arrow -->
        <button
        v-if="slides.length > 1"
          @click="nextSlide(); restartAutoSlide()"
          class="absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-[#4197C399] hover:bg-white/50 backdrop-blur-md text-white transition-all shadow-lg active:scale-90 z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <!-- Progress Bar -->
        <div
          class="absolute bottom-0 left-0 h-[3px] bg-[#2FA4D9] z-10"
          :style="{ width: progressWidth + '%', transition: 'width 50ms linear' }"
        ></div>

        <!-- Dots -->
        <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10" v-if="slides.length > 1">
          <button
            v-for="(slide, index) in slides"
            :key="slide.id"
            @click="goToSlide(index); restartAutoSlide()"
            class="h-2 rounded-full transition-all duration-300"
            :class="currentIndex === index ? 'w-8 bg-[#2FA4D9]' : 'w-2 bg-white/60 hover:bg-white/90'"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

import photoshoot1 from '@/assets/img/photoshoot1.jpg'
import photoshoot2 from '@/assets/img/photoshoot_2.png'
import photoshoot3 from '@/assets/img/photoshoot_3.png'

const slides = [
  { id: 1, image: photoshoot1, alt: 'Photoshoot 1' },
  // { id: 2, image: photoshoot2, alt: 'Photoshoot 2' },
  // { id: 3, image: photoshoot3, alt: 'Photoshoot 3' },
]

const currentIndex = ref(0)
const progressWidth = ref(0)

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
}

const goToSlide = (index: number) => {
  currentIndex.value = index
}

const AUTO_SLIDE_DELAY = 4000
const PROGRESS_TICK = 50

let autoSlide: ReturnType<typeof setInterval> | null = null
let progressTimer: ReturnType<typeof setInterval> | null = null
let progressStart = 0

const startProgress = () => {
  clearInterval(progressTimer!)
  progressWidth.value = 0
  progressStart = Date.now()
  progressTimer = setInterval(() => {
    const elapsed = Date.now() - progressStart
    progressWidth.value = Math.min((elapsed / AUTO_SLIDE_DELAY) * 100, 100)
  }, PROGRESS_TICK)
}

const stopProgress = () => {
  clearInterval(progressTimer!)
  progressTimer = null
  progressWidth.value = 0
}

const startAutoSlide = () => {
  stopAutoSlide()
  startProgress()
  autoSlide = setInterval(() => {
    nextSlide()
    startProgress()
  }, AUTO_SLIDE_DELAY)
}

const stopAutoSlide = () => {
  if (autoSlide) {
    clearInterval(autoSlide)
    autoSlide = null
  }
  stopProgress()
}

const restartAutoSlide = () => {
  startAutoSlide()
}

onMounted(() => {
  startAutoSlide()
})

onBeforeUnmount(() => {
  stopAutoSlide()
})

let touchStartX = 0
let touchEndX = 0

const handleTouchStart = (e: TouchEvent) => {
  touchStartX = e.changedTouches[0].screenX
  stopAutoSlide()
}

const handleTouchEnd = (e: TouchEvent) => {
  touchEndX = e.changedTouches[0].screenX
  const threshold = 50
  if (touchStartX - touchEndX > threshold) {
    nextSlide()
  } else if (touchEndX - touchStartX > threshold) {
    prevSlide()
  }
  startAutoSlide()
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease-in-out;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>