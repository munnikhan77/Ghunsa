<template>
  <div
    class="tw-flex tw-flex-col tw-gap-4 tw-p-4 tw-rounded-lg tw-border tw-bg-base-white hover:tw-bg-primary-50 tw-cursor-pointer"
    @click="$emit('toggleSelection', data)"
    :class="
      selected
        ? ' tw-border-primary tw-bg-primary-50'
        : ' tw-border-primary-100 hover:tw-border-primary-50'
    "
  >
    <!-- <UiImage :src="data?.icon" fit="contain" class="tw-h-9 tw-w-9 tw-object-cover" /> -->

    <img :src="data?.icon as string" class="tw-h-9 tw-w-9 tw-object-cover" />
    <div class="tw-flex tw-flex-col tw-gap-2">
      <div class="H4 tw-text-primary-700">{{ data.label }}</div>
      <div class="S1 tw-text-gray-500">{{ data.description }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// import UiImage from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

interface Data {
  icon?: string
  label?: string
  description?: string
}
defineProps<{
  data: Data
  selected: boolean
}>()

defineEmits(['toggleSelection'])
</script>

<style lang="scss" scoped></style>
