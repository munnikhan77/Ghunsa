<template>
  <section class="web-container py-12 lg:py-20 select-none">
    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-natural-900 tracking-tight mb-3">
        Our Latest Blogs
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Sharing stories, ideas, and experiences that inspire learning and growth.
      </p>
    </div>

    <!-- Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <NuxtLink 
        v-for="blog in blogs" 
        :key="blog.id"
        :to="`/blogs/${blog.id}`"
        class="bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-500 group cursor-pointer flex flex-col hover:scale-[1.02]"
      >
        <!-- Card Image with Zoom -->
        <div class="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <img 
            :src="blog.image" 
            :alt="blog.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <!-- Card Body -->
        <div class="p-6 flex flex-col flex-grow justify-between">
          <div>
            <h3 class="text-base sm:text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
              {{ blog.title }}
            </h3>
            <p class="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
              {{ blog.excerpt }}
            </p>
          </div>

          <!-- View Post Button -->
          <div class="flex items-center gap-1.5 text-[#2FA4D9] font-bold text-sm">
            <span>View Post</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </NuxtLink>
    </div>

    <!-- Bottom View All Button -->
    <div class="flex justify-center mt-12">
      <NuxtLink 
        to="/blogs" 
        class="flex items-center gap-2 px-7 py-3 border border-[#2FA4D9] hover:bg-[#2FA4D9] text-[#2FA4D9] hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md group"
      >
        <span>View all Blogs</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
// Import blog image assets bundled by Vite
import blog1 from "@/assets/img/blog_1.png";
import blog2 from "@/assets/img/blog_2.png";
import blog3 from "@/assets/img/blog_3.png";
import blog4 from "@/assets/img/blog_4.png";

interface BlogItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
}

const blogs: BlogItem[] = [
  {
    id: 1,
    title: "Empowering Dreams: A Visit to Ghunsa School",
    excerpt: "Witnessing the transformative power of education in the heart...",
    image: blog1,
  },
  {
    id: 2,
    title: "Green Initiatives for a Sustainable Future",
    excerpt: "How we are integrating environmental awareness into...",
    image: blog2,
  },
  {
    id: 3,
    title: "The Impact of Quality Teachers",
    excerpt: "A look at our latest teacher training program results and...",
    image: blog3,
  },
  {
    id: 4,
    title: "Bridging the Digital Divide in Nepal",
    excerpt: "Providing high-speed internet and digital tools to remote...",
    image: blog4,
  }
];
</script>
