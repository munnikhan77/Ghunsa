<template>
  <div class="bg-[#FAFAFA] min-h-screen ">
    <div v-if="loading" class="text-center py-24 text-neutral-500">{{ copy.detailLoading }}</div>

    <div v-else-if="!blog" class="text-center py-24 text-neutral-500">{{ copy.notFound }}</div>

    <div v-else class="web-container mx-auto px-4 sm:px-6 lg:px-[120px]">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">

        <!-- Left Column: Main Blog Content -->
        <div class="flex flex-col gap-6">
          <!-- Hero Image -->
          <img :src="blog.image || placeholderImage" :alt="copy.heroAlt" class="w-full h-auto max-h-[450px] object-contain rounded-[24px]" />

          <!-- Title & Meta -->
          <div class="flex flex-col gap-4 mt-2">
            <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight">
              {{ localized(blog, 'title') }}
            </h1>
            <div class="flex flex-wrap items-center gap-3">
              <!-- Date Tag -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                {{ localizedDate(blog.date) }}
              </div>

              <!-- Author Tag (static) -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                {{ copy.author }}
              </div>

              <!-- Category Tags -->
              <NuxtLink
                v-for="category in blog.categories"
                :key="category.slug"
                :to="`/blogs?category=${category.slug}`"
                class="bg-[#EAF6FC] text-[#2FA4D9] text-[13px] font-medium px-4 py-1.5 rounded-full hover:bg-[#2FA4D9] hover:text-white transition-colors"
              >
                {{ localized(category, 'title') }}
              </NuxtLink>
            </div>
          </div>

          <!-- Blog Body -->
          <div class="blog-content text-[#5C6A7C] text-[15px] sm:text-base leading-relaxed" v-html="localized(blog, 'description')" />
        </div>

        <!-- Right Column: Sidebar -->
        <div class="flex flex-col gap-6">

          <BlogCategoriesWidget :categories="blog.categories ?? []" />

          <!-- Recent Posts -->
          <div v-if="recentPosts.length" class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-5 text-[15px]">{{ copy.recentPosts }}</h4>
            <div class="flex flex-col gap-5">
              <NuxtLink v-for="rp in recentPosts" :key="rp.slug" :to="`/blogs/${rp.slug}`" class="flex items-start gap-3 cursor-pointer group">
                <img :src="rp.image || placeholderImage" class="w-20 h-[56px] object-cover  rounded-md" />
                <div class="flex flex-col gap-1">
                  <h5 class="text-[12px] font-bold text-gray-900 leading-snug group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
                    {{ localized(rp, 'title') }}
                  </h5>
                  <span class="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">{{ localizedDate(rp.date) }}</span>
                </div>
              </NuxtLink>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { useBlogsStore } from "~/stores/blogs";
import placeholderImage from "assets/img/blogs/placeholder.png";
import BlogCategoriesWidget from "~/components/blogs/BlogCategoriesWidget.vue";
import { useBlogsContentStore } from "~/stores/blogsContent";
import { useLocalized } from "~/composables/useLocalized";
import { useLocalizedSeo } from "~/composables/useLocalizedSeo";

const blogsContentStore = useBlogsContentStore();
const { localized, localizedDate } = useLocalized();

const copy = computed(() => blogsContentStore.content);

const route = useRoute();
const slug = String(route.params.id);

const blogsStore = useBlogsStore();
const blog = ref<Awaited<ReturnType<typeof blogsStore.getBlogBySlug>> | null>(null);
const recentPosts = ref<typeof blogsStore.blogs>([]);
const loading = ref(true);

try {
  const [blogResult, recentResult] = await Promise.all([
    blogsStore.getBlogBySlug(slug),
    blogsStore.getBlogs(1, 6),
  ]);
  blog.value = blogResult;
  recentPosts.value = recentResult.filter((post) => post.slug !== slug);
} finally {
  loading.value = false;
}

// The preview card for a shared post. Everything comes from the row in the
// reading language (`localized` falls back to English when a Nepali column is
// empty), so a Nepali reader's link previews in Nepali.
useLocalizedSeo(() => ({
  title: localized(blog.value, "title") || copy.value.notFound,
  description:
    localized(blog.value, "short_description") ||
    localized(blog.value, "description"),
  image: blog.value?.image ?? undefined,
  type: "article",
  appendSiteName: true,
}));
</script>

<style scoped>
.blog-content :deep(p) {
  margin-bottom: 1.25rem;
}
</style>
