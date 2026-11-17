<template>
  <div
    class="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col h-full"
  >
    <div class="w-full h-[200px] overflow-hidden">
      <img :src="image" :alt="title"
        class="w-full h-full object-cover object-top transition-transform hover:scale-105 duration-500" />
    </div>

    <div class="p-6 flex flex-col flex-1">
      <div v-if="date" class="text-xs font-semibold text-gray-500 mb-2 tracking-wide">
        {{ date }}
      </div>

      <h3 class="H3 text-gray-900 mb-2 line-clamp-2 leading-snug">
        {{ title }}
      </h3>

      <p class="P2 text-gray-500 mb-6 line-clamp-2 leading-relaxed">
        {{ description }}
      </p>

      <div
        class="mt-auto flex items-center gap-1.5 B3 text-primary cursor-pointer hover:text-[#258ab8] transition-colors w-fit"
      >
        {{ copy.viewPost }}

        <svg
          class="w-4 h-4 mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import placeholderImage from "assets/img/blogs/placeholder.png";
import { useBlogsContentStore } from "~/stores/blogsContent";

const blogsContentStore = useBlogsContentStore();
const copy = computed(() => blogsContentStore.content);

const props = defineProps<{
  imageSrc?: string | null
  title: string
  description: string
  date?: string
}>()

const image = computed(() => props.imageSrc || placeholderImage)
</script>