<template>
  <div v-if="images.length" class="mt-14 sm:mt-16 pb-20">
    <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">{{ copy.galleryHeading }}</h2>
    <div class="w-25 h-1 bg-[#BA3572] rounded-full mb-6"></div>

    <div class="grid grid-cols-2 sm:grid-cols-3 auto-rows-[160px] sm:auto-rows-[220px] gap-3 sm:gap-4">
      <img
        v-for="(image, index) in images"
        :key="index"
        :src="image"
        :alt="copy.photoAlt"
        :class="[
          'w-full h-full object-cover rounded-[12px] cursor-pointer hover:opacity-90 transition-opacity',
          index % 4 === 3 ? 'col-span-2' : 'col-span-1',
        ]"
        @click="openLightbox(index)"
      />
    </div>

    <div
      v-if="activeIndex !== null"
      class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6"
      @click="closeLightbox"
    >
      <button
        class="absolute top-6 right-6 text-white text-3xl leading-none"
        :aria-label="copy.closeLightbox"
        @click="closeLightbox"
      >
        &times;
      </button>
      <img
        :src="images[activeIndex]"
        :alt="copy.photoAlt"
        class="max-w-full max-h-full object-contain rounded-[8px]"
        @click.stop
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useProjectsContentStore } from "~/stores/projectsContent";

const projectsContentStore = useProjectsContentStore();
const copy = computed(() => projectsContentStore.content);

defineProps<{
  images: string[];
}>();

const activeIndex = ref<number | null>(null);

const openLightbox = (index: number) => {
  activeIndex.value = index;
};

const closeLightbox = () => {
  activeIndex.value = null;
};
</script>
