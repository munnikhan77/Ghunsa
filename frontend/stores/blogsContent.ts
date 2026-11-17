import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { blogsContentEn } from "~/content/en/blogs";
import { blogsContentNe } from "~/content/ne/blogs";
import type { BlogsContent } from "~/interfaces/blogsInterface";

export const useBlogsContentStore = defineLocalizedContentStore<BlogsContent>(
  "blogsContent",
  { en: blogsContentEn, ne: blogsContentNe }
);
