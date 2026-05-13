<template>
  <div :class="active ? 'active-menu-item' : ''">
    <div
      @click.stop="handleMenuItemClick"
      class="tw-flex tw-items-center tw-h-[45px] tw-px-4 tw-justify-center hover:tw-bg-primary-50 tw-cursor-pointer"
      :class="{
        'tw-bg-[#eaeafb] tw-h-[48px]': active && !isMini,
        'tw-h-[45px] !tw-px-0': isMini,
        '!tw-h-[32px]': isChild,
        'tw-pl-9': showTreeLine && !isMini,
      }"
      v-if="show"
    >
      <div class="tw-mr-1" v-if="draggable">
        <DynamicHugeIcon :iconName="DragDropVerticalIcon" variant="solid" />
      </div>

      <div
        v-if="iconPosition === 'left'"
        class="tw-flex tw-items-center tw-justify-center tw-max-w-[58px]"
      >
        <q-item-section
          v-if="hugeIcon"
          avatar
          :class="
            isMini
              ? 'tw-pr-0 tw-gap-[1px] tw-flex tw-items-center tw-justify-center'
              : isChild
              ? '!tw-min-w-0 tw-pr-3'
              : 'tw-pr-0'
          "
        >
          <div
            class="tw-rounded tw-relative"
            :class="{
              'tw-bg-primary-200': active && isMini,
              'tw-p-0.5': isMini,
            }"
          >
            <DynamicHugeIcon
              :iconName="hugeIcon"
              type="standard"
              :variant="active ? 'solid' : 'stroke'"
              :size="iconSize"
              :active="active"
            />

            <q-badge v-if="newNotification" floating color="red-7" rounded />
          </div>
          <p
            v-if="isMini && !isChild"
            class="tw-items-center S2 !tw-text-[10px] !tw-leading-[13px] tw-text-gray-800"
          >
            {{ title }}
          </p>
        </q-item-section>
        <q-item-section
          v-if="svgIcon"
          avatar
          :class="
            isMini
              ? 'tw-pr-0 tw-gap-[2px] tw-flex tw-items-center tw-justify-center'
              : isChild
              ? '!tw-min-w-0 tw-pr-3'
              : 'tw-pr-0'
          "
        >
          <div
            class="tw-p-2 tw-rounded"
            :class="{
              'tw-bg-primary-200': active && isMini,
            }"
          >
            <q-img width="24px" :src="svgIcon" />
          </div>

          <p
            v-if="isMini && isChild"
            class="tw-items-center S2 !tw-text-[10px] !tw-leading-[13px] tw-text-gray-800"
          >
            {{ title }}
          </p>
        </q-item-section>
      </div>

      <!-- LABEL -->
      <q-item-section>
        <q-item-label class="P3 !tw-text-[12px] tw-text-gray-800" :class="[labelClass]">
          {{ title }}
        </q-item-label>
      </q-item-section>

      <div v-if="iconPosition === 'right'" class="tw-max-w-[44px]">
        <q-item-section v-if="hugeIcon" avatar class="tw-pl-4">
          <DynamicHugeIcon
            :iconName="hugeIcon"
            type="standard"
            :variant="active ? 'solid' : 'stroke'"
            :size="iconSize"
            :active="active"
          />
        </q-item-section>
      </div>

      <q-tooltip v-if="tooltip">{{ tooltip }}</q-tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { DragDropVerticalIcon } from '@hugeicons-pro/core-stroke-standard'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'

import type { PropType } from 'vue'
import type { IconSvgObject } from 'src/types/icons'

const router = useRouter()

const props = defineProps({
  active: {
    type: Boolean,
    default: false,
  },
  svgIcon: {
    default: null,
  },
  iconSize: {
    default: 24,
  },
  allowSeparator: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String as PropType<string>,
    required: true,
  },
  caption: {
    type: String as PropType<string>,
    default: '',
  },
  routeName: {
    type: String as PropType<string>,
    default: 'Home',
  },
  routePath: {
    type: String as PropType<string>,
    default: '/',
  },
  hugeIcon: {
    type: [Function, Object] as PropType<IconSvgObject | undefined>,
    default: null,
  },
  tooltip: {
    type: String as PropType<string>,
    default: '',
  },
  query: {
    type: String as PropType<string | null>,
    default: null,
  },
  variant: {
    type: String as PropType<'stroke' | 'duotone' | 'solid' | 'twotone' | 'bulk'>,
    default: 'stroke',
  },
  type: {
    type: String as PropType<'standard' | 'rounded' | 'sharp'>,
    default: 'standard',
  },
  iconPosition: {
    type: String as PropType<'left' | 'right'>,
    default: 'left',
  },
  labelClass: {
    type: String as PropType<string>,
    default: '',
  },
  isMini: {
    type: Boolean,
    default: true,
  },
  isChild: {
    type: Boolean,
    default: false,
  },
  show: {
    type: Boolean,
    default: true,
  },
  navigation: {
    type: Boolean,
    default: true,
  },
  draggable: {
    type: Boolean,
    default: false,
  },
  newNotification: {
    type: Boolean,
    default: false,
  },
  showTreeLine: {
    type: Boolean,
    default: false,
  },
})

const handleMenuItemClick = () => {
  if (!props.navigation) return

  router.push({
    name: props.routeName,
    ...(props.query ? { query: { status: props.query } } : {}),
  })
}
</script>
