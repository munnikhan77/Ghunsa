import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { useCookie, useRequestURL, useRouter } from "#imports";
import type { Language } from "~/interfaces/languageInterface";

// Language is persisted in a COOKIE (not localStorage) so the value is
// available during SSR. Reading localStorage before hydration would make the
// first client render differ from the server HTML, forcing Vue to discard and
// re-render the app — visible as a flash of the wrong language on every load.
const COOKIE_KEY = "selectedLanguage";
const VALID_LANGUAGES: Language[] = ["en", "ne"];

export const useLanguageStore = defineStore("language", () => {
  const cookie = useCookie<string>(COOKIE_KEY, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    default: () => "en",
  });

  // A shared Nepali link carries `?lang=ne`. Messengers fetch the link without
  // the visitor's cookie, so the query is the only way the server knows to
  // render the Nepali page for that preview. The query wins over the cookie but
  // is not written back to it: opening someone else's link should not
  // permanently switch the visitor's own language.
  //
  // Read off the request URL rather than useRoute(): this store is also built
  // from route middleware, where useRoute() reports the route being left and
  // Nuxt warns about it.
  const queryLanguage = String(
    useRequestURL().searchParams.get("lang") ?? ""
  ).toLowerCase();
  const injectedLanguage = VALID_LANGUAGES.includes(queryLanguage as Language)
    ? (queryLanguage as Language)
    : null;

  const selectedLanguage = ref<Language>(
    injectedLanguage ??
      (VALID_LANGUAGES.includes(cookie.value as Language)
        ? (cookie.value as Language)
        : "en")
  );

  const isNepali = computed(() => selectedLanguage.value === "ne");

  // Keep the address bar in step with the reading language, so whatever the
  // visitor copies out of it carries that language to the next reader (and to
  // the crawler that builds the preview card). `ne` is spelled out; `en` is the
  // server default, so its links stay clean.
  const router = useRouter();

  const syncUrl = (lang: Language) => {
    if (!import.meta.client) return;

    const current = router.currentRoute.value;
    const query = { ...current.query };

    if (lang === "ne") {
      if (query.lang === "ne") return;
      query.lang = "ne";
    } else {
      if (query.lang === undefined) return;
      delete query.lang;
    }

    // replace(), not push(): switching language is not a step in history the
    // back button should have to walk through.
    router.replace({ path: current.path, query, hash: current.hash });
  };

  const setLanguage = (lang: Language) => {
    selectedLanguage.value = lang;
    cookie.value = lang;
    syncUrl(lang);
  };

  return {
    selectedLanguage,
    isNepali,
    setLanguage,
    syncUrl,
  };
});
