<template>
  <section class="web-container relative py-12 lg:py-20 select-none bg-white overflow-hidden">

    <div
      class="absolute top-0 left-0 w-[450px] h-[450px] bg-gradient-to-br from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <div
      class="absolute bottom-0 right-0 w-[450px] h-[450px] bg-gradient-to-tl from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14 relative">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-natural-900 tracking-tight mb-3">
        {{ copy.heading }}
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        {{ copy.intro }}
      </p>
    </div>

    <!-- Cards Grid -->
    <div v-if="blogs.length" :class="[
      'grid gap-6 relative',
      blogs.length === 1
        ? 'grid-cols-1 max-w-sm mx-auto'
        : blogs.length === 2
          ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
          : blogs.length === 3
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    ]">
      <NuxtLink
        v-for="blog in blogs"
        :key="blog.slug"
        :to="`/blogs/${blog.slug}`"
        class="bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-500 group cursor-pointer flex flex-col hover:scale-[1.02]"
      >
        <!-- Image -->
        <div class="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <img 
            :src="blog.image || placeholderImage" 
            :alt="blog.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <!-- Content -->
        <div class="p-6 flex flex-col flex-grow justify-between">
        <div v-if="blog.date" class="text-xs font-semibold text-gray-500 mb-2 tracking-wide">
        {{ blog.date }}
      </div>

          <div>
            <h3 class="text-base sm:text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
              {{ blog.title }}
            </h3>
            <p class="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
              {{ blog.excerpt }}
            </p>
          </div>

          <!-- Button -->
          <div class="flex items-center gap-1.5 text-[#2FA4D9] font-bold text-sm">
            <span>{{ copy.viewPost }}</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="text-center py-12 text-gray-500">{{ copy.empty }}</div>

    <!-- Bottom Button -->
    <div class="flex justify-center mt-12 relative">
      <NuxtLink 
        to="/blogs" 
        class="flex items-center gap-2 px-7 py-3 border border-[#2FA4D9] hover:bg-[#2FA4D9] text-[#2FA4D9] hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md group"
      >
        <span>{{ copy.viewAll }}</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </NuxtLink>
    </div>

  </section>
</template>
<script setup lang="ts">
import { computed } from "vue";
import placeholderImage from "assets/img/blogs/placeholder.png";
import { useBlogsStore, type Blog as BlogApiItem } from "~/stores/blogs";
import { useHomeContentStore } from "~/stores/homeContent";
import { useLocalized } from "~/composables/useLocalized";

const homeContentStore = useHomeContentStore();
const { localized, localizedDate } = useLocalized();

const copy = computed(() => homeContentStore.content.blogs);

interface BlogItem {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date?: string;
}

const blogsStore = useBlogsStore();

// Fetch during SSR too, so a page refresh always renders the latest blogs
// instead of stale hardcoded fallbacks.
const { data: latestBlogs } = await useAsyncData("home-latest-blogs", () =>
  blogsStore.getBlogs(1, 4)
);

const blogs = computed<BlogItem[]>(() => {
  const items = latestBlogs.value ?? blogsStore.blogs;

  return items.map((item: BlogApiItem) => ({
    slug: item.slug,
    // Nepali columns fall back to English when an editor left them blank.
    title: localized(item, "title"),
    excerpt: localized(item, "short_description"),
    image: item.image || placeholderImage,
    date: item.date ? localizedDate(item.date) : item.date,
  }));
});
</script>
