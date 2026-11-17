<template>
  <div class="bg-white min-h-screen">
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] py-10 lg:py-14">
      <div v-if="loading" class="text-center py-24 text-neutral-500">{{ content.loadingAlbum }}</div>

      <div
        v-else-if="!album"
        class="flex flex-col items-center justify-center py-32 text-center"
      >
        <h1 class="text-3xl font-bold text-gray-900 mb-4">{{ content.notFoundTitle }}</h1>
        <p class="text-neutral-500 mb-8">{{ content.notFoundBody }}</p>
        <NuxtLink
          to="/gallery"
          class="px-6 py-3 bg-primary-500 text-white rounded-full font-semibold hover:bg-[#258ab8] transition-colors"
        >
          {{ content.backToAllAlbums }}
        </NuxtLink>
      </div>

      <template v-else>
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-5">
          <ol class="flex flex-wrap items-center gap-2 text-[13px] text-neutral-400">
            <li>
              <NuxtLink to="/" class="hover:text-primary transition-colors">{{ content.breadcrumbHome }}</NuxtLink>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <NuxtLink to="/gallery" class="hover:text-primary transition-colors">{{ content.breadcrumbGallery }}</NuxtLink>
            </li>
            <li aria-hidden="true">/</li>
            <li class="text-neutral-500" aria-current="page">{{ albumTitle }}</li>
          </ol>
        </nav>

        <h1 class="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight">
          {{ albumTitle }}
        </h1>

        <p
          v-if="albumDescription"
          class="mt-4 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px] whitespace-pre-line"
        >
          {{ albumDescription }}
        </p>

        <div
          v-if="images.length"
          class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <button
            v-for="(image, index) in images"
            :key="index"
            type="button"
            class="group relative w-full aspect-[448/280] min-w-0 overflow-hidden rounded-xl bg-gray-100 cursor-pointer"
            :aria-label="content.openPhotoAria(index + 1, images.length)"
            @click="activeIndex = index"
          >
            <img
              :src="image"
              :alt="content.photoAlt(albumTitle, index + 1)"
              loading="lazy"
              class="absolute inset-0 h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
            />
          </button>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">
          {{ content.emptyPhotos }}
        </div>

        <GalleryLightbox
          v-model="activeIndex"
          :images="images"
          :alt="albumTitle"
          :close-label="content.closeAria"
          :prev-label="content.prevAria"
          :next-label="content.nextAria"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import GalleryLightbox from "~/components/gallery/GalleryLightbox.vue";
import { useGalleryStore, type GalleryAlbum } from "~/stores/gallery";
import { useGalleryContentStore } from "~/stores/galleryContent";
import { useLocalized } from "~/composables/useLocalized";
import { useLocalizedSeo } from "~/composables/useLocalizedSeo";

const route = useRoute();
const galleryContentStore = useGalleryContentStore();
const content = computed(() => galleryContentStore.content);
const { localized } = useLocalized();

const galleryStore = useGalleryStore();
const { loading } = storeToRefs(galleryStore);

const album = ref<GalleryAlbum | null>(null);
const activeIndex = ref<number | null>(null);

try {
  album.value = await galleryStore.getAlbumBySlug(String(route.params.slug));
} catch {
  album.value = null;
}

const images = computed(() => album.value?.images ?? []);
const albumTitle = computed(() => localized(album.value, "title"));
const albumDescription = computed(() => localized(album.value, "description"));

// The preview card for a shared album: the album's own SEO fields when an
// editor filled them, otherwise its localized title and description, so a
// Nepali reader's link previews in Nepali.
useLocalizedSeo(() => ({
  title: album.value
    ? album.value.seo_title || albumTitle.value
    : content.value.notFoundTitle,
  description: album.value?.seo_description || albumDescription.value,
  image: album.value?.cover ?? images.value[0] ?? undefined,
  type: "article",
  appendSiteName: true,
}));
</script>
