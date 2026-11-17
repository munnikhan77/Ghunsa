<template>
  <section ref="sectionRef" class="impact-section py-16 lg:py-36  select-none relative overflow-hidden">
    <!-- Background Image -->
    <img
      :src="bgImage"
      alt=""
      class="absolute inset-0 w-full h-full object-cover pointer-events-none"
    />

    <div class="relative z-10">
      <!-- Header -->
      <div class="text-center mb-8 lg:mb-10">
        <h2 class="D2  text-natural-900 tracking-tight mb-3">
          {{ copy.heading }}
        </h2>
        <p class="P1 text-gray-500 max-w-2xl mx-auto leading-relaxed">
          {{ copy.intro }}
        </p>
      </div>

      <!-- Year Tabs -->
      <!-- Scrolls sideways on narrow screens: the year list grows every year
           and must not stretch the page. -->
      <div class="no-scrollbar flex justify-start overflow-x-auto mb-12 lg:mb-16 sm:justify-center">
        <div class="inline-flex w-max flex-nowrap bg-white rounded-full p-1.5 border border-[#D5ECF8]">
          <button
            v-for="year in years"
            :key="year"
            @click="selectYear(year)"
            :class="[
              'px-5 sm:px-8 py-2 rounded-full P2-SB whitespace-nowrap transition-all duration-300',
              selectedYear === year ? 'bg-[#2B8ECA] text-white shadow-md' : 'text-gray-500 hover:text-gray-800'
            ]"
          >
            {{ digits(year) }}
          </button>
        </div>
      </div>

      <!-- Stats Row -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 lg:gap-24">
        <!-- Stat Item -->
        <div 
          v-for="(stat, index) in currentStats" 
          :key="stat.key"
          class="flex flex-col items-center group min-w-[150px] sm:min-w-[220px]"
        >
         <img
              :src="stat.image"
              :alt="statLabel(stat.key)"
              class="w-[120px] h-[120px] lg:w-[120px] lg:h-[120px] object-contain"
            />
       
          <!-- Animated Number -->
          <span class="D2 text-primary-800 tabular-nums mb-1.5 transition-all duration-300">
            {{ digits(formatNumber(animatedValues[index])) }}
          </span>

          <!-- Label -->
          <span class="P1-M text-gray-800 tracking-wide">
            {{ statLabel(stat.key) }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import bgImage from '@/assets/img/home/image1.png';
import { useHomeContentStore } from '~/stores/homeContent';
import { useLocalized } from '~/composables/useLocalized';
import englishMediumImage from '@/assets/img/englishMedium.png';
import enrolledStudentsImage from '@/assets/img/image.png';
import nepaliMediumImage from '@/assets/img/NepaliMedium.png';


// --- Stats Data ---
// The stat's language-independent id. Labels are looked up from the content
// store by this key, so a translation never has to match on English text.
type ImpactStatKey = 'englishMedium' | 'enrolledStudents' | 'nepaliMedium';

interface ImpactStat {
  value: number;
  key: ImpactStatKey;
  image: string;
  bgClass: string;
}

const homeContentStore = useHomeContentStore();
const { digits } = useLocalized();

const copy = computed(() => homeContentStore.content.impact);
const statLabel = (key: ImpactStatKey) => copy.value.statLabels[key];

const years = [ '2082', '2081', ];
const selectedYear = ref('2082');

// Structure data by year so it can be updated per year later
const statsData: Record<string, ImpactStat[]> = {
  '2080': [
    {
      value: 72276,
      key: 'englishMedium',
      image: englishMediumImage,
      bgClass: 'bg-gradient-to-br from-blue-50 to-slate-100 border-2 border-blue-100',
    },
    {
      value: 150017,
      key: 'enrolledStudents',
      image: enrolledStudentsImage,
      bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-100 border-2 border-sky-100',
    },
    {
      value: 77741,
      key: 'nepaliMedium',
      image: nepaliMediumImage,
      bgClass: 'bg-gradient-to-br from-red-50 to-rose-100 border-2 border-red-100',
    },
  ],
  '2081': [
    {
      value: 84087,
      key: 'englishMedium',
      image: englishMediumImage,
      bgClass: 'bg-gradient-to-br from-blue-50 to-slate-100 border-2 border-blue-100',
    },
    {
      value: 182550,
      key: 'enrolledStudents',
      image: enrolledStudentsImage,
      bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-100 border-2 border-sky-100',
    },
    {
      value: 98463,
      key: 'nepaliMedium',
      image: nepaliMediumImage,
      bgClass: 'bg-gradient-to-br from-red-50 to-rose-100 border-2 border-red-100',
    },
  ],
  '2082': [
    { value: 80882, key: 'englishMedium', image: englishMediumImage, bgClass: '' },
    { value: 159652, key: 'enrolledStudents', image: enrolledStudentsImage, bgClass: '' },
    { value: 78770, key: 'nepaliMedium', image: nepaliMediumImage, bgClass: '' },
  ],
  '2083': [
    { value: 72276, key: 'englishMedium', image: englishMediumImage, bgClass: '' },
    { value: 150017, key: 'enrolledStudents', image: enrolledStudentsImage, bgClass: '' },
    { value: 77741, key: 'nepaliMedium', image: nepaliMediumImage, bgClass: '' },
  ],
};

const currentStats = computed(() => statsData[selectedYear.value]);

// --- Animated Count-Up Logic ---
const animatedValues = ref<number[]>([0, 0, 0]);
const sectionRef = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;
let hasAnimated = false;

function selectYear(year: string) {
  if (selectedYear.value !== year) {
    selectedYear.value = year;
    hasAnimated = false; // Reset animation
    // Reset values to 0 before animating
    animatedValues.value = [0, 0, 0];
    animateCountUp();
  }
}

function formatNumber(num: number): string {
  // Indian numbering: 1,42,568 format
  const str = Math.floor(num).toString();
  if (str.length <= 3) return str;
  
  let lastThree = str.slice(-3);
  let remaining = str.slice(0, -3);
  
  // Add commas every 2 digits for the remaining part
  if (remaining.length > 0) {
    lastThree = ',' + lastThree;
  }
  const formatted = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  return formatted;
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function animateCountUp() {
  if (hasAnimated) return;
  hasAnimated = true;

  const duration = 2000; // ms
  const startTime = performance.now();
  const stats = currentStats.value;

  function tick(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutExpo(progress);

    for (let i = 0; i < stats.length; i++) {
      animatedValues.value[i] = Math.floor(easedProgress * stats[i].value);
    }

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      // Ensure final values are exact
      for (let i = 0; i < stats.length; i++) {
        animatedValues.value[i] = stats[i].value;
      }
    }
  }

  requestAnimationFrame(tick);
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCountUp();
        }
      });
    },
    { threshold: 0.3 }
  );

  if (sectionRef.value) {
    observer.observe(sectionRef.value);
  }
});

onBeforeUnmount(() => {
  if (observer && sectionRef.value) {
    observer.unobserve(sectionRef.value);
  }
});
</script>

<style scoped>
.impact-section {
  background: transparent;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}
</style>
