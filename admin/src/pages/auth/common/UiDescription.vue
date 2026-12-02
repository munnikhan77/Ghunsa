<template>
    <div class="P3 tw-text-gray-500">
      {{ data }}
    </div>
  </template>
  
  <script setup lang='ts'>
 interface Props {
  data?: string;
}
defineProps<Props>();
  </script>
  