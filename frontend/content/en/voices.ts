import type { VoicesContent } from "~/interfaces/voicesInterface";

export const voicesContentEn: VoicesContent = {
  heading: "Our Voices",
  intro:
    "Students, teachers and families telling their own story — in their own words.",
  allFilter: "All",
  seeAll: "See all",
  loading: "Loading voices...",
  empty: "No voices published yet.",
  closeAria: "Close video",
  playAria: (title) => `Play ${title}`,
};
