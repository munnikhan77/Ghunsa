import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { contactContentEn } from "~/content/en/contact";
import { contactContentNe } from "~/content/ne/contact";
import type { ContactContent } from "~/interfaces/contactInterface";

export const useContactContentStore =
  defineLocalizedContentStore<ContactContent>("contactContent", {
    en: contactContentEn,
    ne: contactContentNe,
  });
