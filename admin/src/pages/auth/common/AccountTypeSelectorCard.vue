<template>
  <div
    class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-4 tw-rounded tw-border tw-bg-base-white"
    :class="[
      selected ? 'tw-border-primary tw-bg-primary-50' : 'tw-border-primary-100',
      allowEdit ? ' hover:tw-bg-primary-50 tw-cursor-pointer' : 'tw-opacity-80 tw-cursor-default',
      padding || 'tw-p-4',
    ]"
    @click="handleClick"
  >
    <DynamicHugeIcon :iconName="data.icon" style="rounded" color="#2374E1" :size="40" />
    <div class="tw-flex tw-flex-col tw-gap-2 tw-items-center">
      <div class="P3-M tw-text-primary-700">
        {{ data.label }}
      </div>
      <div class="S1 tw-text-gray-500 tw-text-center">
        {{ data.description }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'

import type { IconSvgObject } from 'src/types/icons'

interface Data {
  icon?: IconSvgObject | any
  label?: string
  description?: string
}

const props = defineProps<{
  data: Data
  selected: boolean
  padding?: string
  allowEdit?: boolean
}>()

const emit = defineEmits(['toggleSelection'])

const handleClick = () => {
  if (props.allowEdit) {
    emit('toggleSelection', props.data)
  }
}
</script>
