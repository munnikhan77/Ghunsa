<template>
  <section
    ref="sliderContainer"
    class="relative w-full h-[75vh] min-h-[500px] lg:h-[85vh] overflow-hidden select-none cursor-default bg-black"
  >
    <div class="absolute inset-0 w-full h-full">
      <img
        :src="heroBefore"
        :alt="copy.beforeAlt"
        class="w-full h-full object-cover  grayscale brightness-[0.7] select-none pointer-events-none"
      />
    </div>

    <div
      class="absolute inset-0 w-full h-full pointer-events-none overflow-hidden"
      :style="{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }"
    >
      <img
        :src="heroAfter"
        :alt="copy.afterAlt"
        class="absolute inset-0 w-full h-full object-cover brightness-[0.85] select-none pointer-events-none"
      />
    </div>

    <div class="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none z-10">
      <div class="w-full max-w-5xl translate-y-12">
        <h1
          class="text-[clamp(2rem,8.5vw,6rem)] font-extrabold tracking-tight leading-[1.1] text-transparent select-none font-sans break-words hyphens-auto"
          style="-webkit-text-stroke: clamp(0.8px, 0.3vw, 1.5px) rgba(255,255,255,0.95); filter: drop-shadow(0 4px 8px rgba(0,0,0,0.3));"
        >
          {{ heroTitle }}
        </h1>
      </div>
    </div>

    <div
      class="absolute inset-0 flex items-center justify-center p-6 text-center pointer-events-none z-10"
      :style="{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }"
    >
      <div class="w-full max-w-5xl translate-y-12">
        <h1
          class="text-[clamp(2rem,8.5vw,6rem)] font-extrabold tracking-tight leading-[1.1] text-white select-none font-sans break-words hyphens-auto"
          style="filter: drop-shadow(0 4px 12px rgba(0,0,0,0.45));"
        >
          {{ heroTitle }}
        </h1>
      </div>
    </div>

    <!-- <div class="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-40">
      <NuxtLink
        to="/donate"
        class="px-10 py-3.5 bg-primary-500 hover:bg-[#258ab8] text-white text-base font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(47,164,217,0.4)] flex items-center justify-center tracking-wide"
      >
        Donate Now
      </NuxtLink>
    </div> -->
     <div class="absolute bottom-28 sm:bottom-32 left-1/2 -translate-x-1/2 z-40">
      <NuxtLink
        to="/about"
        class="whitespace-nowrap px-6 sm:px-10 py-3 sm:py-3.5 bg-primary-500 hover:bg-[#258ab8] text-white text-sm sm:text-base font-bold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(47,164,217,0.4)] flex items-center justify-center tracking-wide"
      >
       {{ copy.knowMore }}
      </NuxtLink>
    </div>

    <div
      class="absolute top-0 bottom-0 z-30 w-[1.5px] bg-white pointer-events-none"
      :style="{ left: `${sliderPos}%` }"
    >
      <div
        class="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 shadow-2xl transition-transform"
        :class="introComplete ? 'pointer-events-auto cursor-grab active:cursor-grabbing hover:scale-110 active:scale-95' : 'pointer-events-none'"
        :style="{ top: `${handleY}%` }"
        @mousedown="startDragging"
        @touchstart="startDragging"
      >
        <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 19l-7-7 7-7v14z" />
        </svg>

        <svg class="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 5l7 7-7 7V5z" />
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

import defaultHeroBefore from "assets/img/home/HeroBeforee.png";
import defaultHeroAfter from "assets/img/home/HeroAfterr.png";
import { useSettingsStore, type SettingItem } from "~/stores/settings";
import { useHomeContentStore } from "~/stores/homeContent";
import { useLocalized } from "~/composables/useLocalized";

const settingsStore = useSettingsStore();
const homeContentStore = useHomeContentStore();
const { localized } = useLocalized();

const copy = computed(() => homeContentStore.content.hero);

// The hero title is editable in admin (settings → home → Hero Title) and
// carries a `value_ne` sibling; the bundled copy is the last-resort fallback
// when the setting itself has not been filled in.
const heroTitle = computed(() => {
  const setting = settingsStore.groups.home?.find(
    (item: SettingItem) => item.key === "hero_title"
  );
  return localized(setting, "value") || copy.value.title;
});

const heroBefore = computed(() => {
  const setting = settingsStore.groups.home?.find((item: SettingItem) => item.key === "hero_before_image");
  return setting?.image || defaultHeroBefore;
});

const heroAfter = computed(() => {
  const setting = settingsStore.groups.home?.find((item: SettingItem) => item.key === "hero_after_image");
  return setting?.image || defaultHeroAfter;
});

const sliderContainer = ref<HTMLElement | null>(null);

const sliderPos = ref(0);
const targetPos = ref(0);

const handleY = ref(92);
const targetY = ref(92);

const isDragging = ref(false);
const introComplete = ref(false);

let animationFrameId: number | null = null;
let introTimerId: ReturnType<typeof setTimeout> | null = null;

const updateSmoothly = () => {
  const diffX = targetPos.value - sliderPos.value;
  const diffY = targetY.value - handleY.value;

  let needsUpdates = false;

  if (Math.abs(diffX) > 0.05) {
    sliderPos.value += diffX * 0.04;
    needsUpdates = true;
  } else {
    sliderPos.value = targetPos.value;
  }

  if (Math.abs(diffY) > 0.05) {
    handleY.value += diffY * 0.04;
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

const setTargetPosition = (percentageX: number, _percentageY?: number) => {
  targetPos.value = Math.max(0.5, Math.min(100, percentageX));
  // Y is always fixed at the bottom
  targetY.value = 92;

  if (!animationFrameId) {
    animationFrameId = requestAnimationFrame(updateSmoothly);
  }
};

const updateDragPosition = (e: MouseEvent | TouchEvent) => {
  if (!sliderContainer.value) return;

  const rect = sliderContainer.value.getBoundingClientRect();

  const clientX =
    "touches" in e ? e.touches[0].clientX : e.clientX;

  const clientY =
    "touches" in e ? e.touches[0].clientY : e.clientY;

  const offsetX = clientX - rect.left;
  const offsetY = clientY - rect.top;

  const percentageX = (offsetX / rect.width) * 100;

  setTargetPosition(percentageX);
};

const startDragging = (e: MouseEvent | TouchEvent) => {
  if (!introComplete.value) return;

  isDragging.value = true;

  e.preventDefault();

  updateDragPosition(e);

  window.addEventListener("mousemove", handleDragging);
  window.addEventListener("mouseup", stopDragging);

  window.addEventListener("touchmove", handleDragging, {
    passive: false,
  });

  window.addEventListener("touchend", stopDragging);
};

const handleDragging = (e: MouseEvent | TouchEvent) => {
  if (!isDragging.value) return;

  updateDragPosition(e);
};

const stopDragging = () => {
  isDragging.value = false;

  window.removeEventListener("mousemove", handleDragging);
  window.removeEventListener("mouseup", stopDragging);

  window.removeEventListener("touchmove", handleDragging);
  window.removeEventListener("touchend", stopDragging);
};

const handleKeyDown = (e: KeyboardEvent) => {
  if (!introComplete.value) return;

  if (e.key === "ArrowLeft") {
    setTargetPosition(sliderPos.value - 5, handleY.value);
  }

  if (e.key === "ArrowRight") {
    setTargetPosition(sliderPos.value + 5, handleY.value);
  }
};

onMounted(() => {
  window.addEventListener("keydown", handleKeyDown);

  settingsStore.getSettingsByGroup("home").catch((err) => {
    console.error("Failed to load home settings:", err);
  });

  introTimerId = setTimeout(() => {
    setTargetPosition(50);

    introTimerId = setTimeout(() => {
      introComplete.value = true;
    }, 2200);
  }, 1200);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeyDown);

  if (introTimerId) {
    clearTimeout(introTimerId);
  }

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  stopDragging();
});
</script>

<style scoped>
img {
  user-select: none;
  -webkit-user-drag: none;
}
</style>