<template>
  <section id="about-global-partners" class="py-16 lg:py-24 bg-[#FCFDFE] overflow-hidden select-none">
    <!-- Section Header matching design exactly -->
    <div class="text-center mb-12 lg:mb-16 web-container">
      <h2 class="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1F2937] tracking-tight">
        {{ data.title }}
      </h2>
      <p class="text-base sm:text-lg text-gray-400 font-medium mt-3 max-w-2xl mx-auto">
        {{ data.subtitle }}
      </p>
    </div>

    <!-- Partner Logos Marquee with Premium CSS Edge Fading -->
    <div class="relative w-full overflow-hidden py-4 mask-marquee">
      <!-- Scrolling Marquee Track -->
      <div class="marquee-track flex items-center gap-16 sm:gap-24">
        <!-- Repeating partner list multiple times for seamless loop -->
        <div
          v-for="(partner, index) in [...data.partners, ...data.partners, ...data.partners, ...data.partners]"
          :key="'partner-' + index"
          class="flex-shrink-0 flex items-center justify-center h-16 px-4 transition-transform duration-300 hover:scale-[1.05]"
        >
          <img
            :src="partner.logoSrc"
            :alt="partner.name"
            class="h-12 sm:h-14 w-auto object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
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
</script>

<style scoped>
/* High-performance CSS mask for smooth edge fading exactly like the mockup */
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
  animation: marquee 25s linear infinite;
  width: max-content;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    /* Translate exactly half of the repeating content size for seamless looping */
    transform: translateX(-50%);
  }
}

.marquee-track:hover {
  animation-play-state: paused;
}
</style>
