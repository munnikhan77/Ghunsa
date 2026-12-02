<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-3 tw-gap-2 tw-px-4" label="Name" :value="name" />
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-3 tw-gap-2 tw-px-4" label="Username" :value="username" />
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-3 tw-gap-2 tw-px-4" label="Email" :value="email" />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-3 tw-gap-2 tw-px-4"
      label="Mobile Number"
      :value="mobile_no"
    />
  </div>

  <div class="tw-flex tw-justify-end tw-pt-4">
    <UiButton
      label="Edit"
      variant="primary"
      :radius="4"
      :padding-x="16"
      :padding-y="8"
      class="tw-max-h-10 B2"
      @click="edit"
    />
  </div>
</template>

<script setup lang="ts">
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

interface Props {
  name: string
  username: string
  email: string
  mobile_no: string
  id: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'edit'): void
}>()

const edit = () => {
  emit('edit')
}
</script>
