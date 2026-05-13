<template>
    <div class="relative">
      <q-circular-progress
        show-value
        :value="value"
        size="64px"
        :thickness="0.1"
        track-color="blue-2"
        class="gradient-progress"
      >
        <div class="tw-font-ibmPlexSans tw-text-lg tw-text-primary-700 tw-font-semibold">
          {{ value }}%
        </div>
      </q-circular-progress>
      <svg width="0" height="0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="circularGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2374e1" />
            <stop offset="100%" stop-color="#e234b1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue'
  
  interface Props {
    modelValue?: number
  }
  
  const props = withDefaults(defineProps<Props>(), {
    modelValue: 70
  })
  
  const value = computed(() => props.modelValue)
  </script>
  
  <style scoped>
  .gradient-progress {
    --q-color-primary: none;
  }
  
  .gradient-progress :deep(.q-circular-progress__circle) {
    stroke: url(#circularGradient) !important;
    stroke-linecap: round;
  }
  
  .gradient-progress :deep(.q-circular-progress__track) {
    stroke: rgba(35, 116, 225, 0.1);
  }
  </style>