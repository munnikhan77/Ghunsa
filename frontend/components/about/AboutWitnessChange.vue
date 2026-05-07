<template>
  <section id="about-witness-change" class="bg-[#1A1D23] py-12 lg:py-20">
    <div class="web-container">

      <div class="text-center mb-10 lg:mb-14">
        <h2 class="H2 text-white">{{ data.title }}</h2>
        <p class="P3 text-gray-400 mt-3">{{ data.subtitle }}</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">

        <!-- MAIN VIDEO -->
        <div class="flex flex-col gap-3">

          <ScriptYouTubePlayer
            v-if="currentVideo"
            :key="currentVideo.youtubeId"
            :video-id="currentVideo.youtubeId"
            class="w-full aspect-video rounded-2xl overflow-hidden"
          >
            <!-- Shown before user clicks -->
            <template #placeholder="{ placeholder }">
              <div class="relative w-full h-full cursor-pointer group">
                <img
                  :src="placeholder || getYoutubeThumbnail(currentVideo?.youtubeId)"
                  class="w-full h-full object-cover"
                  :alt="currentVideo?.title"
                />
                <div class="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all">
                  <div class="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-2xl">
                    <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
                <div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p class="text-white font-medium text-sm">{{ currentVideo?.title }}</p>
                </div>
              </div>
            </template>

            <!-- Shown while iframe loads -->
            <template #loading>
              <div class="w-full h-full bg-black/60 flex items-center justify-center">
                <div class="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            </template>

          </ScriptYouTubePlayer>

          <div v-else class="text-white text-center py-10">
            No video available
          </div>

        </div>

        <!-- SIDEBAR -->
        <div class="bg-[#22252B] rounded-2xl overflow-hidden flex flex-col">

          <div class="flex items-center justify-between px-5 py-4 border-b border-[#2D3039]">
            <h3 class="P5 text-white font-semibold">Playlists</h3>
            <span class="text-xs bg-[#E77619] text-white px-3 py-1 rounded-full">
              {{ data.videos?.length || 0 }} videos
            </span>
          </div>

          <div class="flex-1 overflow-y-auto max-h-[360px] custom-scrollbar">
            <div
              v-for="(video, index) in data.videos"
              :key="video.id"
              class="flex items-center gap-3 px-4 py-3 cursor-pointer border-b border-[#2D3039] transition-colors"
              :class="activeIndex === index ? 'bg-[#2D3039]' : 'hover:bg-[#2A2D35]'"
              @click="setActive(index)"
            >
              <div class="relative flex-shrink-0 w-[80px] h-[50px] rounded-lg overflow-hidden bg-[#333]">
                <img
                  :src="getYoutubeThumbnail(video.youtubeId)"
                  class="w-full h-full object-cover"
                  :alt="video.title"
                  loading="lazy"
                />
                <div class="absolute inset-0 flex items-center justify-center bg-black/30">
                  <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              <p class="text-sm text-white line-clamp-2">{{ video.title }}</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  thumbnailUrl?: string;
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
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #444; border-radius: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #666; }
</style>