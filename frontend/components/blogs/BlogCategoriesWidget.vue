<template>
  <div
    v-if="categories.length"
    class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50"
  >
    <h4 class="font-bold text-gray-900 mb-5 text-[15px]">Categories</h4>
    <div class="flex flex-col gap-3">
      <NuxtLink
        v-for="category in categories"
        :key="category.slug"
        :to="`/blogs?category=${category.slug}`"
        class="text-[13px] font-medium text-gray-600 hover:text-[#2FA4D9] transition-colors"
      >
        {{ category.title }}
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BlogCategory } from "~/stores/blogs";

defineProps<{
  categories: BlogCategory[];
}>();
</script>
