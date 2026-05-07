<template>
  <section id="about-mission-values" class="web-container py-12 lg:py-20">
    <!-- Section Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="H2 text-[#2E353E]">
        {{ data.title }}
      </h2>
      <p class="P3 text-[#73849B] mt-3">{{ data.subtitle }}</p>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
      <!-- Left: Text Content -->
      <div class="flex flex-col gap-6">
        <p class="P3 text-[#73849B] leading-relaxed">
          {{ data.description }}
        </p>

        <!-- Blockquote -->
        <div
          v-if="data.blockquote"
          class="border-l-4 border-[#2374E1] pl-5 py-2"
        >
          <p class="P3 text-[#4A5568] italic leading-relaxed">
            {{ data.blockquote }}
          </p>
        </div>

        <p
          v-if="data.description2"
          class="P3 text-[#73849B] leading-relaxed"
        >
          {{ data.description2 }}
        </p>
      </div>

      <!-- Right: Image -->
      <div class="flex justify-center lg:justify-end">
        <img
          :src="data.imageSrc"
          :alt="data.imageAlt || 'Mission & Values'"
          class="w-full max-w-[480px] h-auto rounded-2xl object-cover shadow-md"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface MissionValuesData {
  title: string;
  subtitle: string;
  description: string;
  blockquote?: string;
  description2?: string;
  imageSrc: string;
  imageAlt?: string;
}

defineProps<{
  data: MissionValuesData;
}>();
</script>
