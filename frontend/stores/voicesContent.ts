import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { voicesContentEn } from "~/content/en/voices";
import { voicesContentNe } from "~/content/ne/voices";
import type { VoicesContent } from "~/interfaces/voicesInterface";

export const useVoicesContentStore = defineLocalizedContentStore<VoicesContent>(
  "voicesContent",
  { en: voicesContentEn, ne: voicesContentNe }
);
