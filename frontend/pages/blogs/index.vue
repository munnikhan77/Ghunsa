<template>
  <div class="bg-[#FAFAFA] min-h-screen py-12 lg:py-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3">Our Latest Blogs</h1>
      <p class="text-gray-500 text-sm sm:text-base">A Long description will be written here</p>
    </div>

    <!-- Blog Grid -->
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px]">
      <div
        v-if="displayedPosts.length"
        :key="`page-${currentPage}`"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8"
        id="featured-posts"
      >
        <NuxtLink
          v-for="post in displayedPosts"
          :key="`${currentPage}-${post.id}`"
          :to="`/blogs/${post.id}`"
          class="block h-full outline-none"
        >
          <BlogCard
            :imageSrc="post.imageSrc"
            :title="post.heading"
            :description="post.shortDescription"
          />
        </NuxtLink>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center mt-12 sm:mt-16">
        <UiPagination
          v-model="currentPage"
          :total-items="posts.length"
          :items-per-page="itemsPerPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import UiPagination from "~/components/common/UiPagination.vue";
import BlogCard from "~/components/blogs/BlogCard.vue";

import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";
import blog3 from "~/assets/img/blogs/blog3.png";
import blog4 from "~/assets/img/blogs/blog3.png";


const currentPage = ref(1);
const itemsPerPage = 8; 

const posts = [
  {
    id: 1,
    imageSrc: blog1,
    heading: 'Empowering Dreams: A Visit to Ghunsa School',
    shortDescription: 'Witnessing the transformative power of education in the heart of the community...'
  },
  {
    id: 2,
    imageSrc: blog2,
    heading: 'Green Initiatives for a Sustainable Future',
    shortDescription: 'How we are integrating environmental awareness into everyday life...'
  },
  {
    id: 3,
    imageSrc: blog3,
    heading: 'The Impact of Quality Teachers',
    shortDescription: 'A look at our latest teacher training program results and progress...'
  },
  {
    id: 4,
    imageSrc: blog4,
    heading: 'Bridging the Digital Divide in Nepal',
    shortDescription: 'Providing high-speed internet and digital tools to remote areas...'
  },
  {
    id: 5,
    imageSrc: blog1,
    heading: 'Empowering Dreams: A Visit to Ghunsa School',
    shortDescription: 'Witnessing the transformative power of education in the heart of the community...'
  },
  {
    id: 6,
    imageSrc: blog1,
    heading: 'Green Initiatives for a Sustainable Future',
    shortDescription: 'How we are integrating environmental awareness into everyday life...'
  },
  {
    id: 7,
    imageSrc: blog1,
    heading: 'The Impact of Quality Teachers',
    shortDescription: 'A look at our latest teacher training program results and progress...'
  },
  {
    id: 8,
    imageSrc: blog1,
    heading: 'Bridging the Digital Divide in Nepal',
    shortDescription: 'Providing high-speed internet and digital tools to remote areas...'
  }
];

const totalPages = computed(() => Math.ceil(posts.length / itemsPerPage));

const displayedPosts = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return posts.slice(startIndex, endIndex);
});

watch(currentPage, () => {
  if (import.meta.client) {
    const element = document.getElementById("featured-posts");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
