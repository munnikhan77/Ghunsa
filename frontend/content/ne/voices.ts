import type { VoicesContent } from "~/interfaces/voicesInterface";

export const voicesContentNe: VoicesContent = {
  heading: "हाम्रा आवाजहरू",
  intro:
    "विद्यार्थी, शिक्षक र अभिभावकहरूले आफ्नै शब्दमा सुनाएका आफ्नै कथाहरू।",
  allFilter: "सबै",
  seeAll: "सबै हेर्नुहोस्",
  loading: "आवाजहरू लोड हुँदैछन्...",
  empty: "अहिलेसम्म कुनै आवाज प्रकाशित भएको छैन।",
  closeAria: "भिडियो बन्द गर्नुहोस्",
  playAria: (title) => `${title} चलाउनुहोस्`,
};
