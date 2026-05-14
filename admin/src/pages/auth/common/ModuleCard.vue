<template>
  <div
    class="tw-bg-white tw-w-[146px] tw-h-[94px] tw-flex tw-items-center tw-justify-center tw-rounded-lg tw-cursor-pointer box__shadow"
    style="box-shadow: 2px 2px 5px 0px #2374e10d"
  >
    <UiImage :src="icon" fit="contain" class="tw-h-[58.23px]" />

    <UiTooltip :name="name" :description="description" position="top" />
  </div>
</template>

<script setup lang='ts'>
import type { PropType } from 'vue'

import UiImage from 'src/components/common/UiImage.vue'
import UiTooltip from 'src/components/common/UiTooltip.vue'

defineProps({
  name: {
    type: String as PropType<string>,
    required: true,
  },
  description: {
    type: String as PropType<string>,
    required: true,
  },
  icon: {
    type: String as PropType<string>,
    required: true,
  },
})
</script>

<style>
.triangle {
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 15px solid white;
}
</style>
