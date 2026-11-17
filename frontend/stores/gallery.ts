import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface GalleryAlbum {
  title: string;
  // Nepali siblings are nullable: an album may be published in English only,
  // and useLocalized() falls back to the English column when they are blank.
  title_ne: string | null;
  slug: string;
  description: string | null;
  description_ne: string | null;
  date: string;
  cover: string | null;
  photo_count: number;
  images?: string[];
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string[] | null;
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useGalleryStore = defineStore("gallery", () => {
  const loading = ref(false);
  const albums = ref<GalleryAlbum[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 8,
    total: 0,
  });

  const getAlbums = async (page: number = 1, perPage: number = 8) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/galleries", {
        params: {
          page,
          rowsPerPage: perPage,
        },
      });
      albums.value = response.data.data || [];

      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || albums.value.length,
        };
      }

      return albums.value;
    } catch (err) {
      console.error("Error fetching gallery albums:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getAlbumBySlug = async (slug: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get(`/site/galleries/${slug}`);
      return response.data.data as GalleryAlbum;
    } catch (err) {
      console.error("Error fetching gallery album:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    albums,
    pagination,
    getAlbums,
    getAlbumBySlug,
  };
});
