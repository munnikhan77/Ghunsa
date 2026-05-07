<template>
  <section id="about-vision-experience" class="web-container py-12 lg:py-20">
    <!-- Optional Main Header for Reusability -->
    <div v-if="data.headerTitle" class="text-center mb-10 lg:mb-14">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight mb-3">
        {{ data.headerTitle }}
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        {{ data.headerSubtitle }}
      </p>
    </div>

    <div
      class="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-0 rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-white"
    >
      <!-- Left: Founder Image -->
      <div class="relative w-full h-[300px] sm:h-[360px] lg:h-full min-h-[360px]">
        <img
          :src="data.imageSrc"
          :alt="data.founderName"
          class="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <!-- Right: Quote & Info -->
      <div class="flex flex-col justify-center p-8 sm:p-10 lg:p-14">
        <!-- Quote Icon -->
        <div class="mb-4">
          <svg
            width="40"
            height="30"
            viewBox="0 0 40 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 30V18.75C0 15.4167 0.520833 12.2917 1.5625 9.375C2.60417 6.45833 4.375 3.54167 6.875 0.625L12.5 4.375C10.8333 6.45833 9.58333 8.54167 8.75 10.625C7.91667 12.7083 7.5 14.7917 7.5 16.875H15V30H0ZM25 30V18.75C25 15.4167 25.5208 12.2917 26.5625 9.375C27.6042 6.45833 29.375 3.54167 31.875 0.625L37.5 4.375C35.8333 6.45833 34.5833 8.54167 33.75 10.625C32.9167 12.7083 32.5 14.7917 32.5 16.875H40V30H25Z"
              :fill="data.quoteColor || '#C2407C'"
            />
          </svg>
        </div>

        <!-- Section Title -->
        <h2 class="H2 text-[#2E353E] mb-4">
          {{ data.sectionTitle }}
        </h2>

        <!-- Quote Text -->
        <p class="P3 text-[#73849B] leading-relaxed mb-6">
          {{ data.quoteText }}
        </p>

        <!-- Founder Info -->
        <div>
          <NuxtLink
            v-if="data.founderLink"
            :to="data.founderLink"
            class="P5 text-[#2FA4D9] hover:underline font-semibold"
          >
            {{ data.founderName }}
          </NuxtLink>
          <p v-else class="P5 text-[#2FA4D9] font-semibold">
            {{ data.founderName }}
          </p>
          <p class="P4 text-[#73849B] mt-1">{{ data.founderTitle }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface VisionExperienceData {
  sectionTitle: string;
  quoteText: string;
  founderName: string;
  founderTitle: string;
  founderLink?: string;
  imageSrc: string;
  headerTitle?: string;
  headerSubtitle?: string;
  quoteColor?: string;
}

defineProps<{
  data: VisionExperienceData;
}>();
</script>
