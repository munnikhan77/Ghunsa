import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { aboutContentEn } from "~/content/en/about";
import { aboutContentNe } from "~/content/ne/about";
import type { AboutContent } from "~/interfaces/aboutInterface";

export const useAboutContentStore = defineLocalizedContentStore<AboutContent>(
  "aboutContent",
  { en: aboutContentEn, ne: aboutContentNe }
);
