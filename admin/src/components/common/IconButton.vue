<template>
  <div>
    <q-btn
      unelevated
      :dense="dense"
      :ripple="false"
      :text-color="iconColor"
      :color="color"
      :style="dynamicClass"
      :disable="disable"
      @click="$emit('click')"
      :class="customClass"
      :loading="loading"
    >
      <template v-if="isImage">
        <img
          :src="hugeImage"
          :alt="altText"
          :style="{ width: `${iconSize}px`, height: `${iconSize}px` }"
        />
      </template>

      <template v-else>
        <DynamicHugeIcon
          :iconName="hugeIcon"
          :variant="iconVariant"
          :type="iconType"
          :color="iconColor"
          :size="iconSize"
        />
      </template>

      <q-tooltip v-if="tooltip">{{ tooltip }}</q-tooltip>
      <slot></slot>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'

import DynamicHugeIcon from './DynamicHugeIcon.vue'
import type { IconSvgObject } from 'src/types/icons'

const props = defineProps({
  variant: {
    type: String as PropType<'square' | 'round'>,
    default: 'square',
  },
  color: {
    type: String,
  },
  dense: {
    type: Boolean,
    default: false,
  },
  tooltip: {
    type: String,
    default: null,
  },
  buttonSize: {
    type: Number,
    default: 30,
  },
  customClass: {
    type: String,
    default: '',
  },
  backgroundColor: {
    type: String,
    default: 'transparent',
  },
  hugeIcon: {
    type: [Function, Object] as PropType<IconSvgObject>,
    default: null,
  },
  iconVariant: {
    type: String as PropType<'stroke' | 'duotone' | 'solid' | 'twotone' | 'bulk'>,
    default: 'stroke',
  },
  iconType: {
    type: String as PropType<'standard' | 'rounded' | 'sharp'>,
    default: 'standard',
  },
  iconSize: {
    type: Number,
    default: 20,
  },
  iconColor: {
    type: String,
    default: 'black',
  },
  hugeImage: {
    type: String,
    default: null,
  },
  altText: {
    type: String,
    default: 'Image',
  },
  borderColor: {
    type: String,
    default: 'none',
  },
  disable: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits<{
  (e: 'click'): void
}>()

const dynamicClass = computed(() => ({
  height: `${props.buttonSize}px`,
  width: `${props.buttonSize}px`,
  borderRadius: props.variant === 'round' ? '100%' : '4px',
  border: props.borderColor ? `1px solid ${props.borderColor}` : 'none',
  backgroundColor: props.backgroundColor,
}))

const isImage = computed(() => !!props.hugeImage)
</script>

<style lang="scss" scoped></style>
