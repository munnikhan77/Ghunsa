import { defineNuxtRouteMiddleware, navigateTo } from "#imports";
import { useLanguageStore } from "~/stores/language";

/**
 * Keeps `?lang=ne` on the URL while a visitor reads in Nepali.
 *
 * Without this, a visitor whose language came from the cookie would copy a
 * clean URL out of the address bar; the messenger or crawler that fetches it
 * has no cookie, so the preview card — and the page the next reader lands on —
 * would come back in English. Stamping the query onto client-side navigation
 * means every URL the visitor can copy already says which language it is.
 *
 * Client-only on purpose: redirecting during SSR would add a hop to every
 * Nepali page load, and the server already resolves the language from the
 * cookie, so the rendered tags are correct either way.
 */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return;

  const { selectedLanguage } = useLanguageStore();
  const current = String(to.query.lang ?? "");

  if (selectedLanguage === "ne" && current !== "ne") {
    return navigateTo(
      { path: to.path, query: { ...to.query, lang: "ne" }, hash: to.hash },
      { replace: true }
    );
  }

  // An explicit `?lang=ne` left over from a shared link, after the visitor has
  // switched back to English, would otherwise keep re-selecting Nepali on reload.
  if (selectedLanguage === "en" && current === "ne") {
    const query = { ...to.query };
    delete query.lang;

    return navigateTo({ path: to.path, query, hash: to.hash }, { replace: true });
  }
});
