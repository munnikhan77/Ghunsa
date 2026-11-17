import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface VoiceCategoryApiItem {
  title: string;
  // Nepali siblings are nullable: a record may be published in English only,
  // and useLocalized() falls back to the English column when they are blank.
  title_ne: string | null;
  slug: string;
  short_description?: string | null;
  short_description_ne?: string | null;
}

export interface VoiceApiItem {
  id: number;
  card_type: string | null;
  card_type_ne: string | null;
  title: string;
  title_ne: string | null;
  student_name: string | null;
  student_name_ne: string | null;
  school_name: string | null;
  school_name_ne: string | null;
  video_url: string | null;
  image: string | null;
  categories?: VoiceCategoryApiItem[];
}

/** One homepage row: a category plus the few voices shown under it. */
export interface VoiceSectionApiItem extends VoiceCategoryApiItem {
  total: number;
  voices: VoiceApiItem[];
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useVoicesStore = defineStore("voices", () => {
  const loading = ref(false);
  const voices = ref<VoiceApiItem[]>([]);
  const sections = ref<VoiceSectionApiItem[]>([]);
  const categories = ref<VoiceCategoryApiItem[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 8,
    total: 0,
  });

  /** The /voices grid: one page of voices, optionally narrowed to a category. */
  const getVoices = async (
    page: number = 1,
    perPage: number = 8,
    category?: string
  ) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/voices", {
        params: {
          page,
          rowsPerPage: perPage,
          category: category || undefined,
        },
      });
      voices.value = response.data.data || [];

      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || voices.value.length,
        };
      }

      return voices.value;
    } catch (err) {
      console.error("Error fetching voices:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * The homepage block: every category that has something published, each with
   * its newest few voices. Empty categories never reach the website.
   */
  const getSections = async (perCategory: number = 4) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/voices/sections", {
        params: { perCategory },
      });
      sections.value = response.data.data || [];
      return sections.value;
    } catch (err) {
      console.error("Error fetching voice sections:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /** Filter chips for /voices. */
  const getCategories = async () => {
    const { $api } = useNuxtApp();
    try {
      const response = await $api.get("/site/voice-categories");
      categories.value = response.data.data || [];
      return categories.value;
    } catch (err) {
      console.error("Error fetching voice categories:", err);
      throw err;
    }
  };

  return {
    loading,
    voices,
    sections,
    categories,
    pagination,
    getVoices,
    getSections,
    getCategories,
  };
});
