<template>
  <section id="about-our-values" class="web-container py-12 lg:py-20">
    <!-- Section Header -->
    <div class="text-center mb-10 lg:mb-14 max-w-4xl mx-auto flex flex-col items-center">
      <h2 class="H2 text-[#2E353E] mb-6">
        {{ data.title }}
      </h2>
      <p class="P3 text-[#73849B] leading-relaxed text-center">
        {{ data.description }}
      </p>
    </div>

    <!-- Cards Grid (3 columns on desktop, 1 on mobile) -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      <div 
        v-for="(card, index) in data.cards" 
        :key="index"
        class="bg-[#F4F5F7] p-6 lg:p-8 flex flex-col gap-4"
      >
        <h3 class="text-xl font-bold text-[#2E353E]">
          {{ card.title }}
        </h3>
        <div class="flex flex-col gap-4 mt-1">
          <p 
            v-for="(paragraph, pIndex) in card.paragraphs" 
            :key="pIndex" 
            class="P3 text-[#73849B] leading-relaxed"
          >
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
export interface OurValuesCard {
  title: string;
  paragraphs: string[];
}

export interface OurValuesData {
  title: string;
  description: string;
  cards: OurValuesCard[];
}

defineProps<{
  data: OurValuesData;
}>();
</script>
