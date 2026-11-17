import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { seoContentEn } from "~/content/en/seo";
import { seoContentNe } from "~/content/ne/seo";
import type { SeoContent } from "~/interfaces/seoInterface";

export const useSeoContentStore = defineLocalizedContentStore<SeoContent>(
  "seoContent",
  { en: seoContentEn, ne: seoContentNe }
);
