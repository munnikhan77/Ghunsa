<template>
  <div class="bg-[#F5F7FA] rounded-[24px] p-6 sm:p-8 flex flex-col gap-4">
    <div class="w-12 h-12 rounded-full bg-[#BA3572] flex items-center justify-center text-white shadow-sm shrink-0">
      <slot name="icon">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      </slot>
    </div>
    <div>
      <h4 class="text-[19px] font-bold text-gray-900 mb-2">{{ title }}</h4>
      <p class="text-[14px] text-gray-500 leading-relaxed">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  description: string;
}>();
</script>
