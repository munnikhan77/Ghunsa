<template>
  <section id="about-global-partners" class="bg-[#FCFDFE] overflow-hidden select-none">
    <div class="text-center mb-12 lg:mb-16 web-container">
      <h2 class="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1F2937] tracking-tight">
        {{ data.title }}
      </h2>
      <p class="text-base sm:text-lg text-gray-400 font-medium mt-3 max-w-2xl mx-auto">
        {{ data.subtitle }}
      </p>
    </div>

    <div class="relative w-full overflow-hidden py-4 mask-marquee">
      <div
        ref="trackRef"
        class="marquee-track flex items-center gap-[40px]"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <div
          v-for="(partner, index) in [...data.partners, ...data.partners, ...data.partners, ...data.partners]"
          :key="'partner-' + index"
          class="flex-shrink-0 flex items-center justify-center transition-transform duration-300 hover:scale-[1.05]"
        >
          <img
            :src="partner.logoSrc"
            :alt="partner.name"
            class="h-[100px] w-[200px] object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

export interface Partner {
  name: string;
  logoSrc: string;
  url?: string;
}

export interface GlobalPartnersData {
  title: string;
  subtitle: string;
  partners: Partner[];
}

defineProps<{
  data: GlobalPartnersData;
}>();

const trackRef = ref<HTMLElement | null>(null);
let pauseTimer: ReturnType<typeof setTimeout> | null = null;

function handleMouseEnter() {
  if (pauseTimer) {
    clearTimeout(pauseTimer);
    pauseTimer = null;
  }
  if (trackRef.value) {
    trackRef.value.style.animationPlayState = 'paused';
  }
}

function handleMouseLeave() {
  pauseTimer = setTimeout(() => {
    if (trackRef.value) {
      trackRef.value.style.animationPlayState = 'running';
    }
  }, 800);
}
</script>

<style scoped>
.mask-marquee {
  mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 20%,
    black 80%,
    transparent 100%
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent 0%,
    black 20%,
    black 80%,
    transparent 100%
  );
}

.marquee-track {
  animation: marquee 40s linear infinite; /* ← slowed down from 25s */
  width: max-content;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

</style>