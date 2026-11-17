import { defineStore } from "pinia";
import { computed } from "vue";
import { useLanguageStore } from "~/stores/language";
import type { Language } from "~/interfaces/languageInterface";

// Shared factory for content stores that only need to expose static,
// language-keyed content. Each domain store built with this stays a couple of
// lines (see stores/header.ts) and reads from the single selectedLanguage
// state in stores/language.ts.
//
// To move a domain from static to API/DB-backed content later, replace its
// `contentByLanguage` map with a fetched ref inside that domain's own store —
// consumers keep reading `store.content` unchanged.
export function defineLocalizedContentStore<T>(
  id: string,
  contentByLanguage: Record<Language, T>
) {
  return defineStore(id, () => {
    const languageStore = useLanguageStore();

    const content = computed<T>(
      () => contentByLanguage[languageStore.selectedLanguage]
    );

    return { content };
  });
}
