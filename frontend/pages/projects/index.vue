<template>
  <div class="bg-[#FAFAFA]  pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2 text-neutral-800 mb-3">{{ copy.heading }}</h1>
      <p class="text-neutral-500 P1">{{ copy.intro }}</p>
    </div>

    <!-- Projects Grid -->
    <div class="web-container mx-auto">
      <div v-if="loading" class="text-center py-16 text-neutral-500">{{ copy.loading }}</div>

      <template v-else>
        <div
          v-if="projects.length"
          id="projects-list"
          :class="[
            'gap-6',
            projects.length <= 3
              ? 'flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          ]"
        >
          <NuxtLink
            v-for="project in projects"
            :key="project.slug"
            :to="`/projects/${project.slug}`"
            :class="[
              'block h-full outline-none',
              projects.length <= 3 ? 'w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] flex-shrink-0' : ''
            ]"
          >
            <ProjectCard
              :imageSrc="project.image || placeholderImage"
              :title="localized(project, 'title')"
              :description="localized(project, 'short_description')"
              :buttonLabel="copy.cardButton"
            />
          </NuxtLink>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">{{ copy.empty }}</div>

        <!-- Pagination -->
        <div v-if="pagination.last_page > 1" class="flex justify-center mt-12 sm:mt-16">
          <UiPagination
            v-model="currentPage"
            :total-items="pagination.total"
            :items-per-page="pagination.per_page"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import UiPagination from "~/components/common/UiPagination.vue";
import ProjectCard from "~/components/projects/ProjectCard.vue";
import { useProjectsStore } from "~/stores/projects";
import placeholderImage from "~/assets/img/projects/project1.png";
import { useProjectsContentStore } from "~/stores/projectsContent";
import { useLocalized } from "~/composables/useLocalized";

import { usePageSeo } from "~/composables/useLocalizedSeo";
const projectsContentStore = useProjectsContentStore();
const { localized } = useLocalized();

const copy = computed(() => projectsContentStore.content);

const projectsStore = useProjectsStore();
const { projects, pagination, loading } = storeToRefs(projectsStore);

const currentPage = ref(1);
const itemsPerPage = 8;

await projectsStore.getProjects(currentPage.value, itemsPerPage);

watch(currentPage, async (page) => {
  await projectsStore.getProjects(page, itemsPerPage);
  if (import.meta.client) {
    const element = document.getElementById("projects-list");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("projects");
</script>
