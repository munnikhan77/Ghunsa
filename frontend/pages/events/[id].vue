<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="web-container mx-auto max-w-[1100px]">

      <div v-if="loading" class="text-center py-24 text-neutral-500">Loading event...</div>

      <!-- Not found -->
      <div v-else-if="!event" class="flex flex-col items-center justify-center py-32 text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">कार्यक्रम फेला परेन</h1>
        <p class="text-neutral-500 mb-8">यो कार्यक्रम उपलब्ध छैन।</p>
        <NuxtLink to="/events" class="px-6 py-3 bg-[#2FA4D9] text-white rounded-full font-semibold hover:bg-[#258ab8] transition-colors">
          सबै कार्यक्रमहरू हेर्नुहोस्
        </NuxtLink>
      </div>

      <template v-else>
        <!-- Hero Section -->
        <div class="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] overflow-hidden">
          <img :src="event.image || placeholderImage" :alt="event.title" class="w-full h-full object-contain" />

          <div class="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 bg-white/85 backdrop-blur-md p-6 sm:p-8 rounded-[20px] max-w-[90%] sm:max-w-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <h1 class="text-xl sm:text-2xl lg:text-[28px] font-bold text-gray-900 leading-tight mb-5">
              {{ event.title }}
            </h1>
            <div class="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] font-semibold text-[#5C6A7C]">
              <div class="flex items-center gap-2">
                <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                {{ event.date }}
              </div>
            </div>
          </div>
        </div>

        <!-- About This Event -->
        <div class="mt-14 sm:mt-16 flex flex-col gap-6 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px] pb-20">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">यस कार्यक्रमबारे</h2>
          <div class="w-25 h-1 bg-[#BA3572] rounded-full mb-6"></div>
          <div class="event-content" v-html="event.description" />
        </div>
      </template>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "#imports";
import { useEventsStore } from "~/stores/events";
import placeholderImage from "~/assets/img/events/event1.png";

const route = useRoute();
const slug = String(route.params.id);

const eventsStore = useEventsStore();
const event = ref<Awaited<ReturnType<typeof eventsStore.getEventBySlug>> | null>(null);
const loading = ref(true);

try {
  event.value = await eventsStore.getEventBySlug(slug);
} finally {
  loading.value = false;
}
</script>

<style scoped>
.event-content :deep(p) {
  margin-bottom: 1.25rem;
}
</style>
