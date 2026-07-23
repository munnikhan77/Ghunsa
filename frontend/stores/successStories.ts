import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface SuccessStoryApiItem {
  id: number;
  card_type: string | null;
  title: string;
  student_name: string | null;
  school_name: string | null;
  video_url: string | null;
  image: string | null;
}

export const useSuccessStoriesStore = defineStore("successStories", () => {
  const loading = ref(false);
  const successStories = ref<SuccessStoryApiItem[]>([]);

  const getSuccessStories = async (page: number = 1, perPage: number = 8) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/success-stories", {
        params: {
          page,
          rowsPerPage: perPage,
        },
      });
      successStories.value = response.data.data || [];
      return successStories.value;
    } catch (err) {
      console.error("Error fetching success stories:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    successStories,
    getSuccessStories,
  };
});
