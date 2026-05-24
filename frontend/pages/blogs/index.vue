<template>
  <div class="bg-[#FAFAFA] min-h-screen pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2  text-black mb-3">Our Latest Blogs</h1>
      <p class="P2 text-neutral-500">
        A Long description will be written here
      </p>
    </div>

    <!-- Blog Grid -->
    <div class="web-container mx-auto">
      <div
        v-if="displayedPosts.length"
        :key="`page-${currentPage}`"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-4"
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
            :date="post.date"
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

import blog1 from "assets/img/blogs/Blog1.png";
import blog2 from "assets/img/blogs/Blog2.png";
import blog3 from "assets/img/blogs/Blog3.png";
import blog4 from "~/assets/img/blogs/blog3.png";

const currentPage = ref(1);
const itemsPerPage = 8; 

const basePosts = [
  {
    imageSrc: blog1,
    date: 'May 24, 2026',
    heading: 'प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो। घ्युन्सा फाउन्डेसन प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ। उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी...'
  },
  {
    imageSrc: blog2,
    date: 'May 18, 2026',
    heading: 'चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्। चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी...'
  },
  {
    imageSrc: blog3,
    date: 'May 4, 2026',
    heading: 'SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा',
    shortDescription: 'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्। उनीकी एक सानी बहिनी पनि छिन्। SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट तयारी कक्षाहरू...'
  },
  // {
  //   id: 4,
  //   imageSrc: blog4,
  //   heading: 'Bridging the Digital Divide in Nepal',
  //   shortDescription: 'Providing high-speed internet and digital tools to remote areas...'
  // },
  // {
  //   id: 5,
  //   imageSrc: blog1,
  //   heading: 'Empowering Dreams: A Visit to Ghunsa School',
  //   shortDescription: 'Witnessing the transformative power of education in the heart of the community...'
  // },
  // {
  //   id: 6,
  //   imageSrc: blog1,
  //   heading: 'Green Initiatives for a Sustainable Future',
  //   shortDescription: 'How we are integrating environmental awareness into everyday life...'
  // },
  // {
  //   id: 7,
  //   imageSrc: blog1,
  //   heading: 'The Impact of Quality Teachers',
  //   shortDescription: 'A look at our latest teacher training program results and progress...'
  // },
  // {
  //   id: 8,
  //   imageSrc: blog1,
  //   heading: 'Bridging the Digital Divide in Nepal',
  //   shortDescription: 'Providing high-speed internet and digital tools to remote areas...'
  // }
];

const posts = Array.from({ length: 80 }, (_, i) => ({
  ...basePosts[i % basePosts.length],
  id: i + 1,
}));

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
