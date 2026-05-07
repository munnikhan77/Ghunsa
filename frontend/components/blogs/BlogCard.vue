<template>
  <div
    class="bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col h-full">
    <div class="w-full h-[200px] overflow-hidden">
      <img :src="imageSrc" :alt="title"
        class="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
    </div>

    <div class="p-6 flex flex-col flex-1">
      <h3 class="text-[17px] font-bold text-gray-900 mb-2 line-clamp-2 leading-snug">
        {{ title }}
      </h3>
      <p class="text-[14px] text-gray-500 mb-6 line-clamp-2 leading-relaxed">
        {{ description }}
      </p>

      <div
        class="mt-auto flex items-center gap-1.5 text-[#2FA4D9] font-semibold text-sm cursor-pointer hover:text-[#258ab8] transition-colors w-fit">
        View Post
        <svg class="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc: string;
  title: string;
  description: string;
}>();
</script>
