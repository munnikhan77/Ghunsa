<template>
  <div class="tw-flex tw-items-center tw-justify-center tw-gap-2">
    <img style="height: 42px; padding: 0 10px;"
      :src="Logo" />
  </div>
</template>

<script setup lang="ts">
import Logo from "assets/images/ghunsa-foundation-logo.jpg"

defineProps({
  minMode: {
    default: false,
  },
})
</script>
