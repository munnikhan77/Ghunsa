import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface EventItem {
  title: string;
  // Nepali siblings are nullable: a record may be published in English only,
  // and useLocalized() falls back to the English column when they are blank.
  title_ne: string | null;
  short_description: string;
  short_description_ne: string | null;
  description?: string;
  description_ne?: string | null;
  slug: string;
  date: string;
  image: string | null;
  images?: string[];
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useEventsStore = defineStore("events", () => {
  const loading = ref(false);
  const events = ref<EventItem[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 9,
    total: 0,
  });

  const getEvents = async (page: number = 1, perPage: number = 9) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/events", {
        params: {
          page,
          rowsPerPage: perPage,
        },
      });
      events.value = response.data.data || [];

      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || events.value.length,
        };
      }

      return events.value;
    } catch (err) {
      console.error("Error fetching events:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getEventBySlug = async (slug: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get(`/site/events/${slug}`);
      return response.data.data as EventItem;
    } catch (err) {
      console.error("Error fetching event:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    events,
    pagination,
    getEvents,
    getEventBySlug,
  };
});
