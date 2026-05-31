<template>
  <div class="bg-[#FAFAFA] min-h-screen pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2 text-neutral-800 mb-3">Our Projects</h1>
      <p class="text-neutral-500 P1">घुन्सा फाउन्डेसनले SEE विद्यार्थीहरूका लागि सञ्चालन गरेका निःशुल्क शैक्षिक अभियानहरू।</p>
    </div>

    <!-- Projects Grid -->
    <div class="web-container mx-auto">
      <div
        v-if="displayedProjects.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        id="projects-list"
      >
        <NuxtLink
          v-for="project in displayedProjects"
          :key="`${currentPage}-${project.id}`"
          :to="`/projects/${project.id}`"
          class="block h-full outline-none"
        >
          <ProjectCard
            :imageSrc="project.imageSrc"
            :title="project.title"
            :description="project.description"
            :buttonLabel="project.buttonLabel"
          />
        </NuxtLink>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center mt-12 sm:mt-16">
        <UiPagination
          v-model="currentPage"
          :total-items="projects.length"
          :items-per-page="itemsPerPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import UiPagination from "~/components/common/UiPagination.vue";
import ProjectCard from "~/components/projects/ProjectCard.vue";

import project1 from "~/assets/img/projects/project1.png";
import project2 from "~/assets/img/projects/project2.png";
import project3 from "~/assets/img/projects/image3.png";

const currentPage = ref(1);
const itemsPerPage = 8;

const projects = [
  {
    id: 1,
    imageSrc: project1,
    title: 'SEE Project - 2080',
    description: 'घुन्सा फाउन्डेसनको SEE लक्षित पहिलो शैक्षिक अभियान — Ambition Guru सँगको सहकार्यमा नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क अनलाइन कक्षा।',
    buttonLabel: 'थप जान्नुहोस्'
  },
  {
    id: 2,
    imageSrc: project2,
    title: 'SEE Project - 2081',
    description: 'Ambition Guru सँगको सहकार्यमा १,९३,१२८ विद्यार्थीहरू सहभागी। NTC सँगको साझेदारीमा विपन्न विद्यार्थीहरूलाई निःशुल्क डेटा।',
    buttonLabel: 'थप जान्नुहोस्'
  },
  {
    id: 3,
    imageSrc: project3,
    title: 'SEE Project - 2082',
    description: '१,५९,६५२ विद्यार्थी सहभागी। ३३ जिल्ला, २३१+ विद्यालय भ्रमण र १३,०००+ विद्यार्थीसँग प्रत्यक्ष संवाद।',
    buttonLabel: 'थप जान्नुहोस्'
  },
  {
    id: 2,
    imageSrc: project2,
    title: 'SEE Project - 2081',
    description: 'Ambition Guru सँगको सहकार्यमा १,९३,१२८ विद्यार्थीहरू सहभागी। NTC सँगको साझेदारीमा विपन्न विद्यार्थीहरूलाई निःशुल्क डेटा।',
    buttonLabel: 'थप जान्नुहोस्'
  },  {
    id: 3,
    imageSrc: project3,
    title: 'SEE Project - 2082',
    description: '१,५९,६५२ विद्यार्थी सहभागी। ३३ जिल्ला, २३१+ विद्यालय भ्रमण र १३,०००+ विद्यार्थीसँग प्रत्यक्ष संवाद।',
    buttonLabel: 'थप जान्नुहोस्'
  },  {
    id: 3,
    imageSrc: project3,
    title: 'SEE Project - 2082',
    description: '१,५९,६५२ विद्यार्थी सहभागी। ३३ जिल्ला, २३१+ विद्यालय भ्रमण र १३,०००+ विद्यार्थीसँग प्रत्यक्ष संवाद।',
    buttonLabel: 'थप जान्नुहोस्'
  },
];

const totalPages = computed(() => Math.ceil(projects.length / itemsPerPage));

const displayedProjects = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return projects.slice(startIndex, endIndex);
});

watch(currentPage, () => {
  if (import.meta.client) {
    const element = document.getElementById("projects-list");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
