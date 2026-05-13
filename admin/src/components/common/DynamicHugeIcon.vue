<template>
  <HugeiconsIcon
    v-if="isComponent"
    :variant="variant"
    :size="size"
    :icon="iconName"
    :type="type"
    :color="active ? activeColor : color"
  />

  <img
    v-else
    :src="iconName as string"
    :width="size"
    :height="size"
    :style="{
      filter: active
        ? `invert(38%) sepia(71%) saturate(1981%) hue-rotate(197deg) brightness(95%) contrast(87%)`
        : 'none',
    }"
    alt="icon"
  />
</template>

<script setup lang="ts">
import { HugeiconsIcon } from '@hugeicons/vue'
import type { IconSvgObject } from 'src/types/icons'

import { computed } from 'vue'
import type { PropType } from 'vue'

const props = defineProps({
  iconName: {
    type: [String, Object, Function] as PropType<string | IconSvgObject>,
    required: true,
  },
  variant: {
    type: String as PropType<'stroke' | 'duotone' | 'solid' | 'twotone' | 'bulk'>,
    default: 'stroke',
  },
  type: {
    type: String as PropType<'standard' | 'rounded' | 'sharp'>,
    default: 'standard',
  },
  color: {
    type: String,
    default: '#555353',
  },
  activeColor: {
    type: String,
    default: '#555353',
  },
  active: {
    type: Boolean,
    default: false,
  },
  size: {
    type: Number as PropType<number>,
    default: 20,
  },
})

const isComponent = computed(() => typeof props.iconName !== 'string')
</script>
