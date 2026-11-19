import { defineNuxtPlugin } from "#app";
import { useLanguageStore } from "~/stores/language";

/**
 * Clears the `lang` query off the URL of the page the visitor landed on.
 *
 * Route middleware does not re-run on the client for the first, server-rendered
 * route, so `middleware/language-url.global.ts` only covers later navigation.
 * Without this plugin a `?lang=ne` arriving from a shared link would stay in
 * the address bar for as long as the visitor stayed on the landing page.
 */
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:mounted", () => {
    useLanguageStore().syncUrl();
  });
});
