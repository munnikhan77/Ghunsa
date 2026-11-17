import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { commonContentEn } from "~/content/en/common";
import { commonContentNe } from "~/content/ne/common";
import type { CommonContent } from "~/interfaces/commonInterface";

export const useCommonContentStore =
  defineLocalizedContentStore<CommonContent>("commonContent", {
    en: commonContentEn,
    ne: commonContentNe,
  });
