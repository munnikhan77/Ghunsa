<template>
  <section class="web-container py-12 lg:py-20 select-none">
    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="D2 text-neutral-800 tracking-tight mb-3">{{ copy.heading }}</h2>
      <!-- <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Through workshops and community programs, we support learning, growth,
        and opportunity for young minds.
      </p> -->
    </div>

    <div
      v-if="events.length"
      :class="[
        'grid gap-6',
        events.length === 1
          ? 'grid-cols-1 max-w-sm mx-auto'
          : events.length === 2
            ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
            : events.length === 3
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      ]"
    >
      <NuxtLink
        v-for="event in events.slice(0, 4)"
        :key="event.slug"
        :to="`/events/${event.slug}`"
        class="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 group cursor-pointer border border-gray-100 hover:scale-[1.02] block"
      >
        <!-- Background Image with Zoom Hover -->
        <div class="absolute inset-0 w-full h-full overflow-hidden">
          <img
            :src="event.image"
            :alt="event.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <!-- Top Right Date Badge -->
        <div
          class="absolute top-4 right-4 bg-white/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-semibold text-[#454F5D]"
        >
          {{ localizedDate(event.date) }}
        </div>

        <!-- Faded Bottom Gradient + Content (matches EventCard) -->
        <div
          class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A2233] via-[#0A2233]/70 to-transparent flex flex-col justify-end items-center text-center pb-6 px-5"
        >
          <!-- Title -->
          <h3
            class="text-lg font-bold text-white mb-4 line-clamp-2 leading-snug group-hover:text-[#4FC3F7] transition-colors"
          >
            {{ event.title }}
          </h3>

          <!-- Styled CTA Button -->
          <span
            class="w-[85%] py-2.5 px-4 rounded-full border border-[#4FC3F7]/40 bg-transparent group-hover:bg-[#2FA4D9] group-hover:border-[#2FA4D9] text-sm font-semibold text-[#4FC3F7] group-hover:text-white transition-all duration-300 inline-block text-center"
          >
            {{ copy.cardButton }}
          </span>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="text-center py-12 text-gray-500">{{ copy.empty }}</div>

    <!-- Bottom View All Button -->
    <div class="flex justify-center mt-12">
      <NuxtLink
        to="/events"
        class="flex items-center gap-2 px-7 py-3 border border-[#2FA4D9] hover:bg-[#2FA4D9] text-[#2FA4D9] hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md group"
      >
        <span>{{ copy.viewAll }}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useEventsStore, type EventItem as EventApiItem } from "~/stores/events";
import { useHomeContentStore } from "~/stores/homeContent";
import { useLocalized } from "~/composables/useLocalized";

const homeContentStore = useHomeContentStore();
const { localized, localizedDate } = useLocalized();

const copy = computed(() => homeContentStore.content.events);

interface EventItem {
  slug: string;
  title: string;
  date: string;
  image: string | null;
}


const eventsStore = useEventsStore();

// Events come from the API; the section used to fall back to three hardcoded
// Nepali-only cards, which rendered Nepali text inside the English site.
const events = computed<EventItem[]>(() =>
  eventsStore.events.map((item: EventApiItem) => ({
    slug: item.slug,
    title: localized(item, "title"),
    date: item.date,
    image: item.image,
  }))
);

onMounted(async () => {
  try {
    await eventsStore.getEvents(1, 4);
  } catch (err) {
    console.error("Failed to load events:", err);
  }
});
</script>
