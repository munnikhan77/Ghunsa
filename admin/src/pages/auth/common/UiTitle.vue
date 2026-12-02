<template>
    <div class="H3 tw-text-primary-700">
      {{ label }}
    </div>
  </template>
  
  <script setup lang='ts'>
 interface Props {
  label?: string;
}
defineProps<Props>();
  </script>
  