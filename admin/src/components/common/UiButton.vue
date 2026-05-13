<template>
  <q-btn
    flat
    no-caps
    :round="round"
    :loading="loading"
    :disable="disabled"
    :type="type"
    :dense="dense"
    :ripple="false"
    @click="handleButton"
    class="tw-capitalize"
    :class="buttonClass"
    :style="buttonStyle"
  >
    <DynamicHugeIcon
      v-if="icon && iconPlacement === 'left'"
      :iconName="icon"
      :variant="iconVariant"
      :type="iconType"
      :color="iconColor"
      class="tw-mr-2"
      :size="iconSize"
    />
    <span :class="labelClass">{{ label }}</span>

    <DynamicHugeIcon
      v-if="icon && iconPlacement === 'right'"
      :iconName="icon"
      :variant="iconVariant"
      :size="iconSize"
      :type="iconType"
      :color="iconColor"
      class="tw-ml-2"
    />

    <DynamicHugeIcon
      v-if="icon && iconPlacement === 'center'"
      :iconName="icon"
      :variant="iconVariant"
      :size="iconSize"
      :type="iconType"
      :color="iconColor"
    />
    <slot></slot>
  </q-btn>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { PropType } from 'vue'

import DynamicHugeIcon from './DynamicHugeIcon.vue'
import type { IconSvgObject } from 'src/types/icons'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'error'
  | 'neutral'
  | 'normal'
  | 'transparent'
  | 'success'

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'tw-bg-primary-600 hover:tw-bg-primary-700 disabled:tw-bg-primary-200 active:tw-bg-primary-900 tw-text-white',
  secondary:
    'tw-bg-primary-50 hover:tw-bg-primary-50 tw-text-primary-500 tw-border-[1px] tw-border-solid tw-border-primary-100',
  error: 'tw-bg-[#FDF4F4] !tw-text-[#D92D20] tw-border tw-border-solid tw-border-[#F9E0DE]',
  success: 'tw-bg-[#F2FAF4] !tw-text-[#00A12D] tw-border tw-border-solid tw-border-[#D9F1E0]',
  neutral: 'tw-bg-gray-100 !tw-text-gray-600',
  normal: 'tw-bg-[#FCFCFD]',
  transparent: 'tw-bg-transparent tw-text-primary',
}

// Define component props with proper types
const props = defineProps({
  label: {
    type: String,
    default: 'Button Label',
  },
  variant: {
    type: String as PropType<ButtonVariant>,
    default: 'primary',
  },
  round: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: [Object, Function] as PropType<IconSvgObject> | null,
    default: null,
  },
  iconPlacement: {
    type: String as PropType<'left' | 'right' | 'center'>,
    default: 'left',
  },
  type: {
    type: String,
    default: 'button',
  },
  dense: {
    type: Boolean,
    default: false,
  },
  iconColor: {
    type: String,
    default: '#ffffff',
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
    type: Number as PropType<number>,
    default: 20,
  },
  paddingX: {
    type: Number as PropType<number>,
    default: 24,
  },
  paddingY: {
    type: Number as PropType<number>,
    default: 12,
  },
  height: {
    type: Number as PropType<number>,
    default: 0,
  },
  radius: {
    type: Number as PropType<number>,
    default: 8,
  },
  labelClass: {
    type: String,
    default: '',
  },
})

const emits = defineEmits<{
  (e: 'click'): void
}>()

const buttonClass = computed(() => {
  const baseStyles = BUTTON_VARIANTS[props.variant] || BUTTON_VARIANTS.primary

  return `${baseStyles}
    tw-h-[${props.height}px]`
})

const buttonStyle = computed(() => {
  if (props.height) {
    return {
      paddingLeft: `${props.paddingX}px !important`,
      paddingRight: `${props.paddingX}px !important`,
    }
  }

  return {
    paddingLeft: `${props.paddingX}px !important`,
    paddingRight: `${props.paddingX}px !important`,
    paddingTop: `${props.paddingY}px !important`,
    paddingBottom: `${props.paddingY}px !important`,
    borderRadius: `${props.radius}px !important`,
  }
})

const handleButton = () => {
  emits('click')
}
</script>

<style lang="scss" scoped>
:deep(.q-spinner) {
  height: 20px;
  width: 20px;
}
</style>
