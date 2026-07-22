<template>
  <div class="bg-[#FAFAFA] pt-12  lg:pt-20 ">
    <div class="text-center">
      <h1 class="D2 text-neutral-900 mb-3">Our Events</h1>
      <p class="text-neutral-500 P1">Through workshops and community programs, we support learning, growth, and opportunity for young minds.</p>
    </div>

    <div class="web-container mx-auto">
      <div v-if="loading" class="text-center py-16 text-neutral-500">Loading events...</div>

      <template v-else>
        <div
          v-if="events.length"
          id="events-list"
          :class="[
            'gap-6 xl:gap-4',
            events.length <= 3
              ? 'flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          ]"
        >
          <NuxtLink
            v-for="event in events"
            :key="event.slug"
            :to="`/events/${event.slug}`"
            :class="[
              'block h-full outline-none',
              events.length <= 3 ? 'w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-12px)] flex-shrink-0' : ''
            ]"
          >
            <EventCard
              :imageSrc="event.image || placeholderImage"
              :title="event.title"
              :date="event.date"
              buttonLabel="थप जान्नुहोस्"
            />
          </NuxtLink>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">No events published yet.</div>

        <div v-if="pagination.last_page > 1" class="flex justify-center mt-12 sm:mt-16 ">
          <UiPagination
            v-model="currentPage"
            :total-items="pagination.total"
            :items-per-page="pagination.per_page"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { storeToRefs } from "pinia";
import UiPagination from "~/components/common/UiPagination.vue";
import EventCard from "~/components/events/EventCard.vue";
import { useEventsStore } from "~/stores/events";
import placeholderImage from "~/assets/img/events/event1.png";

const eventsStore = useEventsStore();
const { events, pagination, loading } = storeToRefs(eventsStore);

const currentPage = ref(1);
const itemsPerPage = 8;

await eventsStore.getEvents(currentPage.value, itemsPerPage);

watch(currentPage, async (page) => {
  await eventsStore.getEvents(page, itemsPerPage);
  if (import.meta.client) {
    const element = document.getElementById("events-list");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
