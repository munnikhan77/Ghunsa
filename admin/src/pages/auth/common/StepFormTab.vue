<template>
  <div class="tw-w-full">
    <div class="tw-flex tw-justify-between tw-gap-[6px]">
      <div v-for="(step, index) in steps" :key="index" class="tw-flex tw-items-center tw-flex-1">
        <div
          class="tw-h-2 tw-rounded-lg tw-w-full"
          :class="[currentStep >= index ? 'tw-bg-primary' : 'tw-bg-primary-100']"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'

const emit = defineEmits(['update:current-step'])

const props = defineProps<{
  steps: { title: string; component: any; key: string }[]
  currentStep: number
}>()


watch(() => props.currentStep, (newVal) => {
  emit('update:current-step', newVal)
})
</script>
