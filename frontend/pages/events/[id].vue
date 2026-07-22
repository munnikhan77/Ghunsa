<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px]">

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
        <div class="mt-14 sm:mt-16 flex flex-col text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">यस कार्यक्रमबारे</h2>
          <div class="w-25 h-1 bg-[#BA3572] rounded-full mb-6"></div>
          <div class="event-content" v-html="event.description" />
        </div>

        <!-- Quote (static) -->
        <div class="mt-10 sm:mt-12 border-l-4 border-[#2FA4D9] pl-4 sm:pl-6 max-w-[880px]">
          <p class="text-[#2FA4D9] text-[15px] sm:text-[17px] font-semibold italic">
            "{{ quote }}"
          </p>
        </div>

        <!-- Stat Cards (static) -->
        <div class="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-[880px]">
          <div
            v-for="stat in statCards"
            :key="stat.label"
            class="bg-[#F3F2FA] rounded-[20px] p-6 flex flex-col gap-4"
          >
            <span class="w-11 h-11 rounded-full bg-[#BA3572] text-white flex items-center justify-center flex-shrink-0" v-html="stat.icon" />
            <h4 class="font-bold text-gray-900 text-[16px]">{{ stat.label }}</h4>
            <p class="text-[#5C6A7C] text-[14px] leading-relaxed">{{ stat.description }}</p>
          </div>
        </div>

        <!-- Local Impact (static) -->
        <div class="mt-14 sm:mt-16 flex flex-col gap-6 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">स्थानीय प्रभाव</h2>
          <div class="w-25 h-1 bg-[#BA3572] rounded-full mb-6"></div>
          <p>{{ localImpactText }}</p>
        </div>

        <!-- Photo Gallery -->
        <EventGallery :images="event.images ?? []" class="max-w-[880px]" />
      </template>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "#imports";
import { useEventsStore } from "~/stores/events";
import placeholderImage from "~/assets/img/events/event1.png";
import EventGallery from "~/components/events/EventGallery.vue";

const quote = "बालकालैदेखि नै स्वास्थ्यप्रति सचेत रहनु उज्ज्वल भविष्यको आधार हो।";

const statCards = [
  {
    label: "१२०+ विद्यार्थीहरू",
    description:
      "दिगो सिकाइ वातावरण सिर्जना गर्न प्रगतिशील शिक्षण विधि र डिजिटल प्रविधि मार्फत ८ स्थानीय शिक्षकहरूलाई तालिम प्रदान।",
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"/></svg>',
  },
  {
    label: "शिक्षकहरूको सहयोग",
    description:
      "दिगो सिकाइ वातावरण सिर्जना गर्न प्रगतिशील शिक्षण विधि र डिजिटल प्रविधि मार्फत ८ स्थानीय शिक्षकहरूलाई तालिम प्रदान।",
    icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"/></svg>',
  },
];

const localImpactText =
  "यो कार्यक्रम अत्यन्त सफल रह्यो र विद्यार्थीहरूले यसबाट निकै लाभ उठाए। घुन्सा फाउन्डेसन भविष्यमा पनि यस्ता थप जागरण कार्यक्रमहरू सञ्चालन गरी समुदायको स्वास्थ्य तथा कल्याणमा निरन्तर योगदान पुर्याउने प्रतिबद्धता व्यक्त गर्दछ।";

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
