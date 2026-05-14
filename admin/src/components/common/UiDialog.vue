<template>
  <q-dialog
    v-model="showPopup"
    :persistent="persistent"
    :maximized="maximized"
    :position="position"
    :transition-hide="transitionHide"
    :transition-show="transitionShow"
    @hide="onHidePopup"
  >
    <q-card flat class="tw-p-5 tw-bg-background" :class="backgroundClass" :style="cardStyles">
      <q-card-section class="tw-flex tw-items-center tw-justify-between">
        <div class="tw-flex tw-gap-4">
          <UiIconButton
            v-if="goBack"
            :dense="true"
            :button-size="40"
            :huge-icon="ArrowLeft01Icon"
            :icon-size="20"
            icon-color="#2374E1"
            border-color="#DEEAFB"
            background-color="#F0F8FE"
            @click="$emit('back')"
          />
          <div class="H3 tw-text-primary-700 tw-mt-1">
            {{ title }}
          </div>
        </div>

        <UiIconButton
          v-close-popup
          :color="iconColor"
          :icon-color="iconButtonColor"
          :dense="true"
          :huge-icon="MultiplicationSignIcon"
          :icon-size="24"
          @click="closePopup"
        />
      </q-card-section>

      <q-card-section class="tw-mt-4">
        <slot name="body"></slot>
      </q-card-section>
      <slot name="after"> </slot>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { computed, ref, watch } from 'vue'

import { ArrowLeft01Icon, MultiplicationSignIcon } from '@hugeicons-pro/core-stroke-standard'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '',
  },
  persistent: {
    type: Boolean,
    default: false,
  },
  maximized: {
    type: Boolean,
    default: false,
  },
  position: {
    type: String as PropType<'left' | 'right' | 'bottom' | 'top' | 'standard' | undefined>,
    default: 'right',
  },
  iconColor: {
    type: String,
    default: '#2374E1',
  },
  iconButtonColor: {
    type: String,
    default: '#154687',
  },
  backgroundColor: {
    type: String,
    default: '#FF0000',
  },
  width: {
    type: String,
    default: '840px',
  },
  maxWidth: {
    type: String,
    default: '70vw',
  },
  goBack: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String as PropType<'standard' | 'rounded' | 'sharp'>,
    default: 'standard',
  },
})

const emit = defineEmits(['update:show', 'hide', 'back', 'close'])

// const slots = defineSlots<{
//   body?: () => any
//   after?: () => any
// }>()

const showPopup = ref(props.show)

watch(
  () => props.show,
  (newVal) => {
    showPopup.value = newVal
  },
)

watch(showPopup, (newVal) => {
  emit('update:show', newVal)
})

const onHidePopup = () => {
  emit('hide')
}

const closePopup = () => {
  emit('close')
}

const backgroundClass = computed(() => {
  return props.backgroundColor
})

const cardStyles = computed(() => {
  return {
    width: props.width,
    maxWidth: props.maxWidth,
  }
})

const transitionHide = computed(() => {
  if (props.position === 'left') {
    return 'slide-left'
  } else if (props.position === 'right') {
    return 'slide-right'
  } else if (props.position === 'top') {
    return 'slide-up'
  } else if (props.position === 'bottom') {
    return 'slide-down'
  } else {
    return 'scale'
  }
})
const transitionShow = computed(() => {
  if (props.position === 'left') {
    return 'slide-right'
  } else if (props.position === 'right') {
    return 'slide-left'
  } else if (props.position === 'top') {
    return 'slide-down'
  } else if (props.position === 'bottom') {
    return 'slide-up'
  } else {
    return 'scale'
  }
})
</script>

<style lang="scss" scoped>
:deep(.q-card__section) {
  padding: 0px !important;
}

:deep(.q-btn) {
  min-height: 28px !important;
  min-width: 28px !important;
}
</style>
