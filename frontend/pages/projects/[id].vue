<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div v-if="loading" class="text-center py-24 text-neutral-500">Loading project...</div>

    <div v-else-if="!project" class="flex flex-col items-center justify-center py-32 text-center">
      <h1 class="text-3xl font-bold text-gray-900 mb-4">Project not found</h1>
      <NuxtLink to="/projects" class="px-6 py-3 bg-[#2FA4D9] text-white rounded-full font-semibold hover:bg-[#258ab8] transition-colors">
        View all projects
      </NuxtLink>
    </div>

    <div v-else class="pt-10 lg:pt-16 pb-16 lg:pb-24 web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px] flex flex-col gap-10">

      <div class="w-full h-[300px] sm:h-[400px] lg:h-[480px] overflow-hidden">
        <img :src="project.image || placeholderImage" alt="Project Banner" class="w-full h-full object-contain" />
      </div>

      <div class="flex flex-col gap-5">
        <div class="inline-flex items-center gap-2 self-start">
          <span class="bg-[#E8F6FD] text-[#2FA4D9] text-[12px] font-bold px-3 py-1 rounded-full uppercase">
            घुन्सा फाउन्डेसन
          </span>
          <span class="w-1.5 h-1.5 rounded-full bg-[#2FA4D9] opacity-50"></span>
          <span class="text-gray-400 text-[12px] font-medium">परियोजना</span>
          <span class="text-gray-400 text-[12px] font-medium">·</span>
          <span class="text-gray-400 text-[12px] font-medium">{{ project.date }}</span>
        </div>

        <h1 class="text-[32px] sm:text-[38px] lg:text-[46px] font-extrabold text-gray-900 leading-[1.15]">
          {{ project.title }}
        </h1>

        <div class="w-14 h-1 rounded-full bg-secondary-500"></div>

        <div class="project-content text-[#5C6A7C] text-[15px] sm:text-[16px] leading-[1.85]" v-html="project.description" />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "#imports";
import { useProjectsStore } from "~/stores/projects";
import placeholderImage from "~/assets/img/projects/project1.png";

const route = useRoute();
const slug = String(route.params.id);

const projectsStore = useProjectsStore();
const project = ref<Awaited<ReturnType<typeof projectsStore.getProjectBySlug>> | null>(null);
const loading = ref(true);

try {
  project.value = await projectsStore.getProjectBySlug(slug);
} finally {
  loading.value = false;
}
</script>

<style scoped>
.project-content :deep(p) {
  margin-bottom: 1.25rem;
}
</style>
