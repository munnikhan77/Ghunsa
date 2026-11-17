<template>
  <div class="bg-[#FAFAFA] pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2  text-black mb-3">{{ copy.heading }}</h1>
      <p class="P2 text-neutral-500">
        {{ copy.intro }}
      </p>
    </div>

    <!-- Blog Grid -->
    <div class="web-container mx-auto">
      <div v-if="loading" class="text-center py-16 text-neutral-500">{{ copy.loading }}</div>

      <template v-else>
        <div v-if="activeCategory" class="mb-6 flex items-center gap-3">
          <span class="text-sm text-neutral-500">{{ copy.filteringBy }}</span>
          <span class="bg-[#EAF6FC] text-[#2FA4D9] text-[13px] font-medium px-4 py-1.5 rounded-full">
            {{ activeCategory }}
          </span>
          <NuxtLink to="/blogs" class="text-sm text-neutral-400 hover:text-neutral-600 underline">
            {{ copy.clearFilter }}
          </NuxtLink>
        </div>

        <div
          v-if="blogs.length"
          :key="`page-${pagination.current_page}`"
          id="featured-posts"
          :class="[
            'gap-6 xl:gap-4',
            blogs.length <= 3
              ? 'flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          ]"
        >
          <NuxtLink
            v-for="blog in blogs"
            :key="blog.slug"
            :to="`/blogs/${blog.slug}`"
            :class="[
              'block h-full outline-none',
              blogs.length <= 3 ? 'w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-12px)] flex-shrink-0' : ''
            ]"
          >
            <BlogCard
              :imageSrc="blog.image || placeholderImage"
              :title="localized(blog, 'title')"
              :description="localized(blog, 'short_description')"
              :date="localizedDate(blog.date)"
            />
          </NuxtLink>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">{{ copy.empty }}</div>

        <!-- Pagination -->
        <div v-if="pagination.last_page > 1" class="flex justify-center mt-12 sm:mt-16">
          <UiPagination
            v-model="currentPage"
            :total-items="pagination.total"
            :items-per-page="pagination.per_page"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from "vue";
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import UiPagination from "~/components/common/UiPagination.vue";
import BlogCard from "~/components/blogs/BlogCard.vue";
import { useBlogsStore } from "~/stores/blogs";
import placeholderImage from "assets/img/blogs/placeholder.png";
import { useBlogsContentStore } from "~/stores/blogsContent";
import { useLocalized } from "~/composables/useLocalized";

import { usePageSeo } from "~/composables/useLocalizedSeo";
const blogsContentStore = useBlogsContentStore();
const { localized, localizedDate } = useLocalized();

const copy = computed(() => blogsContentStore.content);

const route = useRoute();
const blogsStore = useBlogsStore();
const { blogs, pagination, loading } = storeToRefs(blogsStore);

const currentPage = ref(1);
const itemsPerPage = 8;
const activeCategory = computed(() => (route.query.category as string) || null);

await blogsStore.getBlogs(currentPage.value, itemsPerPage, activeCategory.value ?? undefined);

watch(currentPage, async (page) => {
  await blogsStore.getBlogs(page, itemsPerPage, activeCategory.value ?? undefined);
  if (import.meta.client) {
    const element = document.getElementById("featured-posts");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

watch(activeCategory, async (category) => {
  currentPage.value = 1;
  await blogsStore.getBlogs(currentPage.value, itemsPerPage, category ?? undefined);
});

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("blogs");
</script>
