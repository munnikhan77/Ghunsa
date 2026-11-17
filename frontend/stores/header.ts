import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { headerContentEn } from "~/content/en/header";
import { headerContentNe } from "~/content/ne/header";
import type { HeaderContent } from "~/interfaces/headerInterface";

export const useHeaderStore = defineLocalizedContentStore<HeaderContent>(
  "header",
  { en: headerContentEn, ne: headerContentNe }
);
