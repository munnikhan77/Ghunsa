<template>
  <section id="about-witness-change" class="witness-section">
    <div class="web-container">

      <!-- Section Header -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="witness-title">{{ data.title }}</h2>
        <p class="witness-subtitle mt-3">{{ data.subtitle }}</p>
      </div>

      <!-- Content Grid -->
      <div class="witness-grid">

        <!-- Left: Video Player -->
        <div class="video-player-wrapper">
          <ScriptYouTubePlayer
            v-if="currentVideo"
            :key="currentVideo.youtubeId"
            :video-id="currentVideo.youtubeId"
            class="w-full aspect-video rounded-2xl overflow-hidden shadow-lg"
          >
            <!-- Placeholder before user clicks — no dark overlay, full thumbnail visible -->
            <template #placeholder="{ placeholder }">
              <div class="relative w-full h-full cursor-pointer group">
                <img
                  :src="placeholder || getYoutubeThumbnail(currentVideo?.youtubeId)"
                  class="w-full h-full object-cover"
                  :alt="currentVideo?.title"
                />
                <!-- Play button: only visible on hover, no bg tint on the video -->
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div class="play-btn group-hover:scale-110 transition-transform duration-200">
                    <svg class="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <!-- Always-visible play button at rest (no overlay) -->
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:hidden">
                  <div class="play-btn">
                    <svg class="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </template>

            <!-- Loading state — no black bg -->
            <template #loading>
              <div class="w-full h-full flex items-center justify-center">
                <div class="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            </template>
          </ScriptYouTubePlayer>

          <div v-else class="text-gray-500 text-center py-10">
            {{ copy.noVideo }}
          </div>
        </div>

        <!-- Right: Playlist Panel -->
        <div class="playlist-shell">
          <!-- Panel Header -->
          <div class="playlist-header">
            <h3 class="playlist-title">{{ copy.playlists }}</h3>
            <span class="playlist-badge">
              {{ digits(data.videos?.length || 0) }} {{ copy.videosLabel }}
            </span>
          </div>

          <!-- Playlist Items -->
          <div class="playlist-panel">
            <div class="playlist-scroll custom-scrollbar">
              <div
                v-for="(video, index) in data.videos"
                :key="video.id"
                class="playlist-item"
                :class="{ 'playlist-item--active': activeIndex === index }"
                @click="setActive(index)"
              >
                <!-- Thumbnail -->
                <div class="playlist-thumb">
                  <img
                    :src="video.thumbnailUrl || getYoutubeThumbnail(video.youtubeId)"
                    class="w-full h-full object-cover"
                    :alt="video.title"
                    loading="lazy"
                  />
                </div>

                <!-- Info -->
                <div class="playlist-info">
                  <p class="playlist-video-title">{{ video.title }}</p>
                  <span v-if="activeIndex === index" class="playing-now-label">{{
                    copy.playingNow
                  }}</span>
                  <span class="video-duration">{{ video.duration  }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useAboutContentStore } from "~/stores/aboutContent";
import { useLocalized } from "~/composables/useLocalized";

const aboutContentStore = useAboutContentStore();
const copy = computed(() => aboutContentStore.content.witness);

// Counts render in Devanagari digits while Nepali is selected.
const { digits } = useLocalized();

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  thumbnailUrl?: string;
  duration?: string;
}

export interface WitnessChangeData {
  title: string;
  subtitle: string;
  videos: VideoItem[];
}

const props = defineProps<{ data: WitnessChangeData }>();

const activeIndex = ref(0);

const currentVideo = computed<VideoItem | undefined>(() => {
  const videos = props.data?.videos;
  if (!videos || videos.length === 0) return undefined;
  return videos[activeIndex.value] ?? videos[0];
});

function setActive(index: number) {
  if (props.data?.videos && index < props.data.videos.length) {
    activeIndex.value = index;
  }
}

function getYoutubeThumbnail(id?: string) {
  if (!id) return "";
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}
</script>

<style scoped>
/* ── Section Background ── */
.witness-section {
  background: linear-gradient(160deg, #dce9f8 0%, #e8f1fb 40%, #edf3fc 100%);
}

/* ── Header ── */
.witness-title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  color: #1a1d23;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.witness-subtitle {
  font-size: 1rem;
  color: #6b7280;
}

/* ── Layout Grid ── */
.witness-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
  align-items: start;
}
@media (max-width: 1024px) {
  .witness-grid {
    grid-template-columns: 1fr;
  }
}

/* ── Video Player ── */
.video-player-wrapper {
  position: relative;
}
.play-btn {
  width: 72px;
  height: 72px;
  background: rgba(0, 0, 0, 0.75);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 24px rgba(0,0,0,0.4);
}
.video-controls-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px 14px;
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.play-icon-sm {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.video-progress-bar {
  position: absolute;
  bottom: 36px;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255,255,255,0.3);
}
.video-progress-fill {
  width: 6%;
  height: 100%;
  background: #fff;
  border-radius: 2px;
}

/* ── Playlist Panel ── */
.playlist-shell {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.playlist-panel {
  background: rgba(255, 255, 255, 0.96);
  border-radius: 28px;
  box-shadow:
    0 28px 48px rgba(114, 141, 193, 0.16),
    0 8px 18px rgba(114, 141, 193, 0.08);
  overflow: hidden;
  padding: 12px;
  backdrop-filter: blur(8px);
}

.playlist-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.playlist-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #2f3642;
}
.playlist-badge {
  font-size: 0.85rem;
  font-weight: 600;
  color: #C2407C;
  background: linear-gradient(180deg, #F2D5E3 0%, #F2D5E3 100%);
  padding: 6px 12px;
  border-radius: 999px;
  letter-spacing: 0.01em;
}

/* ── Playlist Scroll ── */
.playlist-scroll {
  overflow-y: auto;
  max-height: 460px;
  flex: 1;
  padding: 2px;
}

/* ── Playlist Item ── */
.playlist-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px;
  cursor: pointer;
  transition:
    background 0.18s ease,
    transform 0.18s ease,
    box-shadow 0.18s ease;
  border-radius: 16px;
  margin: 4px;
}
.playlist-item:hover {
  background: #f3f8ff;
  transform: translateY(-1px);
}
.playlist-item--active {
  background: #eaf4fb;
  box-shadow: inset 0 0 0 1px rgba(167, 198, 229, 0.4);
}

/* ── Thumbnail ── */
.playlist-thumb {
  position: relative;
  flex-shrink: 0;
  width: 92px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  background: #b8d4ef;
}

/* ── Playlist Info ── */
.playlist-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding-top: 1px;
}
.playlist-video-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: #2e3641;
  line-height: 1.28;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.playing-now-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: #3c99e8;
  letter-spacing: 0.01em;
}
.video-duration {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 500;
  color: #7f95aa;
  background: #eef3f7;
  padding: 2px 7px;
  border-radius: 999px;
  width: fit-content;
}

@media (max-width: 640px) {
  .playlist-panel {
    border-radius: 24px;
    padding: 10px;
  }

  .playlist-thumb {
    width: 84px;
    height: 56px;
  }

  .playlist-video-title {
    font-size: 0.9rem;
  }
}

/* ── Scrollbar ── */
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #d1d9f0; border-radius: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a8b8e0; }
</style>
