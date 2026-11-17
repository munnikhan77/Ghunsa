import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { homeContentEn } from "~/content/en/home";
import { homeContentNe } from "~/content/ne/home";
import type { HomeContent } from "~/interfaces/homeInterface";

export const useHomeContentStore = defineLocalizedContentStore<HomeContent>(
  "homeContent",
  { en: homeContentEn, ne: homeContentNe }
);
