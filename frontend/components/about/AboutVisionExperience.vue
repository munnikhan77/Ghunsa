<template>
  <section
    id="about-vision-experience"
    class="web-container relative py-16 lg:py-24 select-none overflow-hidden"
  >
    <div
      class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div v-if="headerTitle" class="text-center mb-12 lg:mb-16">
      <h2 v-if="headerTitle" class="D2 text-natural-900 tracking-tight mb-3">
        {{ headerTitle }}
      </h2>
      <p
        v-if="headerSubtitle"
        class="P1 text-gray-500 max-w-2xl mx-auto leading-relaxed"
      >
        {{ headerSubtitle }}
      </p>
    </div>

    <!-- Main Card. The shell stays mounted so the arrows below are never torn
         out mid-click; only the image and the copy animate between founders. -->
    <div
      v-if="current"
      :id="panelId"
      aria-live="polite"
      class="relative grid grid-cols-1 lg:grid-cols-[34%_66%] gap-0 rounded-[32px] overflow-hidden bg-white border border-gray-50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.06),0_0_40px_rgba(47,164,217,0.025)]"
    >
      <!-- Image -->
      <Transition name="founder-slide" mode="out-in">
        <div
          :key="activeIndex"
          class="relative w-full h-[320px] sm:h-[400px] lg:h-[500px] min-h-[400px] bg-gray-100"
        >
          <img
            v-if="current.imageSrc"
            :src="current.imageSrc"
            :alt="current.founderName"
            class="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </Transition>

      <!-- Content -->
      <div class="flex flex-col justify-start p-8 sm:p-12 lg:p-16 bg-white">
        <Transition name="founder-slide" mode="out-in">
          <div :key="activeIndex">
            <!-- Quote icon -->
            <div class="mb-4 text-secondary-500">
              <svg
                width="36"
                height="26"
                viewBox="0 0 40 30"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 30V18.75C0 15.4167 0.520833 12.2917 1.5625 9.375C2.60417 6.45833 4.375 3.54167 6.875 0.625L12.5 4.375C10.8333 6.45833 9.58333 8.54167 8.75 10.625C7.91667 12.7083 7.5 14.7917 7.5 16.875H15V30H0ZM25 30V18.75C25 15.4167 25.5208 12.2917 26.5625 9.375C27.6042 6.45833 29.375 3.54167 31.875 0.625L37.5 4.375C35.8333 6.45833 34.5833 8.54167 33.75 10.625C32.9167 12.7083 32.5 14.7917 32.5 16.875H40V30H25Z"
                />
              </svg>
            </div>

            <!-- Title -->
            <h2
              v-if="current.sectionTitle"
              class="D2 text-natural-900 leading-tight mb-5 tracking-tight"
            >
              {{ current.sectionTitle }}
            </h2>

            <!-- Quote -->
            <p
              class="text-sm sm:text-[15px] lg:text-[16px] text-[#4B5563] leading-relaxed mb-6 font-normal whitespace-pre-line"
            >
              {{ current.quoteText }}
            </p>
          </div>
        </Transition>

        <!-- Founder row, pinned to the bottom of the card: the name slides with
             the rest of the copy, the arrows stay put so they stay clickable. -->
        <div class="mt-auto flex items-center justify-between gap-4 pt-6">
          <Transition name="founder-slide" mode="out-in">
            <div :key="activeIndex" class="min-w-0">
              <NuxtLink
                v-if="current.founderLink"
                :to="current.founderLink"
                class="H1 text-primary-500 hover:text-[#258ab8] font-bold transition-colors"
              >
                {{ current.founderName }}
              </NuxtLink>

              <p v-else class="text-lg sm:text-[19px] text-[#2FA4D9] font-bold">
                {{ current.founderName }}
              </p>

              <p v-if="current.founderTitle" class="P1 text-neutral-500 mt-1">
                {{ current.founderTitle }}
              </p>
            </div>
          </Transition>

          <div v-if="hasArrows" class="flex shrink-0 gap-3">
            <button
              type="button"
              class="w-11 h-11 rounded-full border border-gray-200 bg-white text-gray-500 flex items-center justify-center cursor-pointer transition-colors hover:border-primary-500 hover:text-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              :aria-label="copy.previousFounder"
              :aria-controls="panelId"
              @click="prev"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M15 5L8 12L15 19"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              class="w-11 h-11 rounded-full border border-gray-200 bg-white text-gray-500 flex items-center justify-center cursor-pointer transition-colors hover:border-primary-500 hover:text-primary-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
              :aria-label="copy.nextFounder"
              :aria-controls="panelId"
              @click="next"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 5L16 12L9 19"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useHomeContentStore } from "~/stores/homeContent";

const homeContentStore = useHomeContentStore();
const copy = computed(() => homeContentStore.content.founder);

export interface VisionExperienceData {
  sectionTitle: string;
  quoteText: string;
  founderName: string;
  founderTitle: string;
  founderLink?: string;
  imageSrc: string;
  headerTitle?: string;
  headerSubtitle?: string;
  quoteColor?: string;
}

const props = withDefaults(
  defineProps<{
    /** Every founder to page through; one entry renders without arrows. */
    items: VisionExperienceData[];
    headerTitle?: string;
    headerSubtitle?: string;
  }>(),
  {
    items: () => [],
    headerTitle: "",
    headerSubtitle: "",
  },
);

const panelId = "about-vision-experience-panel";

const activeIndex = ref(0);

const current = computed(() => props.items[activeIndex.value] ?? null);
const hasArrows = computed(() => props.items.length > 1);

/**
 * With a heading to sit beside, the arrows pin to its right from `lg` up and
 * drop below it on narrow screens. Without one (the about page shows this
 * section bare) there is nothing to pin to, so they stay in flow and simply
 * align right above the card.
 */
/**
 * The list arrives after the API call, and an editor may delete the founder
 * that is currently on screen, so clamp rather than trusting the old index.
 */
watch(
  () => props.items.length,
  (length) => {
    if (activeIndex.value > length - 1) {
      activeIndex.value = 0;
    }
  },
);

const prev = () => {
  if (!props.items.length) return;
  activeIndex.value =
    (activeIndex.value - 1 + props.items.length) % props.items.length;
};

const next = () => {
  if (!props.items.length) return;
  activeIndex.value = (activeIndex.value + 1) % props.items.length;
};
</script>

<style scoped>
.founder-slide-enter-active,
.founder-slide-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.founder-slide-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.founder-slide-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
</style>
