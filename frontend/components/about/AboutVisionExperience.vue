<template>
  <section
    id="about-vision-experience"
    class="web-container relative bg-white py-16 lg:py-24 select-none overflow-hidden"
  >
    <div
      class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div v-if="data.headerTitle" class="text-center mb-12 lg:mb-16 relative">
      <h2 class="D2 text-natural-900 tracking-tight mb-3">
        {{ data.headerTitle }}
      </h2>
      <p class="P1 text-gray-500 max-w-2xl mx-auto leading-relaxed">
        {{ data.headerSubtitle }}
      </p>
    </div>

    <!-- Main Card -->
    <div
      class="relative grid grid-cols-1 lg:grid-cols-[34%_66%] gap-0 rounded-[32px] overflow-hidden bg-white border border-gray-50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06),0_0_40px_rgba(47,164,217,0.025)]"
    >
      <!-- Image -->
      <div class="relative w-full h-[320px] sm:h-[400px] lg:h-[500px] min-h-[400px]">
        <img
          :src="data.imageSrc"
          :alt="data.founderName"
          class="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <!-- Content -->
      <div class="flex flex-col justify-center p-8 sm:p-12 lg:p-16 bg-white">
        <!-- Quote icon -->
        <div class="mb-4 text-secondary-500">
          <svg
            width="36"
            height="26"
            viewBox="0 0 40 30"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 30V18.75C0 15.4167 0.520833 12.2917 1.5625 9.375C2.60417 6.45833 4.375 3.54167 6.875 0.625L12.5 4.375C10.8333 6.45833 9.58333 8.54167 8.75 10.625C7.91667 12.7083 7.5 14.7917 7.5 16.875H15V30H0ZM25 30V18.75C25 15.4167 25.5208 12.2917 26.5625 9.375C27.6042 6.45833 29.375 3.54167 31.875 0.625L37.5 4.375C35.8333 6.45833 34.5833 8.54167 33.75 10.625C32.9167 12.7083 32.5 14.7917 32.5 16.875H40V30H25Z"
            />
          </svg>
        </div>

        <!-- Title -->
        <h2 class="D2 text-natural-900 leading-tight mb-5 tracking-tight">
          {{ data.sectionTitle }}
        </h2>

        <!-- Quote -->
        <p
          class="text-sm sm:text-[15px] lg:text-[16px] text-[#4B5563] leading-relaxed mb-6 font-normal whitespace-pre-line"
        >
          {{ data.quoteText }}
        </p>

        <!-- Founder -->
        <div class="mt-2">
          <NuxtLink
            v-if="data.founderLink"
            :to="data.founderLink"
            class="H1 text-primary-500 hover:text-[#258ab8] font-bold transition-colors"
          >
            {{ data.founderName }}
          </NuxtLink>

          <p v-else class="text-lg sm:text-[19px] text-[#2FA4D9] font-bold">
            {{ data.founderName }}
          </p>

          <p class="P1 text-neutral-500 mt-1">
            {{ data.founderTitle }}
          </p>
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
