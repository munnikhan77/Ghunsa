<template>
  <section 
    ref="sliderContainer"
    class="relative w-full h-[70vh] min-h-[500px] lg:h-[85vh] overflow-hidden select-none cursor-ew-resize bg-black"
    @mousedown="startDragging"
    @mousemove="handleDragging"
    @mouseup="stopDragging"
    @mouseleave="stopDragging"
    @touchstart="startDragging"
    @touchmove="handleDragging"
    @touchend="stopDragging"
  >
    <!-- State 1 (BEFORE): Left/Underneath Side (Black & White Remote Kids) -->
    <div class="absolute inset-0 w-full h-full">
      <img 
        :src="heroBefore" 
        alt="Before: Remote kids carrying stones" 
        class="w-full h-full object-cover grayscale brightness-75 select-none pointer-events-none"
      />
      <!-- Bottom Left Badge -->
      <div class="absolute bottom-8 left-8 z-10 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-bold text-white tracking-widest uppercase">
        Past Challenges
      </div>
    </div>

    <!-- State 2 (AFTER): Right/Overlay Side (Color Digital Learning Kids) -->
    <div 
      class="absolute inset-0 w-full h-full pointer-events-none overflow-hidden transition-all duration-75"
      :style="{ clipPath: `inset(0 0 0 ${sliderPos}%)` }"
    >
      <img 
        :src="heroAfter" 
        alt="After: Happy children learning with tablets" 
        class="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />
      <!-- Bottom Right Badge -->
      <div class="absolute bottom-8 right-8 z-10 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs font-bold text-white tracking-widest uppercase">
        Future Opportunities
      </div>
    </div>

    <!-- Dual Text Overlay Layers (Creates perfect split solid/outline effect) -->
    <!-- Underneath Layer (Outlined stroke text) -->
    <div class="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none">
      <div class="max-w-4xl">
        <h1 class="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none text-transparent uppercase select-none font-sans" style="-webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.95); text-stroke: 1.5px rgba(255, 255, 255, 0.95);">
          Education For All,<br class="hidden sm:inline" /> Everywhere.
        </h1>
        <p class="text-sm sm:text-base lg:text-lg font-medium tracking-wide text-white/80 uppercase mt-4 sm:mt-6 max-w-2xl mx-auto drop-shadow-md">
          Empowering rural communities through sustainable education and modern access.
        </p>
      </div>
    </div>

    <!-- Clipped Top Layer (Solid white text) -->
    <div 
      class="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none transition-all duration-75"
      :style="{ clipPath: `inset(0 0 0 ${sliderPos}%)` }"
    >
      <div class="max-w-4xl">
        <h1 class="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight leading-none text-white uppercase select-none font-sans drop-shadow-lg">
          Education For All,<br class="hidden sm:inline" /> Everywhere.
        </h1>
        <p class="text-sm sm:text-base lg:text-lg font-bold tracking-wide text-[#2FA4D9] uppercase mt-4 sm:mt-6 max-w-2xl mx-auto drop-shadow-lg">
          Empowering rural communities through sustainable education and modern access.
        </p>
      </div>
    </div>

    <!-- Vertical Split Slider Handle -->
    <div 
      class="absolute top-0 bottom-0 z-30 w-1 bg-white cursor-ew-resize transition-all duration-75 shadow-[0_0_15px_rgba(255,255,255,0.7)]"
      :style="{ left: `${sliderPos}%` }"
    >
      <!-- Grab Drag Circle Indicator -->
      <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white text-[#1F2937] shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform border-[3px] border-[#2FA4D9]">
        <!-- Double arrow icons -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
        </svg>
      </div>
    </div>

    <!-- Subtle Drag Instructions Overlay (Auto-fades out after drag interaction) -->
    <div 
      class="absolute top-6 left-1/2 -translate-x-1/2 z-20 bg-black/60 backdrop-blur-md text-white/90 text-[10px] sm:text-xs font-semibold px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 pointer-events-none uppercase tracking-widest transition-opacity duration-700 shadow-lg"
      :class="{ 'opacity-0': hasInteracted }"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
      </svg>
      Drag to see our impact
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// Import local premium assets
import heroBefore from "@/assets/img/hero_before.png";
import heroAfter from "@/assets/img/hero_after.png";

const sliderContainer = ref<HTMLElement | null>(null);
const sliderPos = ref(50); // Default middle position
const isDragging = ref(false);
const hasInteracted = ref(false);

const startDragging = (e: MouseEvent | TouchEvent) => {
  isDragging.value = true;
  hasInteracted.value = true;
  updateSliderPosition(e);
};

const handleDragging = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return;
  updateSliderPosition(e);
};

const stopDragging = () => {
  isDragging.value = false;
};

const updateSliderPosition = (e: MouseEvent | TouchEvent) => {
  if (!sliderContainer.value) return;

  const rect = sliderContainer.value.getBoundingClientRect();
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
  
  const offsetX = clientX - rect.left;
  let percentage = (offsetX / rect.width) * 100;

  // Limit slider boundary between 0% and 100%
  if (percentage < 0) percentage = 0;
  if (percentage > 100) percentage = 100;

  sliderPos.value = percentage;
};

// Keyboard accessibility navigations
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowLeft') {
    sliderPos.value = Math.max(0, sliderPos.value - 3);
    hasInteracted.value = true;
  } else if (e.key === 'ArrowRight') {
    sliderPos.value = Math.min(100, sliderPos.value + 3);
    hasInteracted.value = true;
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
});
</script>

<style scoped>
/* Disable user text and image dragging selection for flawless interactions */
img {
  user-select: none;
  -webkit-user-drag: none;
}
</style>
