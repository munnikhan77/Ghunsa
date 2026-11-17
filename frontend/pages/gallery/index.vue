<template>
  <div class="bg-[#FAFAFA] pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center px-4">
      <h1 class="D2 text-neutral-900 mb-3">
        {{ content.headingLead }} <span class="text-primary">{{ content.headingAccent }}</span>
      </h1>
      <p class="text-neutral-500 P1 max-w-2xl mx-auto">{{ content.intro }}</p>
    </div>

    <div class="web-container mx-auto">
      <div v-if="loading" class="text-center py-16 text-neutral-500">{{ content.loadingAlbums }}</div>

      <template v-else>
        <div v-if="albums.length" id="gallery-list" class="w-full">
          <!-- Mobile: single column -->
          <div class="flex sm:hidden flex-col gap-4">
            <GalleryAlbumCard
              v-for="(album, index) in albums"
              :key="`m-${album.slug}`"
              :slug="album.slug"
              :title="localized(album, 'title')"
              :coverSrc="album.cover"
              :aspect="aspectFor(0, index, MOBILE_RATIOS)"
            />
          </div>

          <!-- Tablet: two columns -->
          <div class="hidden sm:grid lg:hidden grid-cols-2 gap-4">
            <div
              v-for="(column, colIndex) in columnsOf(2)"
              :key="`t-col-${colIndex}`"
              class="flex flex-col gap-4"
            >
              <GalleryAlbumCard
                v-for="(album, rowIndex) in column"
                :key="`t-${album.slug}`"
                :slug="album.slug"
                :title="localized(album, 'title')"
                :coverSrc="album.cover"
                :aspect="aspectFor(colIndex, rowIndex, MOBILE_RATIOS)"
              />
            </div>
          </div>

          <!-- Desktop: three columns -->
          <div class="hidden lg:grid grid-cols-3 gap-4">
            <div
              v-for="(column, colIndex) in columnsOf(3)"
              :key="`d-col-${colIndex}`"
              class="flex flex-col gap-4"
            >
              <GalleryAlbumCard
                v-for="(album, rowIndex) in column"
                :key="`d-${album.slug}`"
                :slug="album.slug"
                :title="localized(album, 'title')"
                :coverSrc="album.cover"
                :aspect="aspectFor(colIndex, rowIndex, DESKTOP_RATIOS)"
              />
            </div>
          </div>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">
          {{ content.emptyAlbums }}
        </div>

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
import { computed, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import UiPagination from "~/components/common/UiPagination.vue";
import GalleryAlbumCard from "~/components/gallery/GalleryAlbumCard.vue";
import { useGalleryStore, type GalleryAlbum } from "~/stores/gallery";
import { useGalleryContentStore } from "~/stores/galleryContent";
import { useLocalized } from "~/composables/useLocalized";
import { usePageSeo } from "~/composables/useLocalizedSeo";

const MOBILE_RATIOS = [1.4, 0.85];
const DESKTOP_RATIOS = [1.5, 1.1];

const galleryContentStore = useGalleryContentStore();
const content = computed(() => galleryContentStore.content);
const { localized } = useLocalized();

const galleryStore = useGalleryStore();
const { albums, pagination, loading } = storeToRefs(galleryStore);

const currentPage = ref(1);
const itemsPerPage = 8;

// Albums are dealt round-robin across the columns, so reading order runs
// left-to-right. Alternating the aspect ratio by (column + row) parity is what
// staggers the columns into the masonry look.
const columnsOf = (count: number): GalleryAlbum[][] => {
  const columns: GalleryAlbum[][] = Array.from({ length: count }, () => []);
  albums.value.forEach((album, index) => {
    columns[index % count]!.push(album);
  });
  return columns;
};

const aspectFor = (colIndex: number, rowIndex: number, ratios: number[]) =>
  ratios[(colIndex + rowIndex) % ratios.length]!;

await galleryStore.getAlbums(currentPage.value, itemsPerPage);

watch(currentPage, async (page) => {
  await galleryStore.getAlbums(page, itemsPerPage);
  if (import.meta.client) {
    document
      .getElementById("gallery-list")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Share/SEO tags in the reading language. The gallery keeps its own meta copy
// in content/<lang>/gallery.ts, so it is passed in rather than read from
// content/<lang>/seo.ts.
usePageSeo("gallery", () => ({
  title: content.value.metaTitle,
  description: content.value.metaDescription,
}));
</script>
