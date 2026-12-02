<template>
  <div
    class="tw-bg-gradient-to-r tw-from-blue-600 tw-to-pink-500 tw-bg-clip-text tw-text-transparent tw-inline-block"
  >
    {{ text }}
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'

defineProps({
  text: {
    type: String as PropType<string>,
    required: true,
  },
})
</script>
