<template>
  <section id="about-global-partners" class="py-12 lg:py-20 overflow-hidden">
    <!-- Section Header -->
    <div class="text-center mb-10 lg:mb-14 web-container">
      <h2 class="H2 text-[#2E353E]">
        {{ data.title }}
      </h2>
      <p class="P3 text-[#73849B] mt-3">{{ data.subtitle }}</p>
    </div>

    <!-- Partner Logos Marquee -->
    <div class="relative w-full overflow-hidden py-6">
      <!-- Fade edges -->
      <div
        class="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style="background: linear-gradient(to right, #FBFCFE, transparent)"
      ></div>
      <div
        class="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style="background: linear-gradient(to left, #FBFCFE, transparent)"
      ></div>

      <div class="marquee-track flex items-center gap-12">
        <div
          v-for="(partner, index) in [...data.partners, ...data.partners]"
          :key="'partner-' + index"
          class="flex-shrink-0 flex items-center justify-center h-12 px-4 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
        >
          <img
            :src="partner.logoSrc"
            :alt="partner.name"
            class="h-10 w-auto object-contain"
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
.marquee-track {
  animation: marquee 30s linear infinite;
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

.marquee-track:hover {
  animation-play-state: paused;
}
</style>
