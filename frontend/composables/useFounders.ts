import { computed } from "vue";
import { storeToRefs } from "pinia";
import type { VisionExperienceData } from "~/components/about/AboutVisionExperience.vue";
import { useFoundersStore } from "~/stores/founders";
import { useLocalized } from "~/composables/useLocalized";

/**
 * Founders from the API, mapped into the shape the vision/founder section
 * renders and switched to the reader's language.
 *
 * Both the home page and the about page show the same list, so the fetch is
 * shared here: the store is only hit when it has not loaded yet, and the
 * mapping is a computed so switching language re-renders without refetching.
 */
export const useFounders = async () => {
  const store = useFoundersStore();
  const { founders: rows, loading } = storeToRefs(store);
  const { localized } = useLocalized();

  if (!store.loaded) {
    try {
      await store.getFounders();
    } catch {
      // The store already logged it and left the list empty; the section
      // hides itself rather than breaking the page around it.
    }
  }

  const founders = computed<VisionExperienceData[]>(() =>
    rows.value.map((row) => ({
      sectionTitle: localized(row, "section_title"),
      quoteText: localized(row, "quote"),
      founderName: localized(row, "name"),
      founderTitle: localized(row, "designation"),
      founderLink: row.link || undefined,
      imageSrc: row.image || "",
    }))
  );

  return { founders, loading };
};
