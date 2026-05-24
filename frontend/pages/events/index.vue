<template>
  <div class="bg-[#FAFAFA] min-h-screen pt-12 lg:pt-20">
    <div class="text-center">
      <h1 class="D2 text-neutral-900 mb-3">Our Events</h1>
      <p class="text-neutral-500 P1">A Long description will be written here</p>
    </div>

    <div class="web-container mx-auto">
      <div
        v-if="displayedEvents.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-4"
        id="events-list"
      >
        <NuxtLink
          v-for="event in displayedEvents"
          :key="`${currentPage}-${event.id}`"
          :to="`/events/${event.id}`"
          class="block h-full outline-none"
        >
          <EventCard
            :imageSrc="event.imageSrc"
            :title="event.title"
            :date="event.date"
            :buttonLabel="event.buttonLabel"
            :isFilled="event.isFilled"
          />
        </NuxtLink>
      </div>

      <div v-if="totalPages > 1" class="flex justify-center mt-12 sm:mt-16">
        <UiPagination
          v-model="currentPage"
          :total-items="events.length"
          :items-per-page="itemsPerPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import UiPagination from "~/components/common/UiPagination.vue";
import EventCard from "~/components/events/EventCard.vue";

// Use an existing image from assets as a placeholder
import blog1 from "~/assets/img/blogs/blog1.png";

const currentPage = ref(1);
const itemsPerPage = 8; 

const basePosts = [
  { id: 1, imageSrc: blog1, title: 'Free SEE Online Orientation', date: 'March 5, 2026', buttonLabel: 'Donate Now', isFilled: false },
  { id: 2, imageSrc: blog1, title: 'Rural Health Camp', date: 'March 5, 2026', buttonLabel: 'Join Now', isFilled: true },
  { id: 3, imageSrc: blog1, title: 'Digital Learning Workshop', date: 'March 5, 2026', buttonLabel: 'Ride for the cause', isFilled: false },
  { id: 4, imageSrc: blog1, title: 'School Support Initiative', date: 'March 5, 2026', buttonLabel: 'Make an impact', isFilled: false },
  { id: 5, imageSrc: blog1, title: 'Community Health Camp', date: 'March 5, 2026', buttonLabel: 'Donate Now', isFilled: false },
  { id: 6, imageSrc: blog1, title: 'Student Career Guidance S...', date: 'March 5, 2026', buttonLabel: 'Join Now', isFilled: false },
  { id: 7, imageSrc: blog1, title: 'Teacher Capacity Building...', date: 'March 5, 2026', buttonLabel: 'Ride for the cause', isFilled: false },
  { id: 8, imageSrc: blog1, title: 'Education for All Campaign', date: 'March 5, 2026', buttonLabel: 'Make an impact', isFilled: false }
];

const events = Array.from({ length: 80 }, (_, i) => ({
  ...basePosts[i % basePosts.length],
  id: i + 1,
}));
const totalPages = computed(() => Math.ceil(events.length / itemsPerPage));

// Client-side pagination logic
const displayedEvents = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return events.slice(startIndex, endIndex);
});

// Scroll to top of events grid on page change
watch(currentPage, () => {
  if (import.meta.client) {
    const element = document.getElementById("events-list");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
