<template>
  <div
    class="tw-flex tw-items-center tw-p-3 tw-rounded tw-border tw-bg-base-white hover:tw-bg-primary-50 tw-cursor-pointer"
    :class="{
      'tw-border-primary tw-bg-primary-50': selected,
      'tw-border-primary-100 hover:tw-border-primary-50': !selected,
      'tw-gap-3': showIcon && data.icon && data.id,
      'tw-justify-center': !data.icon || !showIcon,
    }"
    :style="{ width: cardWidth ? cardWidth : 'auto' }"
    @click="$emit('toggleSelection', data)"
  >
    <UiIconButton
      v-if="showIcon && data.icon"
      :dense="true"
      :button-size="40"
      :huge-icon="data.icon"
      :icon-size="20"
      icon-color="blue-8"
      background-color="#F0F8FE"
      variant="round"
      iconType="rounded"
    />
    <div class="P3-M tw-text-primary-700">
      {{ data.label }}
    </div>
  </div>
</template>

<script setup lang="ts">
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

import type { IconSvgObject } from 'src/types/icons'

interface Data {
  id?: number
  icon?: IconSvgObject | any
  label?: string
}

defineProps<{
  data: Data
  showIcon?: boolean
  cardWidth?: string
  selected: boolean
}>()

defineEmits(['toggleSelection'])
</script>

<style scoped lang="ts"></style>
