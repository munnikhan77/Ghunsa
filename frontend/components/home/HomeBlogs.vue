<template>
  <section class="web-container relative py-12 lg:py-20 select-none bg-white overflow-hidden">

    <div
      class="absolute top-0 left-0 w-[450px] h-[450px] bg-gradient-to-br from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <div
      class="absolute bottom-0 right-0 w-[450px] h-[450px] bg-gradient-to-tl from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14 relative">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-natural-900 tracking-tight mb-3">
        Our Latest Blogs
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Sharing stories, ideas, and experiences that inspire learning and growth.
      </p>
    </div>

    <!-- Cards Grid -->
    <div :class="[
      'grid gap-6 relative',
      blogs.length === 1
        ? 'grid-cols-1 max-w-sm mx-auto'
        : blogs.length === 2
          ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
          : blogs.length === 3
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    ]">
      <NuxtLink
        v-for="blog in blogs"
        :key="blog.slug"
        :to="`/blogs/${blog.slug}`"
        class="bg-white rounded-[24px] overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-500 group cursor-pointer flex flex-col hover:scale-[1.02]"
      >
        <!-- Image -->
        <div class="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <img 
            :src="blog.image" 
            :alt="blog.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <!-- Content -->
        <div class="p-6 flex flex-col flex-grow justify-between">
        <div v-if="blog.date" class="text-xs font-semibold text-gray-500 mb-2 tracking-wide">
        {{ blog.date }}
      </div>

          <div>
            <h3 class="text-base sm:text-lg font-bold text-gray-900 leading-snug mb-2 group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
              {{ blog.title }}
            </h3>
            <p class="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">
              {{ blog.excerpt }}
            </p>
          </div>

          <!-- Button -->
          <div class="flex items-center gap-1.5 text-[#2FA4D9] font-bold text-sm">
            <span>View Post</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </NuxtLink>
    </div>

    <!-- Bottom Button -->
    <div class="flex justify-center mt-12 relative">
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
import { computed, onMounted } from "vue";
// Import blog image assets bundled by Vite
import blog1 from "assets/img/blogs/Blog1.png";
import blog2 from "assets/img/blogs/blog2.jpg";
import blog3 from "assets/img/blogs/Blog3.png";
import blog4 from "assets/img/blogs/Blog4.png";
import { useBlogsStore, type Blog as BlogApiItem } from "~/stores/blogs";

interface BlogItem {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  date?: string;
}

const fallbackBlogs: BlogItem[] = [
  {
    slug: "prayasbata-safaltasamma-ca-barsha-baral",
    title: "प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट",
    excerpt: "घुन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ...",
    image: blog1,
    date: 'May 24, 2026',
  },
  {
    slug: "chikitsa-ra-sirjanatmakta-shraddha-adhikari",
    title: "चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट",
    excerpt: "हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारीको कथा...",
    image: blog2,
    date: 'May 18, 2026',
  },
  {
    slug: "see-student-grishma-adhikari-journey",
    title: "SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा",
    excerpt: "गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्, जसको यात्रा प्रेरणादायी छ...",
    image: blog3,
    date: 'May 4, 2026',
  },
  {
    slug: "teen-pustako-sapana-manita-kumari-tamang",
    image: blog4,
    date: 'Apr 28, 2026',
    title: 'तीन पुस्ताको साथमा सपनाको यात्रा: मनिता कुमारी तामाङको प्रेरणादायी अनुभव',
    excerpt: 'लगभग ८० वर्षकी हजुरआमासँगै नातिनीलाई सम्झाउन आउनुभएको माया र जिम्मेवारी देखेर आज मन नै खुसी भयो। तीन पुस्ता, एउटै चिन्ता अनि उज्यालो भविष्यको खोजीमा आफै एक हिस्सा बन्न पाउँदा विशेष अनुभूति भयो।'
  },
];

const blogsStore = useBlogsStore();

const blogs = computed<BlogItem[]>(() => {
  if (!blogsStore.blogs.length) return fallbackBlogs;

  return blogsStore.blogs.map((item: BlogApiItem) => ({
    slug: item.slug,
    title: item.title,
    excerpt: item.short_description,
    image: item.image,
    date: item.date,
  }));
});

onMounted(async () => {
  try {
    await blogsStore.getBlogs(1, 4);
  } catch (err) {
    console.error("Failed to load blogs:", err);
  }
});
</script>
