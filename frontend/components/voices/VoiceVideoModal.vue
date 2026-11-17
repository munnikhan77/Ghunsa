<template>
  <transition name="modal-fade">
    <div
      v-if="voice"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      @click.self="$emit('close')"
    >
      <div class="w-full max-w-4xl animate-scaleUp">
        <div class="flex justify-end mb-3">
          <button
            type="button"
            :aria-label="copy.closeAria"
            class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all focus:outline-none cursor-pointer"
            @click="$emit('close')"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fill-rule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>

        <div class="rounded-2xl overflow-hidden shadow-2xl bg-black">
          <ScriptYouTubePlayer
            v-if="videoId"
            :key="videoId"
            :video-id="videoId"
            class="w-full aspect-video"
          >
            <template #placeholder="{ placeholder }">
              <div class="relative w-full h-full cursor-pointer group">
                <img
                  :src="placeholder || thumbnail"
                  class="w-full h-full object-cover"
                  :alt="name || title"
                />
                <div
                  class="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all"
                >
                  <div
                    class="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-2xl"
                  >
                    <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div
                  class="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent"
                >
                  <p class="text-white font-bold text-lg">{{ name || title }}</p>
                  <p v-if="school" class="text-white/70 text-sm">{{ school }}</p>
                </div>
              </div>
            </template>
          </ScriptYouTubePlayer>

          <!-- A voice whose link is not a YouTube one still has something to say. -->
          <div v-else class="aspect-video flex items-center justify-center p-6 text-center">
            <a
              v-if="voice.video_url"
              :href="voice.video_url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-white underline break-all"
            >
              {{ voice.video_url }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watch } from "vue";
import { useVoicesContentStore } from "~/stores/voicesContent";
import { useLocalized } from "~/composables/useLocalized";
import { youtubeId, youtubeThumbnail } from "~/composables/useVoiceVideo";
import type { VoiceApiItem } from "~/stores/voices";

const props = defineProps<{ voice: VoiceApiItem | null }>();

defineEmits<{ close: [] }>();

const voicesContentStore = useVoicesContentStore();
const { localized } = useLocalized();

const copy = computed(() => voicesContentStore.content);

const title = computed(() => localized(props.voice, "title"));
const name = computed(() => localized(props.voice, "student_name"));
const school = computed(() => localized(props.voice, "school_name"));
const videoId = computed(() => youtubeId(props.voice?.video_url));
const thumbnail = computed(
  () => props.voice?.image || youtubeThumbnail(videoId.value)
);

// The page behind the overlay must not scroll while a video is open. Owning
// this here means no page can forget to put the scrollbar back.
const lockScroll = (locked: boolean) => {
  if (!import.meta.client) return;
  document.body.style.overflow = locked ? "hidden" : "";
};

watch(() => props.voice, (voice) => lockScroll(Boolean(voice)));

onBeforeUnmount(() => lockScroll(false));
</script>

<style scoped>
@keyframes scaleUp {
  from {
    transform: scale(0.92);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-scaleUp {
  animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
