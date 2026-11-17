import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface SettingItem {
  key: string;
  label: string;
  type: string;
  value: string | null;
  /** Nepali text for this setting; null when the editor filled English only. */
  value_ne: string | null;
  image: string | null;
  /**
   * Repeater payload: an object keyed by platform for `social_links`, an
   * ordered array of rows for `links` (footer navigation).
   */
  extra: Record<string, string> | Record<string, string>[] | null;
}

export const useSettingsStore = defineStore("settings", () => {
  const loading = ref(false);
  const groups = ref<Record<string, SettingItem[]>>({});

  const getSettingsByGroup = async (group: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get(`/site/settings/${group}`);
      const items: SettingItem[] = response.data.data || [];
      groups.value = { ...groups.value, [group]: items };
      return items;
    } catch (err) {
      console.error(`Error fetching "${group}" settings:`, err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    groups,
    getSettingsByGroup,
  };
});
