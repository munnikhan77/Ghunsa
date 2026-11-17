<template>
  <section v-if="sections.length" class="voices-section select-none">
    <div class="web-container">
      <!-- One row per category: the editor's own grouping, in the editor's own order. -->
      <div
        v-for="section in sections"
        :key="section.slug"
        class="mb-12 last:mb-0 lg:mb-16"
      >
        <div class="flex items-end justify-between gap-4 mb-6 lg:mb-8">
          <div>
            <h2 class="D2 text-natural-900 tracking-tight">
              {{ localized(section, "title") }}
            </h2>
            <p
              v-if="localized(section, 'short_description')"
              class="P1 text-neutral-500 mt-2 max-w-2xl"
            >
              {{ localized(section, "short_description") }}
            </p>
          </div>

          <NuxtLink
            :to="{ path: '/voices', query: { category: section.slug } }"
            class="P2-SB text-[#2FA4D9] hover:text-[#1b7fae] whitespace-nowrap flex items-center gap-1.5 transition-colors"
          >
            {{ copy.seeAll }}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <VoiceCard
            v-for="voice in section.voices"
            :key="voice.id"
            :voice="voice"
            @play="activeVoice = voice"
          />
        </div>
      </div>
    </div>

    <VoiceVideoModal :voice="activeVoice" @close="activeVoice = null" />
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import VoiceCard from "~/components/voices/VoiceCard.vue";
import VoiceVideoModal from "~/components/voices/VoiceVideoModal.vue";
import { useVoicesStore, type VoiceApiItem } from "~/stores/voices";
import { useVoicesContentStore } from "~/stores/voicesContent";
import { useLocalized } from "~/composables/useLocalized";

/** How many cards a homepage row shows before "See all" takes over. */
const PER_CATEGORY = 4;

const voicesContentStore = useVoicesContentStore();
const { localized } = useLocalized();

const copy = computed(() => voicesContentStore.content);

const voicesStore = useVoicesStore();

// Fetched during SSR so the rows are in the served HTML, not painted in later.
const { data } = await useAsyncData("home-voice-sections", () =>
  voicesStore.getSections(PER_CATEGORY)
);

const sections = computed(() => data.value ?? voicesStore.sections);

const activeVoice = ref<VoiceApiItem | null>(null);
</script>

<style scoped>
.voices-section {
  background: linear-gradient(180deg, #f0f7fc 0%, #fbfcfe 50%, #f0f7fc 100%);
  padding-top: 3rem;
  padding-bottom: 3rem;
}

/* The section already owns the vertical rhythm; without this the
   .web-container defaults (16/24/80px) stack on top of it and the gap above
   "Student Voices" doubles. Horizontal padding is left alone. */
.voices-section > .web-container {
  padding-top: 0;
  padding-bottom: 0;
}

@media (min-width: 1024px) {
  .voices-section {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
}
</style>
