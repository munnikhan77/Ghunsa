<template>
  <section class="web-container py-12 lg:py-20 select-none">
    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight mb-3">
        Engaging Photoshoots for Impact
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Documenting real moments that showcase our work, people, and impact.
      </p>
    </div>

    <!-- Carousel Frame -->
    <div 
      class="relative w-full aspect-[16/9] md:aspect-[21/10] max-h-[600px] rounded-[24px] overflow-hidden shadow-xl bg-gray-100 group"
      @touchstart="handleTouchStart"
      @touchend="handleTouchEnd"
    >
      <!-- Slides -->
      <div class="relative w-full h-full">
        <transition-group name="fade">
          <div 
            v-for="(slide, index) in slides" 
            :key="slide.id"
            v-show="currentIndex === index"
            class="absolute inset-0 w-full h-full"
          >
            <img 
              :src="slide.image" 
              :alt="slide.alt"
              class="w-full h-full object-cover"
            />
          </div>
        </transition-group>
      </div>

      <!-- Navigation Arrows -->
      <!-- Left Arrow -->
      <button 
        @click="prevSlide"
        class="absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md text-white transition-all shadow-lg active:scale-90"
        aria-label="Previous Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <!-- Right Arrow -->
      <button 
        @click="nextSlide"
        class="absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md text-white transition-all shadow-lg active:scale-90"
        aria-label="Next Slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <!-- Pagination Indicators (Pill and Dots) -->
      <div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
        <button 
          v-for="(slide, index) in slides" 
          :key="slide.id"
          @click="goToSlide(index)"
          class="h-2 rounded-full transition-all duration-300"
          :class="currentIndex === index ? 'w-8 bg-[#2FA4D9]' : 'w-2 bg-white/60 hover:bg-white/90'"
          :aria-label="`Go to slide ${index + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// Import images directly so they are bundled by Vite
import photoshoot1 from "@/assets/img/photoshoot_1.png";
import photoshoot2 from "@/assets/img/photoshoot_2.png";
import photoshoot3 from "@/assets/img/photoshoot_3.png";

const slides = [
  { id: 1, image: photoshoot1, alt: "Ghunsa Foundation - School kids walking and laughing outdoors" },
  { id: 2, image: photoshoot2, alt: "Ghunsa Foundation - Children doing arts and crafts in scenic village" },
  { id: 3, image: photoshoot3, alt: "Ghunsa Foundation - Outdoor interactive lesson in mountains" }
];

const currentIndex = ref(0);
const autoplayInterval = ref<any>(null);

const nextSlide = () => {
  currentIndex.value = (currentIndex.value + 1) % slides.length;
  resetAutoplay();
};

const prevSlide = () => {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length;
  resetAutoplay();
};

const goToSlide = (index: number) => {
  currentIndex.value = index;
  resetAutoplay();
};

// Autoplay features
const startAutoplay = () => {
  autoplayInterval.value = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % slides.length;
  }, 5000); // 5 seconds interval
};

const stopAutoplay = () => {
  if (autoplayInterval.value) {
    clearInterval(autoplayInterval.value);
  }
};

const resetAutoplay = () => {
  stopAutoplay();
  startAutoplay();
};

// Touch Swiping logic for high-quality mobile UX
let touchStartX = 0;
let touchEndX = 0;

const handleTouchStart = (e: TouchEvent) => {
  touchStartX = e.changedTouches[0].screenX;
};

const handleTouchEnd = (e: TouchEvent) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
};

const handleSwipe = () => {
  const threshold = 50; // swipe 50px to register
  if (touchStartX - touchEndX > threshold) {
    nextSlide(); // Swiped left -> next slide
  } else if (touchEndX - touchStartX > threshold) {
    prevSlide(); // Swiped right -> prev slide
  }
};

onMounted(() => {
  startAutoplay();
});

onUnmounted(() => {
  stopAutoplay();
});
</script>

<style scoped>
/* Fade transition for premium smooth image transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease-in-out;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
