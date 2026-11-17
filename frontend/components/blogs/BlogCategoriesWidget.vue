<template>
  <div
    v-if="categories.length"
    class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50"
  >
    <h4 class="font-bold text-gray-900 mb-5 text-[15px]">{{ copy.categoriesWidget }}</h4>
    <div class="flex flex-col gap-3">
      <NuxtLink
        v-for="category in categories"
        :key="category.slug"
        :to="`/blogs?category=${category.slug}`"
        class="text-[13px] font-medium text-gray-600 hover:text-[#2FA4D9] transition-colors"
      >
        {{ localized(category, 'title') }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { BlogCategory } from "~/stores/blogs";
import { useBlogsContentStore } from "~/stores/blogsContent";
import { useLocalized } from "~/composables/useLocalized";

const blogsContentStore = useBlogsContentStore();
const { localized } = useLocalized();

const copy = computed(() => blogsContentStore.content);

defineProps<{
  categories: BlogCategory[];
}>();
</script>
