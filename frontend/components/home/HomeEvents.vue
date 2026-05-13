<template>
  <section class="web-container py-12 lg:py-20 select-none">
    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight mb-3">
        Our Events
      </h2>
      <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
        Through workshops and community programs, we support learning, growth, and opportunity for young minds.
      </p>
    </div>

    <!-- Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <NuxtLink 
        v-for="event in events" 
        :key="event.id"
        :to="`/events/${event.id}`"
        class="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 group cursor-pointer border border-gray-100 hover:scale-[1.02] block"
      >
        <!-- Background Image with Zoom Hover -->
        <div class="absolute inset-0 w-full h-full overflow-hidden">
          <img 
            :src="eventSeminarImage" 
            :alt="event.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <!-- Dark Overlay Gradient -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
        </div>

        <!-- Top Right Date Badge -->
        <div class="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-semibold text-white/95">
          {{ event.date }}
        </div>

        <!-- Bottom Content -->
        <div class="absolute bottom-6 left-5 right-5 flex flex-col items-center text-center">
          <!-- Title -->
          <h3 class="text-lg font-bold text-white mb-4 line-clamp-1 group-hover:text-[#2FA4D9] transition-colors">
            {{ event.title }}
          </h3>

          <!-- Styled CTA Button -->
          <span 
            class="w-full py-2.5 px-4 rounded-full border border-white/20 bg-white/5 group-hover:bg-[#2FA4D9] group-hover:border-[#2FA4D9] text-sm font-semibold text-white transition-all duration-300 shadow-sm group-hover:shadow-md inline-block text-center"
          >
            {{ event.buttonText }}
          </span>
        </div>
      </NuxtLink>
    </div>

    <!-- Bottom View All Button -->
    <div class="flex justify-center mt-12">
      <NuxtLink 
        to="/events" 
        class="flex items-center gap-2 px-7 py-3 border border-[#2FA4D9] hover:bg-[#2FA4D9] text-[#2FA4D9] hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md group"
      >
        <span>View all Events</span>
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
import eventSeminarImage from "@/assets/img/event_seminar.png";

interface EventItem {
  id: number;
  title: string;
  date: string;
  buttonText: string;
  description: string;
}

const events: EventItem[] = [
  {
    id: 1,
    title: "Community Health Camp",
    date: "March 5, 2026",
    buttonText: "Donate Now",
    description: "Ghunsa Foundation is organizing a Community Health Camp in remote villages. We will provide free general medical checkups, distribute essential health and hygiene kits, and host educational sessions on sanitation and children's health."
  },
  {
    id: 2,
    title: "Student Career Guidance",
    date: "March 5, 2026",
    buttonText: "Join Now",
    description: "Empowering young minds to navigate their academic and career journeys. This workshop brings corporate leaders and educators to share insights on modern opportunities, scholarship paths, and leadership skill mappings."
  },
  {
    id: 3,
    title: "Teacher Capacity Building",
    date: "March 5, 2026",
    buttonText: "Ride for the cause",
    description: "A comprehensive teacher training workshop. Focused on introducing interactive multimedia lessons, understanding student psychology, and implementing modern STEM activities in rural community schools."
  },
  {
    id: 4,
    title: "Education for All Campaign",
    date: "March 5, 2026",
    buttonText: "Make an impact",
    description: "A major outreach campaign aimed at providing high-quality books, learning tablets, uniforms, and stationary packages to school children living in the most underprivileged and marginalized regions."
  }
];
</script>
