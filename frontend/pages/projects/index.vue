<template>
  <div class="bg-[#FAFAFA] min-h-screen pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2 text-neutral-800  mb-3">Our Projects</h1>
      <p class="text-neutral-500 P1">A Long description will be written here</p>
    </div>

    <!-- Projects Grid -->
    <div class="web-container mx-auto">
      <div
        v-if="displayedProjects.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-4"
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

// Use an existing image from assets as a placeholder
import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";

const currentPage = ref(1);
const itemsPerPage = 8; 

// Fully static projects array to match the provided screenshot
const basePosts = [
  { 
    id: 1, 
    imageSrc: blog1, 
    title: 'Empowering Dreams: A Visit to Ghunsa School', 
    description: 'Witnessing the transformative power of education in the heart...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 2, 
    imageSrc: blog2, 
    title: 'Green Initiatives for a Sustainable Future', 
    description: 'How we are integrating environmental awareness into...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 3, 
    imageSrc: blog1, 
    title: 'The Impact of Quality Teachers', 
    description: 'A look at our latest teacher training program results and...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 4, 
    imageSrc: blog1, 
    title: 'Bridging the Digital Divide in Nepal', 
    description: 'Providing high-speed internet and digital tools to remote...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 5, 
    imageSrc: blog1, 
    title: 'Green Initiatives for a Sustainable Future', 
    description: 'How we are integrating environmental awareness into...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 6, 
    imageSrc: blog1, 
    title: 'Empowering Dreams: A Visit to Ghunsa School', 
    description: 'Witnessing the transformative power of education in the heart...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 7, 
    imageSrc: blog1, 
    title: 'Bridging the Digital Divide in Nepal', 
    description: 'Providing high-speed internet and digital tools to remote...', 
    buttonLabel: 'Donate Now' 
  },
  { 
    id: 8, 
    imageSrc: blog1, 
    title: 'The Impact of Quality Teachers', 
    description: 'A look at our latest teacher training program results and...', 
    buttonLabel: 'Donate Now' 
  }
];

const projects = Array.from({ length: 80 }, (_, i) => ({
  ...basePosts[i % basePosts.length],
  id: i + 1,
}));

const totalPages = computed(() => Math.ceil(projects.length / itemsPerPage));

// Client-side pagination logic
const displayedProjects = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return projects.slice(startIndex, endIndex);
});

// Scroll to top of projects grid on page change
watch(currentPage, () => {
  if (import.meta.client) {
    const element = document.getElementById("projects-list");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
