<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="web-container mx-auto  max-w-[1100px]">
      
      <!-- Hero Section -->
      <div class="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-sm">
        <img :src="blog1" alt="Literacy Workshop" class="w-full h-full object-cover" />
        
        <div class="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 bg-white/85 backdrop-blur-md p-6 sm:p-8 rounded-[20px] max-w-[90%] sm:max-w-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
          <h1 class="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-5">
            Literacy Workshop:<br/>Ghunsa Village School
          </h1>
          <div class="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] font-semibold text-[#5C6A7C]">
            <div class="flex items-center gap-2">
              <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              March 5, 2026
            </div>
            <div class="flex items-center gap-2">
              <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              9:00 AM - 4:00 PM
            </div>
            <div class="flex items-center gap-2">
              <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              Ghunsa Village, Nepal
            </div>
          </div>
        </div>
      </div>

      <!-- About This Event -->
      <div class="mt-14 sm:mt-16 flex flex-col gap-6 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
        <div>
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">About This Event</h2>
          <div class="w-12 h-1 bg-[#BA3572] rounded-full mb-6"></div>
          <p>
            The Ghunsa Literacy Workshop is more than just a teaching session; it is a gateway to opportunity for children living in one of the most remote regions on Earth. Located at an altitude of 3,475 meters, the village of Ghunsa faces unique educational challenges. Our mission for this event was to distribute essential bilingual textbooks and conduct specialized teacher training workshops.
          </p>
        </div>
        
        <blockquote class="border-l-[3px] border-[#2FA4D9] pl-6 py-2 my-2">
          <p class="text-[#2FA4D9] font-semibold text-[17px] sm:text-[18px] leading-relaxed">
            "Empowering the next generation of Himalayan leaders begins with a single page. Join us as we bring modern learning tools to the roof of the world."
          </p>
        </blockquote>
        
        <p>
          We served over 120 students across five grade levels. By integrating digital literacy through solar-powered tablets alongside traditional storytelling, we are bridging the gap between ancient heritage and modern innovation. The joy on the faces of these young learners as they opened their first digital storybooks was a testament to the power of accessible education.
        </p>
      </div>

      <!-- Reusable Stats Components -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-12 max-w-[880px]">
        <EventStatCard 
          title="120+ Students"
          description="Training 8 local educators in progressive pedagogical methods and digital integration to create a sustainable learning environment."
        >
          <template #icon>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
          </template>
        </EventStatCard>

        <EventStatCard 
          title="Teacher's Support"
          description="Training 8 local educators in progressive pedagogical methods and digital integration to create a sustainable learning environment."
        >
          <template #icon>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </template>
        </EventStatCard>
      </div>

      <!-- Local Impact -->
      <div class="mt-14 sm:mt-16 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
        <h2 class="text-[22px] sm:text-[24px] font-bold text-gray-900 uppercase tracking-wide mb-5">LOCAL IMPACT</h2>
        <p>
          The Ghunsa Literacy Workshop is more than just a teaching session; it is a gateway to opportunity for children living in one of the most remote regions on Earth. Located at an altitude of 3,475 meters, the village of Ghunsa faces unique educational challenges. Our mission for this event was to distribute essential bilingual textbooks and conduct specialized teacher training workshops.
        </p>
      </div>

      <!-- Moments Of Impact Grid -->
      <div class="mt-14 sm:mt-16  max-w-[1000px]">
        <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-8">Moments Of Impact</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          
          <img :src="blog1" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-2 hover:scale-[1.02] transition-transform duration-300" />
          <img :src="blog1" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-1 hover:scale-[1.02] transition-transform duration-300" />
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import blog1 from "~/assets/img/blogs/blog1.png";
import EventStatCard from "~/components/events/EventStatCard.vue";
</script>
