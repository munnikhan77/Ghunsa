import { defineNuxtPlugin } from "#app";
import { useLanguageStore } from "~/stores/language";

/**
 * Stamps the reading language onto the URL of the page the visitor landed on.
 *
 * Route middleware does not re-run on the client for the first, server-rendered
 * route, so `middleware/language-url.global.ts` only covers later navigation.
 * Without this plugin a Nepali reader could copy a clean URL straight off the
 * landing page and the shared preview would come back in English.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:mounted", () => {
    const languageStore = useLanguageStore();
    languageStore.syncUrl(languageStore.selectedLanguage);
  });
});
