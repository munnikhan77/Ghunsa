<template>
  <section 
    ref="sliderContainer"
    class="relative w-full h-[75vh] min-h-[500px] lg:h-[85vh] overflow-hidden select-none cursor-default bg-black"
  >
    <!-- State 1 (BEFORE): Grayscale Remote Kids (Background layer) -->
    <div class="absolute inset-0 w-full h-full">
      <img 
        :src="heroBefore" 
        alt="Before: Remote kids carrying stones" 
        class="w-full h-full object-cover grayscale brightness-[0.7] select-none pointer-events-none"
      />
    </div>

    <div 
      class="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      :style="{ clipPath: `inset(0 0 0 ${sliderPos}%)` }"
    >
      <img 
        :src="heroAfter" 
        alt="After: Happy children learning with tablets" 
        class="absolute inset-0 w-full h-full object-cover brightness-[0.85] select-none pointer-events-none"
      />
    </div>

   
    <div class=" mt-[20px] absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none z-10">
      <div class="max-w-5xl">
        <h1 
          class="text-[44px] sm:text-[70px] lg:text-[96px] font-extrabold tracking-tight leading-[1.1] text-transparent select-none font-sans" 
          style="-webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.95); text-stroke: 1.5px rgba(255, 255, 255, 0.95); filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));"
        >
          Education For All,<br />Everywhere.
        </h1>
      </div>
    </div>

    <div 
      class="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none z-10"
      :style="{ clipPath: `inset(0 0 0 ${sliderPos}%)` }"
    >
      <div class="max-w-5xl">
        <h1 class="text-[44px] sm:text-[70px] lg:text-[96px] font-extrabold tracking-tight leading-[1.1] text-white select-none font-sans" style="filter: drop-shadow(0 4px 12px rgba(0,0,0,0.45));">
          Education For All,<br />Everywhere.
        </h1>
      </div>
    </div>

    <div class="absolute bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-20">
      <NuxtLink 
        to="/donate" 
        class="px-10 py-3.5 bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-base font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(47,164,217,0.4)] flex items-center justify-center tracking-wide"
      >
        Donate Now
      </NuxtLink>
    </div>

    <!-- Vertical Split Slider Handle Line -->
    <div 
      class="absolute top-0 bottom-0 z-30 w-[1.5px] bg-white pointer-events-none"
      :style="{ left: `${sliderPos}%` }"
    >
      <div 
        class="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5    shadow-2xl pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110 active:scale-95 transition-transform"
        :style="{ top: `${handleY}%` }"
        @mousedown="startDragging"
        @touchstart="startDragging"
      >
        <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 19l-7-7 7-7v14z"/>
        </svg>
        <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 5l7 7-7 7V5z"/>
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

// Import local assets
import heroBefore from "assets/img/home/hero_before.png";
import heroAfter from "assets/img/home/hero-after.png";

const sliderContainer = ref<HTMLElement | null>(null);
const sliderPos = ref(50); // Currently rendered X position
const targetPos = ref(50); // Intended target X position
const handleY = ref(50); // Currently rendered Y position (defaults to middle)
const targetY = ref(50); // Intended target Y position
const isDragging = ref(false);
let animationFrameId: number | null = null;

// Smooth double-axis lerp animation loop (smoothly eases horizontal line & vertical handle together)
const updateSmoothly = () => {
  const diffX = targetPos.value - sliderPos.value;
  const diffY = targetY.value - handleY.value;
  
  let needsUpdates = false;

  if (Math.abs(diffX) > 0.05) {
    sliderPos.value += diffX * 0.12; // Easing speed (lerp factor)
    needsUpdates = true;
  } else {
    sliderPos.value = targetPos.value;
  }

  if (Math.abs(diffY) > 0.05) {
    handleY.value += diffY * 0.12; // Vertical easing speed
    needsUpdates = true;
  } else {
    handleY.value = targetY.value;
  }

  if (needsUpdates) {
    animationFrameId = requestAnimationFrame(updateSmoothly);
  } else {
    animationFrameId = null;
  }
};

const setTargetPosition = (percentageX: number, percentageY: number) => {
  // Clamp boundaries for perfect edge rendering & safety padding
  targetPos.value = Math.max(0.5, Math.min(99.5, percentageX));
  targetY.value = Math.max(5, Math.min(95, percentageY)); // Prevent handle sliding off top/bottom edges
  
  if (!animationFrameId) {
    animationFrameId = requestAnimationFrame(updateSmoothly);
  }
};

const updateDragPosition = (e: MouseEvent | TouchEvent) => {
  if (!sliderContainer.value) return;

  const rect = sliderContainer.value.getBoundingClientRect();
  const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
  const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

  const offsetX = clientX - rect.left;
  const offsetY = clientY - rect.top;

  const percentageX = (offsetX / rect.width) * 100;
  const percentageY = (offsetY / rect.height) * 100;

  setTargetPosition(percentageX, percentageY);
};

// Drag state listeners
const startDragging = (e: MouseEvent | TouchEvent) => {
  isDragging.value = true;
  e.preventDefault(); // Stop text selection and default scrolling
  updateDragPosition(e);

  // Bind move & release handlers on document level to handle rapid mouse sweeps seamlessly
  window.addEventListener('mousemove', handleDragging);
  window.addEventListener('mouseup', stopDragging);
  window.addEventListener('touchmove', handleDragging, { passive: false });
  window.addEventListener('touchend', stopDragging);
};

const handleDragging = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return;
  updateDragPosition(e);
};

const stopDragging = () => {
  isDragging.value = false;
  window.removeEventListener('mousemove', handleDragging);
  window.removeEventListener('mouseup', stopDragging);
  window.removeEventListener('touchmove', handleDragging);
  window.removeEventListener('touchend', stopDragging);
};

// Keyboard Arrow Accessibility
const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowLeft') {
    setTargetPosition(sliderPos.value - 5, handleY.value);
  } else if (e.key === 'ArrowRight') {
    setTargetPosition(sliderPos.value + 5, handleY.value);
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown);
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  // Safe cleanup in case unmounted while dragging
  stopDragging();
});
</script>

<style scoped>
img {
  user-select: none;
  -webkit-user-drag: none;
}
</style>
