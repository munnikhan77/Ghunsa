<template>
  <section ref="sectionRef" class="impact-section py-16 lg:py-24 select-none relative overflow-hidden">
    <!-- Background Image -->
    <img
      :src="bgImage"
      alt=""
      class="absolute inset-0 w-full h-full object-cover pointer-events-none"
    />

    <div class="web-container relative z-10">
      <!-- Header -->
      <div class="text-center mb-12 lg:mb-16">
        <h2 class="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight mb-3">
          Our Growing Impact
        </h2>
        <p class="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Sharing stories, ideas, and experiences that inspire learning and growth.
        </p>
      </div>

      <!-- Stats Row -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 lg:gap-24">
        <!-- Stat Item -->
        <div 
          v-for="(stat, index) in stats" 
          :key="stat.label"
          class="flex flex-col items-center group"
        >
          <!-- Circular Icon -->
          <div 
            class="w-24 h-24 lg:w-28 lg:h-28 rounded-full flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 shadow-lg"
            :class="stat.bgClass"
          >
            <component :is="stat.icon" class="w-12 h-12 lg:w-14 lg:h-14" />
          </div>

          <!-- Animated Number -->
          <span class="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2FA4D9] tabular-nums mb-1.5 transition-all duration-300">
            {{ formatNumber(animatedValues[index]) }}
          </span>

          <!-- Label -->
          <span class="text-sm sm:text-base font-semibold text-gray-700 tracking-wide">
            {{ stat.label }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, h, type Component } from 'vue';
import bgImage from '@/assets/img/home/HomeBg.png';

// --- Flag/Icon Components ---
const UKFlagIcon: Component = {
  name: 'UKFlagIcon',
  render() {
    return h('svg', { viewBox: '0 0 60 40', xmlns: 'http://www.w3.org/2000/svg' }, [
      // White background
      h('rect', { width: '60', height: '40', fill: '#012169' }),
      // White diagonal
      h('path', { d: 'M0 0L60 40M60 0L0 40', stroke: '#fff', 'stroke-width': '8' }),
      // Red diagonal
      h('path', { d: 'M0 0L60 40M60 0L0 40', stroke: '#C8102E', 'stroke-width': '4' }),
      // White cross
      h('path', { d: 'M30 0V40M0 20H60', stroke: '#fff', 'stroke-width': '10' }),
      // Red cross
      h('path', { d: 'M30 0V40M0 20H60', stroke: '#C8102E', 'stroke-width': '6' }),
    ]);
  }
};

const GraduateIcon: Component = {
  name: 'GraduateIcon',
  render() {
    return h('svg', { viewBox: '0 0 64 64', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }, [
      // Face circle
      h('circle', { cx: '32', cy: '28', r: '14', fill: '#FDDCB5' }),
      // Hair
      h('path', { d: 'M18 28c0-7.73 6.27-14 14-14s14 6.27 14 14', fill: '#3B2F2F' }),
      // Eyes
      h('circle', { cx: '26', cy: '30', r: '1.5', fill: '#333' }),
      h('circle', { cx: '38', cy: '30', r: '1.5', fill: '#333' }),
      // Mouth
      h('path', { d: 'M28 35q4 3 8 0', stroke: '#333', 'stroke-width': '1.2', fill: 'none', 'stroke-linecap': 'round' }),
      // Graduation cap - board
      h('polygon', { points: '12,18 32,8 52,18 32,24', fill: '#1B3A5C' }),
      // Cap top
      h('rect', { x: '26', y: '14', width: '12', height: '4', rx: '1', fill: '#1B3A5C' }),
      // Tassel
      h('line', { x1: '44', y1: '18', x2: '50', y2: '26', stroke: '#D4A843', 'stroke-width': '2', 'stroke-linecap': 'round' }),
      h('circle', { cx: '50', cy: '27', r: '2', fill: '#D4A843' }),
      // Body / shoulders
      h('path', { d: 'M16 56c0-10 7-16 16-16s16 6 16 16', fill: '#1B3A5C' }),
      // Collar
      h('path', { d: 'M26 42l6 6 6-6', stroke: '#fff', 'stroke-width': '2', fill: 'none' }),
    ]);
  }
};

const NepalFlagIcon: Component = {
  name: 'NepalFlagIcon',
  render() {
    return h('svg', { viewBox: '0 0 60 60', xmlns: 'http://www.w3.org/2000/svg' }, [
      // Simplified Nepal flag pennants
      // Bottom pennant
      h('polygon', { points: '10,5 50,22 10,38', fill: '#DC143C', stroke: '#003893', 'stroke-width': '2.5' }),
      // Top pennant
      h('polygon', { points: '10,20 45,35 10,52', fill: '#DC143C', stroke: '#003893', 'stroke-width': '2.5' }),
      // Moon (crescent) on top pennant
      h('circle', { cx: '24', cy: '16', r: '5', fill: '#fff' }),
      h('circle', { cx: '26', cy: '15', r: '4', fill: '#DC143C' }),
      // Sun (star shape) on bottom pennant
      h('circle', { cx: '24', cy: '33', r: '4', fill: '#fff' }),
      // Star rays
      h('polygon', { points: '24,27 25.5,31 30,31 26.5,34 28,38 24,35.5 20,38 21.5,34 18,31 22.5,31', fill: '#fff' }),
    ]);
  }
};

// --- Stats Data ---
interface ImpactStat {
  value: number;
  label: string;
  icon: Component;
  bgClass: string;
}

const stats: ImpactStat[] = [
  {
    value: 92443,
    label: 'English Medium',
    icon: UKFlagIcon,
    bgClass: 'bg-gradient-to-br from-blue-50 to-slate-100 border-2 border-blue-100',
  },
  {
    value: 142568,
    label: 'Enrolled Students',
    icon: GraduateIcon,
    bgClass: 'bg-gradient-to-br from-sky-50 to-cyan-100 border-2 border-sky-100',
  },
  {
    value: 50185,
    label: 'Nepali Medium',
    icon: NepalFlagIcon,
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
