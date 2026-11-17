<template>
  <div class="bg-[#FAFAFA] pt-12 lg:pt-20 pb-16">
    <!-- Hero -->
    <div class="text-center px-4">
      <h1 class="D2 text-black mb-3">{{ copy.heading }}</h1>
      <p class="P2 text-neutral-500 max-w-2xl mx-auto">{{ copy.intro }}</p>
    </div>

    <div class="web-container mx-auto">
      <!-- Category tabs, built like the year toggle on the homepage. Links,
           not buttons: a filtered view stays shareable and renders on the
           server. -->
      <div v-if="categories.length" class="my-8 lg:my-10">
        <!-- The chips scroll sideways on narrow screens instead of wrapping,
             which would otherwise break the pill container's rounded shape. -->
        <div class="no-scrollbar flex justify-start overflow-x-auto sm:justify-center">
          <div
            class="inline-flex w-max flex-nowrap bg-white rounded-full p-1.5 border border-[#D5ECF8]"
          >
            <NuxtLink :to="{ path: '/voices' }" :class="tabClass(!activeCategory)">
              {{ copy.allFilter }}
            </NuxtLink>

            <NuxtLink
              v-for="category in categories"
              :key="category.slug"
              :to="{ path: '/voices', query: { category: category.slug } }"
              :class="tabClass(activeCategory === category.slug)"
            >
              {{ localized(category, "title") }}
            </NuxtLink>
          </div>
        </div>
      </div>

      <div v-if="loading" class="text-center py-16 text-neutral-500">
        {{ copy.loading }}
      </div>

      <template v-else>
        <div
          v-if="voices.length"
          :key="`page-${pagination.current_page}-${activeCategory}`"
          id="voices-list"
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <VoiceCard
            v-for="voice in voices"
            :key="voice.id"
            :voice="voice"
            @play="activeVoice = voice"
          />
        </div>

        <div v-else class="text-center py-16 text-neutral-500">{{ copy.empty }}</div>

        <div v-if="pagination.last_page > 1" class="flex justify-center mt-12 sm:mt-16">
          <UiPagination
            v-model="currentPage"
            :total-items="pagination.total"
            :items-per-page="pagination.per_page"
          />
        </div>
      </template>
    </div>

    <VoiceVideoModal :voice="activeVoice" @close="activeVoice = null" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import UiPagination from "~/components/common/UiPagination.vue";
import VoiceCard from "~/components/voices/VoiceCard.vue";
import VoiceVideoModal from "~/components/voices/VoiceVideoModal.vue";
import { useVoicesStore, type VoiceApiItem } from "~/stores/voices";
import { useVoicesContentStore } from "~/stores/voicesContent";
import { useLocalized } from "~/composables/useLocalized";
import { usePageSeo } from "~/composables/useLocalizedSeo";

const itemsPerPage = 8;

const route = useRoute();
const voicesContentStore = useVoicesContentStore();
const { localized } = useLocalized();

const copy = computed(() => voicesContentStore.content);

const voicesStore = useVoicesStore();
const { voices, categories, pagination, loading } = storeToRefs(voicesStore);

/** The chip the visitor is on; empty means "All". */
const activeCategory = computed(() => String(route.query.category ?? ""));

const currentPage = ref(1);

const tabClass = (active: boolean) =>
  [
    "px-6 sm:px-8 py-2 rounded-full P2-SB transition-all duration-300 whitespace-nowrap",
    active
      ? "bg-[#2B8ECA] text-white shadow-md"
      : "text-gray-500 hover:text-gray-800",
  ].join(" ");

// Rendered on the server so a shared /voices link previews and indexes with
// its content already in place.
await Promise.all([
  voicesStore.getCategories(),
  voicesStore.getVoices(currentPage.value, itemsPerPage, activeCategory.value),
]);

watch(currentPage, async (page) => {
  await voicesStore.getVoices(page, itemsPerPage, activeCategory.value);

  if (import.meta.client) {
    document
      .getElementById("voices-list")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// Switching chips is a route change, not a remount: refetch from page one.
watch(activeCategory, async (category) => {
  currentPage.value = 1;
  await voicesStore.getVoices(1, itemsPerPage, category);
});

const activeVoice = ref<VoiceApiItem | null>(null);

usePageSeo("voices");
</script>
