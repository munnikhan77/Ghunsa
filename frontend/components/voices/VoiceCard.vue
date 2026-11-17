<template>
  <button
    type="button"
    class="bg-white rounded-[20px] overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-500 group cursor-pointer flex flex-col hover:scale-[1.02] text-left w-full"
    :aria-label="copy.playAria(title)"
    @click="$emit('play', voice)"
  >
    <!-- Thumbnail with play button -->
    <div class="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
      <img
        :src="thumbnail"
        :alt="name || title"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      <div
        class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
      />

      <div class="absolute inset-0 flex items-center justify-center">
        <div
          class="w-12 h-12 bg-[#4197C399] group-hover:bg-[#2FA4D9] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 backdrop-blur-sm"
        >
          <svg class="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>

      <div class="absolute bottom-0 left-0 right-0 p-3">
        <p class="text-white text-xs sm:text-sm font-bold leading-tight line-clamp-1">
          {{ title }}
        </p>
        <p v-if="subtitle" class="text-white/80 text-[10px] sm:text-xs mt-0.5 line-clamp-1">
          {{ subtitle }}
        </p>
      </div>
    </div>

    <!-- Speaker -->
    <div class="p-4 sm:p-5">
      <h3
        class="P1-SB text-[#262626] leading-snug mb-0.5 group-hover:text-[#2FA4D9] transition-colors line-clamp-1"
      >
        {{ name || title }}
      </h3>
      <p v-if="school" class="text-sm text-gray-500 line-clamp-1">
        {{ school }}
      </p>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useVoicesContentStore } from "~/stores/voicesContent";
import { useLocalized } from "~/composables/useLocalized";
import { youtubeId, youtubeThumbnail } from "~/composables/useVoiceVideo";
import type { VoiceApiItem } from "~/stores/voices";

const props = defineProps<{ voice: VoiceApiItem }>();

defineEmits<{ play: [voice: VoiceApiItem] }>();

const voicesContentStore = useVoicesContentStore();
const { localized } = useLocalized();

const copy = computed(() => voicesContentStore.content);

const title = computed(() => localized(props.voice, "title"));
const subtitle = computed(() => localized(props.voice, "card_type"));
const name = computed(() => localized(props.voice, "student_name"));
const school = computed(() => localized(props.voice, "school_name"));

// An editor may upload a thumbnail or rely on the one YouTube already has.
const thumbnail = computed(
  () => props.voice.image || youtubeThumbnail(youtubeId(props.voice.video_url))
);
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
