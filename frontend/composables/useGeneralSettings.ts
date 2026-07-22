import { computed, onMounted } from "vue";
import { useSettingsStore } from "~/stores/settings";

export function useGeneralSettings() {
  const settingsStore = useSettingsStore();

  onMounted(() => {
    if (!settingsStore.groups.general) {
      settingsStore.getSettingsByGroup("general").catch((err) => {
        console.error("Failed to load general settings:", err);
      });
    }
  });

  const getValue = (key: string) =>
    settingsStore.groups.general?.find((item) => item.key === key)?.value ?? null;

  const getImage = (key: string) =>
    settingsStore.groups.general?.find((item) => item.key === key)?.image ?? null;

  const siteName = computed(() => getValue("sitename"));
  const siteLogo = computed(() => getImage("sitelogo"));
  const favicon = computed(() => getImage("favicon"));
  const footerTitle = computed(() => getValue("footer_title"));
  const footerDescription = computed(() => getValue("footer_description"));
  const footerLongDescription = computed(() => getValue("footer_long_description"));
  const address = computed(() => getValue("address"));
  const email = computed(() => getValue("email"));
  const phone = computed(() => getValue("phone"));
  const map = computed(() => getValue('mapurl'))

  return {
    siteName,
    siteLogo,
    favicon,
    footerTitle,
    footerDescription,
    footerLongDescription,
    address,
    email,
    phone,
    map,
  };
}
