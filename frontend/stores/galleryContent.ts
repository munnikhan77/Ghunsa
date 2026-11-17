import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { galleryContentEn } from "~/content/en/gallery";
import { galleryContentNe } from "~/content/ne/gallery";
import type { GalleryContent } from "~/interfaces/galleryInterface";

export const useGalleryContentStore = defineLocalizedContentStore<GalleryContent>(
  "galleryContent",
  { en: galleryContentEn, ne: galleryContentNe }
);
