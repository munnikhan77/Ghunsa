<template>
  <q-tooltip
    :anchor="anchorPosition"
    :self="selfPosition"
    :offset="[10, 10]"
    class="tw-bg-transparent"
    :class="position === 'right' || position === 'left' ? 'tw-flex' : ''"
  >
    <div class="tw-flex tw-justify-center" :class="tooltipPointer" v-if="position === 'right'">
      <div class="triangle-left"></div>
    </div>
    <div
      class="tw-px-[24px] tw-flex"
      :class="tooltipPointer"
      v-if="position === 'bottom' || position === 'bottomRight' || position === 'bottomLeft'"
    >
      <div class="triangle-top"></div>
    </div>

    <div
      class="tw-bg-white tw-max-w-[350px] tw-p-4 tw-rounded-lg tw-flex tw-flex-col tw-relative"
      :class="tooltipPosition"
      style="box-shadow: 2px 2px 10px 0px #2374e11a"
      :style="name && description ? 'gap: 0.5rem;' : 'gap: 0;'"
    >
      <h5 v-if="name" class="H4 tw-text-[#194581]">
        {{ name }}
      </h5>
      <p v-if="description" class="P3 tw-text-[#73849B]">
        {{ description }}
      </p>
    </div>

    <div
      class="tw-px-[24px] tw-flex"
      :class="tooltipPointer"
      v-if="position === 'top' || position === 'topRight' || position === 'topLeft'"
    >
      <div class="triangle-bottom"></div>
    </div>
    <div class="tw-flex tw-justify-center" :class="tooltipPointer" v-if="position === 'left'">
      <div class="triangle-right"></div>
    </div>
  </q-tooltip>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String as PropType<string>,
  },
  description: {
    type: String as PropType<string>,
    required: true,
  },
  position: {
    type: String as PropType<string>,
    default: 'top',
  },
})

const tooltipPosition = computed(() => {
  return (
    {
      top: 'tw-text-center',
      topRight: 'tw-text-center',
      topLeft: 'tw-text-center',
      bottom: 'tw-text-center',
      bottomRight: 'tw-text-center',
      bottomLeft: 'tw-text-center',
      left: 'tw-text-left',
      right: 'tw-text-left',
    }[props.position] || 'tw-text-center'
  )
})

const tooltipPointer = computed(() => {
  return (
    {
      top: 'tw-justify-center',
      topRight: 'tw-justify-end',
      topLeft: 'tw-justify-start',
      bottom: 'tw-justify-center',
      bottomRight: 'tw-justify-end',
      bottomLeft: 'tw-justify-start',
      left: 'tw-justify-center',
      right: 'tw-justify-center',
    }[props.position] || 'tw-justify-start'
  )
})

type AnchorPosition =
  | 'top left'
  | 'top middle'
  | 'top right'
  | 'top start'
  | 'top end'
  | 'center left'
  | 'center middle'
  | 'center right'
  | 'center start'
  | 'center end'
  | 'bottom left'
  | 'bottom right'
  | 'bottom middle'
  | 'bottom start'
  | 'bottom end'

const anchorPosition = computed<AnchorPosition>(() => {
  const positionMap: Record<string, AnchorPosition> = {
    top: 'top middle',
    topRight: 'top end',
    topLeft: 'top start',
    bottom: 'bottom middle',
    bottomRight: 'bottom end',
    bottomLeft: 'bottom start',
    left: 'center left',
    right: 'center right',
  }

  return positionMap[props.position] || 'bottom middle'
})

type SelfPosition =
  | 'top left'
  | 'top middle'
  | 'top right'
  | 'top start'
  | 'top end'
  | 'center left'
  | 'center middle'
  | 'center right'
  | 'center start'
  | 'center end'
  | 'bottom left'
  | 'bottom right'
  | 'bottom middle'
  | 'bottom start'
  | 'bottom end'

const selfPosition = computed<SelfPosition>(() => {
  const positionMap: Record<string, SelfPosition> = {
    top: 'bottom middle',
    topRight: 'bottom end',
    topLeft: 'bottom start',
    bottom: 'top middle',
    bottomRight: 'top end',
    bottomLeft: 'top start',
    left: 'center right',
    right: 'center left',
  }

  return positionMap[props.position] || 'top middle'
})
</script>

<style>
.triangle-bottom {
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 15px solid white;
}
.triangle-top {
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 15px solid white;
  transform: rotate(180deg);
}
.triangle-right {
  width: 0;
  height: 0;
  margin: auto;
  border-top: 15px solid transparent;
  border-bottom: 15px solid transparent;
  border-left: 15px solid white;
}
.triangle-left {
  width: 0;
  height: 0;
  margin: auto;
  border-top: 15px solid transparent;
  border-bottom: 15px solid transparent;
  border-right: 15px solid white;
}
</style>
