<template>
  <section class="success-stories-section  select-none">
    <div class="web-container">
      <!-- Header -->
      <div class="text-center mb-10 lg:mb-14">
        <h2 class="D2 text-natural-900 tracking-tight mb-3">
          विद्यार्थीको आवाज
        </h2>
        <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
          Listen to the experiences of students who achieved their academic goals with us.
        </p>
      </div>

      <!-- Stories Grid -->
      <div :class="['grid gap-4', stories.length === 1 ? 'grid-cols-1 max-w-sm mx-auto' : stories.length === 2 ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto' : stories.length === 3 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4']">
        <div
          v-for="story in stories.slice(0, 4)"
          :key="story.id"
          class="bg-white rounded-[20px] overflow-hidden shadow-md hover:shadow-xl border border-gray-100 hover:border-gray-200 transition-all duration-500 group cursor-pointer flex flex-col hover:scale-[1.02]"
          @click="openVideoModal(story)"
        >
          <!-- Thumbnail with Play Button & Duration -->
          <div class="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
            <img
              :src="story.thumbnail"
              :alt="story.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />

            <!-- Dark gradient overlay at bottom -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>

            <!-- Play Button -->
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-12 h-12 bg-[#4197C399] group-hover:bg-[#2FA4D9] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 backdrop-blur-sm">
                <svg class="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>

            <!-- Video Title Overlay -->
            <div class="absolute bottom-0 left-0 right-0 p-3">
              <p class="text-white text-xs sm:text-sm font-bold leading-tight line-clamp-1">
                {{ story.videoTitle }}
              </p>
              <p class="text-white/80 text-[10px] sm:text-xs mt-0.5">
                {{ story.videoSubtitle }}
              </p>
            </div>

            <!-- Duration Badge -->
            <div
              v-if="story.duration"
              class="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded"
            >
              {{ story.duration }}
            </div>
          </div>

          <!-- Student Info -->
          <div class="p-4 sm:p-5">
            <h3 class="P1-SB text-[#262626] leading-snug mb-0.5 group-hover:text-[#2FA4D9] transition-colors">
              {{ story.name }}
            </h3>
            <p class="text-sm text-gray-500">
              {{ story.school }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Video Modal -->
    <transition name="modal-fade">
      <div
        v-if="activeStory"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
        @click.self="closeVideoModal"
      >
        <div class="w-full max-w-4xl animate-scaleUp">
          <!-- Close Button -->
          <div class="flex justify-end mb-3">
            <button
              @click="closeVideoModal"
              class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </button>
          </div>

          <!-- YouTube Player -->
          <div class="rounded-2xl overflow-hidden shadow-2xl bg-black">
            <ScriptYouTubePlayer
              :key="activeStory.youtubeId"
              :video-id="activeStory.youtubeId"
              class="w-full aspect-video"
            >
              <!-- Placeholder before play -->
              <template #placeholder="{ placeholder }">
                <div class="relative w-full h-full cursor-pointer group">
                  <img
                    :src="placeholder || getYoutubeThumbnail(activeStory?.youtubeId)"
                    class="w-full h-full object-cover"
                    :alt="activeStory?.name"
                  />
                  <div class="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all">
                    <div class="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-2xl">
                      <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  <div class="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                    <p class="text-white font-bold text-lg">{{ activeStory?.name }}</p>
                    <p class="text-white/70 text-sm">{{ activeStory?.school }}</p>
                  </div>
                </div>
              </template>

              <!-- Loading spinner -->
              <template #loading>
                <div class="w-full h-full bg-black/60 flex items-center justify-center">
                  <div class="w-10 h-10 border-4 border-[#2FA4D9] border-t-transparent rounded-full animate-spin"></div>
                </div>
              </template>

            </ScriptYouTubePlayer>
          </div>

          <!-- Student info below player -->
          <div class="mt-4 text-center">
            <h3 class="text-white font-bold text-xl">{{ activeStory.name }}</h3>
            <p class="text-white/60 text-sm">{{ activeStory.school }}</p>
          </div>
        </div>
      </div>
    </transition>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useSuccessStoriesStore, type SuccessStoryApiItem } from '~/stores/successStories';

// Import thumbnail images
import thumb1 from '@/assets/img/Samridhhi Koirala.jpg';
import thumb2 from '@/assets/img/Shristhi Dhungana.jpg';
import thumb3 from '@/assets/img/Smriti Parajuli.jpg';
import thumb4 from '@/assets/img/Tulsi Air.jpg';
import thumb5 from '@/assets/img/Priti Pokhrel.jpg';
import thumb6 from '@/assets/img/Achsah Bardewa.jpg';
import thumb7 from '@/assets/img/Bidhya Laxmi Khuswaha.jpg';

interface SuccessStory {
  id: number;
  name: string;
  school: string;
  videoTitle: string;
  videoSubtitle: string;
  thumbnail: string;
  duration: string;
  youtubeId: string;
}

const fallbackStories: SuccessStory[] = [
  {
    id: 1,
    name: 'Samriddhi Koirala',
    school: 'Gems School',
    videoTitle: 'SUCCESS STORY',
    videoSubtitle: 'Journey to Achievement',
    thumbnail: thumb1,
    duration: '1:21',
    youtubeId: 'tz5hz08BoaY', 
  },
  {
    id: 2,
    name: 'Shristhi Dhungana',
    school: 'Ujjwal Shishu English School',
    videoTitle: 'EMPOWERING YOUNG MINDS',
    videoSubtitle: 'The Future of Education',
    thumbnail: thumb2,
    duration: '0:58',
    youtubeId: 'fXxZ_uF8blI', 
  },
  {
    id: 3,
    name: 'Smriti Parajuli',
    school: 'Shree Janata Secondary School',
    videoTitle: 'Unlocking Potential',
    videoSubtitle: 'The Path to Success',
    thumbnail: thumb3,
    duration: '0:49',
    youtubeId: 'Z8zZKhwa4rk', 
  },
  {
    id: 4,
    name: 'Tulsi Air',
    school: 'Tribhuwan Secondary School',
    videoTitle: 'Changing Lives Through Education',
    videoSubtitle: 'Real Stories, Real Impact',
    thumbnail: thumb4,
    duration: '1:18',
    youtubeId: '2hocybd_nDU', 
  },
  {
    id: 5,
    name: 'Priti Pokhrel',
    school: 'Kaushika School',
    videoTitle: 'From Dreams to Reality',
    videoSubtitle: 'Inspiring Success Stories',
    thumbnail: thumb5,
    duration: '2:45',
    youtubeId: 'nXppEElvKRE', 
  },
  {
    id: 6,
    name: 'Achsah Bardewa',
    school: 'Kitini Secondary School',
    videoTitle: 'Transforming Education',
    videoSubtitle: 'Empowering the Next Generation',
    thumbnail: thumb6,
    duration: '3:30',
    youtubeId: '9xZ0w22c5Ec', 
  },
  {
    id: 7,
    name: 'Bidhya Laxmi Kushwaha',
    school: '',
    videoTitle: 'Education for All',
    videoSubtitle: 'Breaking Barriers, Building Futures',
    thumbnail: thumb7,
    duration: '4:00',
    youtubeId: 's8JMN_cjkog',
  }
];

function getYoutubeThumbnail(id?: string) {
  if (!id) return '';
  return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
}

function extractYoutubeId(url?: string | null): string {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return match?.[1] ?? '';
}

const successStoriesStore = useSuccessStoriesStore();

const stories = computed<SuccessStory[]>(() => {
  const apiStories = successStoriesStore.successStories;
  if (!apiStories.length) return fallbackStories;

  return apiStories.map((item: SuccessStoryApiItem) => {
    const youtubeId = extractYoutubeId(item.video_url);
    return {
      id: item.id,
      name: item.student_name || item.title,
      school: item.school_name || '',
      videoTitle: item.title,
      videoSubtitle: item.card_type || '',
      thumbnail: item.image || getYoutubeThumbnail(youtubeId),
      duration: '',
      youtubeId,
    };
  });
});

const activeStory = ref<SuccessStory | null>(null);

function openVideoModal(story: SuccessStory) {
  activeStory.value = story;
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  activeStory.value = null;
  document.body.style.overflow = '';
}

onMounted(async () => {
  try {
    await successStoriesStore.getSuccessStories();
  } catch (err) {
    console.error('Failed to load success stories:', err);
  }
});
</script>

<style scoped>
.success-stories-section {
  background: linear-gradient(180deg, #f0f7fc 0%, #FBFCFE 50%, #f0f7fc 100%);
}

@keyframes scaleUp {
  from { transform: scale(0.92); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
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

.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
