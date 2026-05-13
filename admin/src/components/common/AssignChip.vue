<template>
  <div
    :style="
      noColors
        ? `font-size:${fontSize}`
        : `background:${data?.color?.length ? data.color : stringToColour(data.name)}; color:${idealTextColor(data?.color?.length ? data.color : stringToColour(data.name))};
     font-size:${fontSize};`
    "
    class="tw-p-1 tw-flex tw-items-center tw-gap-[6px] tw-rounded-sm tw-self-start cursor-pointer"
  >
    <slot name="icon"></slot>
    <UiAvatar v-if="hasAvatar" :name="data.name" :size="20" class="tw-bg-white" />

    <UiClampText :content="data.name" width="100px" tooltip-on-overflow />

    <div v-if="removeBtn" @click.stop.prevent="emit('remove')">
      <DynamicHugeIcon
        :iconName="MultiplicationSignIcon"
        variant="stroke"
        :size="14"
        color="red"
        class="tw-cursor-pointer"
        :style="
          noColors
            ? ``
            : `color:${idealTextColor(data?.color?.length ? data.color : stringToColour(data.name))};`
        "
      >
        <q-tooltip>Remove</q-tooltip>
      </DynamicHugeIcon>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { MultiplicationSignIcon } from '@hugeicons-pro/core-stroke-standard'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import { useColors } from 'src/composable/useColors'
import UiClampText from './UiClampText.vue'

interface Data {
  [key: string]: any
}

interface Props {
  data: Data
  hasAvatar?: boolean
  removeBtn?: boolean
  fontSize?: string
  noColors?: boolean
}
withDefaults(defineProps<Props>(), {
  hasAvatar: false,
  removeBtn: false,
  fontSize: '10px',
  noColors: false,
})

const emit = defineEmits(['remove'])

const { stringToColour, idealTextColor } = useColors()
</script>
