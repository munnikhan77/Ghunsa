<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="pt-10 lg:pt-16 pb-16 lg:pb-24 web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px] flex flex-col gap-16 lg:gap-24">
      
      <div class="w-full h-[300px] sm:h-[400px] lg:h-[480px] rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-sm">
        <img :src="project.image" alt="Project Banner" class="w-full h-full object-cover" />
      </div>

      <div class="flex mt-[10px]">
        
        <div class="flex flex-col gap-6">
          <h1 class="text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-gray-900 leading-[1.2]">
            {{ project.title }}
          </h1>
          <div class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed flex flex-col gap-5 mt-2">
            <p>
              Launched in the heart of the Taplejung District, the Ghunsa Literacy Initiative is more than just a school program. It is a comprehensive ecosystem designed to bridge the educational gap between rural mountain communities and urban centers.
            </p>
            <p>
              By integrating traditional curriculum with 21st-century digital tools, we are ensuring that every child in the Ghunsa Valley has the skills to thrive in a globalized economy while remaining rooted in their rich local heritage.
            </p>
          </div>
        </div>

        <div class="bg-white rounded-[24px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col gap-6">
          <h3 class="text-[17px] font-bold text-gray-900">Quick stats</h3>
          
          <div class="flex flex-col gap-4 text-[14px]">
            <div class="flex items-center justify-between border-b border-gray-100 pb-4">
              <span class="text-gray-500 font-medium">Founding Year</span>
              <span class="text-[#2FA4D9] font-bold">2018</span>
            </div>
            <div class="flex items-center justify-between border-b border-gray-100 pb-4">
              <span class="text-gray-500 font-medium">Reach</span>
              <span class="text-[#2FA4D9] font-bold">15+ Schools</span>
            </div>
            <div class="flex items-center justify-between pb-2">
              <span class="text-gray-500 font-medium">Location</span>
              <span class="text-[#2FA4D9] font-bold">East Nepal</span>
            </div>
          </div>

          <div class="bg-[#FCECF3] rounded-[16px] p-5 mt-2">
            <p class="text-[#BA3572] text-[13px] font-medium leading-relaxed italic">
              "Education is the most powerful weapon which you can use to change the world."
            </p>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-center">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Core Objectives</h2>
        <p class="text-gray-500 text-sm sm:text-base mb-12">A Long description will be written here</p>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <EventStatCard 
            title="Digital Literacy"
            description="Introducing tablets and computer labs to ensure students are proficient in modern communication and research tools."
          >
            <template #icon>
              <!-- Laptop Icon -->
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </template>
          </EventStatCard>

          <EventStatCard 
            title="Teacher Empowerment"
            description="Introducing tablets and computer labs to ensure students are proficient in modern communication and research tools."
          >
            <template #icon>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            </template>
          </EventStatCard>

          <EventStatCard 
            title="Infrastructure"
            description="Building solar-powered, weather-resistant classrooms that provide a safe and warm environment year-round."
          >
            <template #icon>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
            </template>
          </EventStatCard>
        </div>
      </div>


    <div class="w-full bg-white py-16 lg:py-24">
      <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px]">
        <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-8">Moments of Impact</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          
          <img :src="blog1" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-2 hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-1 hover:scale-[1.02] transition-transform duration-300" />
        </div>
      </div>
    </div>

    <div class="w-full bg-gradient-to-b from-white to-[#00628C66] py-20 px-4">
      <div class="max-w-[760px] mx-auto text-center flex flex-col items-center">
        <h2 class="text-[26px] sm:text-[32px] font-bold text-gray-900 mb-6">What's next: Expanding Horizons</h2>
        <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed mb-10">
          By 2026, we aim to integrate Healthcare Education directly into our literacy modules. This "Healthy Minds, Healthy Bodies" approach will provide students with foundational medical knowledge, sanitation training, and mental health support, creating a truly holistic community hub.
        </p>
        
        <div class="flex flex-wrap justify-center gap-4">
          <div class="bg-[#BA3572] hover:bg-[#a62b63] transition-colors cursor-default text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm">Medical camp</div>
          <div class="bg-[#BA3572] hover:bg-[#a62b63] transition-colors cursor-default text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm">Clean water initiative</div>
          <div class="bg-[#BA3572] hover:bg-[#a62b63] transition-colors cursor-default text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm">Mental health support</div>
        </div>
      </div>
    </div>

  </div>
</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from '#imports';
import EventStatCard from "~/components/events/EventStatCard.vue";

import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";
import blog3 from "~/assets/img/blogs/blog3.png";
import blog4 from "~/assets/img/blogs/blog4.png";

const route = useRoute();

const project = computed(() => {
  const projectId = parseInt(route.params.id as string) || 1;
  const images = [blog1, blog2, blog3, blog4];
  
  const selectedImage = images[(projectId - 1) % images.length] || blog1;

  return {
    id: route.params.id,
    title: projectId === 1 
      ? "Breaking boundaries through the power of the written word and digital fluency. We believe geography shouldn't dictate opportunity."
      : `Breaking boundaries through the power of the written word and digital fluency.`,
    image: selectedImage
  };
});
</script>
