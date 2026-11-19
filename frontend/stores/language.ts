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

  // The query is dropped from the address bar as soon as the page is mounted
  // (see `syncUrl`), so it can no longer be re-read on the next request. The
  // cookie takes over from here, which is what keeps a shared Nepali link
  // reading in Nepali after a reload. Client-only: the server must not write
  // this cookie onto a messenger's or crawler's preview fetch.
  if (import.meta.client && injectedLanguage) {
    cookie.value = injectedLanguage;
  }

  const isNepali = computed(() => selectedLanguage.value === "ne");

  // The reading language is kept OUT of the address bar in both languages: the
  // cookie already carries it across requests, so the URL a visitor sees and
  // copies stays clean. Links built for sharing still spell the language out —
  // see `useShareLink` — because the messenger fetching them has no cookie.
  // All this does is clear a `lang` query once it has been read.
  const router = useRouter();

  const syncUrl = () => {
    if (!import.meta.client) return;

    const current = router.currentRoute.value;
    if (current.query.lang === undefined) return;

    const query = { ...current.query };
    delete query.lang;

    // replace(), not push(): the query is an implementation detail and should
    // not be a step the back button has to walk through.
    router.replace({ path: current.path, query, hash: current.hash });
  };

  const setLanguage = (lang: Language) => {
    selectedLanguage.value = lang;
    cookie.value = lang;
    syncUrl();
  };

  return {
    selectedLanguage,
    isNepali,
    setLanguage,
    syncUrl,
  };
});
