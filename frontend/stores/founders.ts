import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";
import type { FounderApiItem } from "~/interfaces/founderInterface";

export const useFoundersStore = defineStore("founders", () => {
  const loading = ref(false);
  const founders = ref<FounderApiItem[]>([]);
  const loaded = ref(false);

  const getFounders = async () => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/founders");
      founders.value = response.data.data || [];
      loaded.value = true;
      return founders.value;
    } catch (err) {
      console.error("Error fetching founders:", err);
      founders.value = [];
      loaded.value = true;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    loaded,
    founders,
    getFounders,
  };
});
