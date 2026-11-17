import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { donateContentEn } from "~/content/en/donate";
import { donateContentNe } from "~/content/ne/donate";
import type { DonateContent } from "~/interfaces/donateInterface";

export const useDonateContentStore = defineLocalizedContentStore<DonateContent>(
  "donateContent",
  { en: donateContentEn, ne: donateContentNe }
);
