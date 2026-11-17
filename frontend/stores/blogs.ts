import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface BlogCategory {
  title: string;
  title_ne: string | null;
  slug: string;
}

export interface Blog {
  title: string;
  // Nepali siblings are nullable: a record may be published in English only,
  // and useLocalized() falls back to the English column when they are blank.
  title_ne: string | null;
  short_description: string;
  short_description_ne: string | null;
  description?: string;
  description_ne?: string | null;
  slug: string;
  date: string;
  image: string | null;
  categories?: BlogCategory[];
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export const useBlogsStore = defineStore("blogs", () => {
  const loading = ref(false);
  const blogs = ref<Blog[]>([]);
  const pagination = ref<PaginationMeta>({
    current_page: 1,
    last_page: 1,
    per_page: 9,
    total: 0,
  });

  const getBlogs = async (page: number = 1, perPage: number = 9, category?: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/site/blogs", {
        params: {
          page,
          rowsPerPage: perPage,
          category,
        },
      });
      blogs.value = response.data.data || [];

      if (response.data.meta) {
        pagination.value = {
          current_page: response.data.meta.current_page || page,
          last_page: response.data.meta.last_page || 1,
          per_page: response.data.meta.per_page || perPage,
          total: response.data.meta.total || blogs.value.length,
        };
      }

      return blogs.value;
    } catch (err) {
      console.error("Error fetching blogs:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const getBlogBySlug = async (slug: string) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get(`/site/blogs/${slug}`);
      return response.data.data as Blog;
    } catch (err) {
      console.error("Error fetching blog:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    blogs,
    pagination,
    getBlogs,
    getBlogBySlug,
  };
});
