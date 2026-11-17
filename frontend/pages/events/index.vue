<template>
  <div class="bg-[#FAFAFA] pt-12  lg:pt-20 ">
    <div class="text-center">
      <h1 class="D2 text-neutral-900 mb-3">{{ copy.heading }}</h1>
      <p class="text-neutral-500 P1">{{ copy.intro }}</p>
    </div>

    <div class="web-container mx-auto">
      <div v-if="loading" class="text-center py-16 text-neutral-500">{{ copy.loading }}</div>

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
              :title="localized(event, 'title')"
              :date="localizedDate(event.date)"
              :buttonLabel="copy.cardButton"
            />
          </NuxtLink>
        </div>

        <div v-else class="text-center py-16 text-neutral-500">{{ copy.empty }}</div>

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
import { computed, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import UiPagination from "~/components/common/UiPagination.vue";
import EventCard from "~/components/events/EventCard.vue";
import { useEventsStore } from "~/stores/events";
import placeholderImage from "~/assets/img/events/event1.png";
import { useEventsContentStore } from "~/stores/eventsContent";
import { useLocalized } from "~/composables/useLocalized";

import { usePageSeo } from "~/composables/useLocalizedSeo";
const eventsContentStore = useEventsContentStore();
const { localized, localizedDate } = useLocalized();

const copy = computed(() => eventsContentStore.content);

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

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("events");
</script>
