import { computed, onMounted } from "vue";
import { useSettingsStore } from "~/stores/settings";
import { useLocalized } from "~/composables/useLocalized";

export function useGeneralSettings() {
  const settingsStore = useSettingsStore();
  const { localized } = useLocalized();

  onMounted(() => {
    if (!settingsStore.groups.general) {
      settingsStore.getSettingsByGroup("general").catch((err) => {
        console.error("Failed to load general settings:", err);
      });
    }
  });

  const getItem = (key: string) =>
    settingsStore.groups.general?.find((item) => item.key === key) ?? null;

  const isBlank = (value: unknown) =>
    value === null || value === undefined || String(value).trim() === "";

  /** English column, exactly as stored. */
  const getValue = (key: string) => {
    const value = getItem(key)?.value;
    return isBlank(value) ? null : (value as string);
  };

  /** Nepali column, exactly as stored. */
  const getValueNe = (key: string) => {
    const value = getItem(key)?.value_ne;
    return isBlank(value) ? null : (value as string);
  };

  /**
   * The column matching the selected language, falling back to English so a
   * half-translated setting still renders (see composables/useLocalized.ts).
   */
  const getLocalizedValue = (key: string) => {
    const item = getItem(key);
    if (!item) return null;
    const value = localized(item as unknown as Record<string, unknown>, "value");
    return isBlank(value) ? null : value;
  };

  const getImage = (key: string) => getItem(key)?.image ?? null;

  /** Rows of a `links` repeater setting, in the order the editor arranged them. */
  const getRows = (key: string) => {
    const extra = getItem(key)?.extra;
    if (!extra) return [];
    return (Array.isArray(extra) ? extra : Object.values(extra)) as Record<
      string,
      string
    >[];
  };

  const siteName = computed(() => getValue("sitename"));
  const siteNameNepali = computed(() => getValueNe("sitename"));
  const siteLogo = computed(() => getImage("sitelogo"));
  const favicon = computed(() => getImage("favicon"));
  const footerTitle = computed(() => getLocalizedValue("footer_title"));
  const footerDescription = computed(() => getLocalizedValue("footer_description"));
  const footerLongDescription = computed(() =>
    getLocalizedValue("footer_long_description")
  );
  const footerBgImage = computed(() => getImage("footer_bg_image"));
  const footerNavRows = computed(() => getRows("footer_nav_links"));
  const footerCopyright = computed(() => getLocalizedValue("footer_copyright"));
  const footerDeveloperLabel = computed(() =>
    getLocalizedValue("footer_developer_label")
  );
  const footerDeveloperName = computed(() =>
    getLocalizedValue("footer_developer_name")
  );
  const footerDeveloperUrl = computed(() => getValue("footer_developer_url"));
  const footerDeveloperLogo = computed(() => getImage("footer_developer_logo"));
  const address = computed(() => getLocalizedValue("address"));
  const email = computed(() => getValue("email"));
  const phone = computed(() => getValue("phone"));
  const map = computed(() => getValue("mapurl"));

  return {
    siteName,
    siteNameNepali,
    siteLogo,
    favicon,
    footerTitle,
    footerDescription,
    footerLongDescription,
    footerBgImage,
    footerNavRows,
    footerCopyright,
    footerDeveloperLabel,
    footerDeveloperName,
    footerDeveloperUrl,
    footerDeveloperLogo,
    address,
    email,
    phone,
    map,
  };
}
