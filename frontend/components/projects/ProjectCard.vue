<template>
  <div class="flex flex-col bg-white rounded-[20px] sm:rounded-[24px] overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300 h-full group">
    <!-- Image -->
    <div class="w-full h-[200px] sm:h-[220px] overflow-hidden shrink-0">
      <img :src="imageSrc" :alt="title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
    </div>
    
    <!-- Content -->
    <div class="p-6 flex flex-col flex-1 bg-white">
      <h3 class="text-[16px] sm:text-[17px] font-bold text-gray-900 mb-2.5 line-clamp-2 leading-snug">
        {{ title }}
      </h3>
      <p class="text-[13px] sm:text-[14px] text-gray-500 mb-6 line-clamp-2 leading-relaxed">
        {{ description }}
      </p>
      
      <!-- Button -->
      <button class="mt-auto w-full py-2.5 rounded-full text-[13px] font-semibold text-[#2FA4D9] bg-transparent border border-[#2FA4D9]/40 hover:bg-[#2FA4D9] hover:text-white hover:border-[#2FA4D9] transition-all duration-300">
        {{ buttonLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc: string;
  title: string;
  description: string;
  buttonLabel: string;
}>();
</script>
