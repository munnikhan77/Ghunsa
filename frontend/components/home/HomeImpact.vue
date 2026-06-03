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
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="D2  text-natural-900 tracking-tight mb-3">
          Our Growing Impact
        </h2>
        <p class="P1 text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Sharing stories, ideas, and experiences that inspire learning and growth.
        </p>
      </div>

      <!-- Stats Row -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 lg:gap-24">
        <!-- Stat Item -->
        <div 
          v-for="(stat, index) in stats" 
          :key="stat.label"
          class="flex flex-col items-center group "
        >
         <img
              :src="stat.image"
              :alt="stat.label"
              class="w-[120px] h-[120px] lg:w-[120px] lg:h-[120px] object-contain"
            />
       
          <!-- Animated Number -->
          <span class="D2 text-primary-800 tabular-nums mb-1.5 transition-all duration-300">
            {{ formatNumber(animatedValues[index]) }}
          </span>

          <!-- Label -->
          <span class="P1-M text-gray-800 tracking-wide">
            {{ stat.label }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import bgImage from '@/assets/img/home/image1.png';
import englishMediumImage from '@/assets/img/englishMedium.png';
import enrolledStudentsImage from '@/assets/img/image.png';
import nepaliMediumImage from '@/assets/img/NepaliMedium.png';


// --- Stats Data ---
interface ImpactStat {
  value: number;
  label: string;
  image: string;
  bgClass: string;
}

const stats: ImpactStat[] = [
  {
    value: 72276,
    label: 'English Medium',
    image: englishMediumImage,
    bgClass: 'bg-gradient-to-br from-blue-50 to-slate-100 border-2 border-blue-100',
  },
  {
    value: 150017,
    label: 'Enrolled Students',
    image: enrolledStudentsImage,
    bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-100 border-2 border-sky-100',
  },
  {
    value: 77741,
    label: 'Nepali Medium',
    image: nepaliMediumImage,
    bgClass: 'bg-gradient-to-br from-red-50 to-rose-100 border-2 border-red-100',
  },
];

// --- Animated Count-Up Logic ---
const animatedValues = ref<number[]>(stats.map(() => 0));
const sectionRef = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;
let hasAnimated = false;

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
