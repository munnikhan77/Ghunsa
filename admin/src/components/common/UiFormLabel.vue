<template>
  <label class="P2-M tw-text-primary-700">
    {{ label }} <span v-if="required" class="tw-text-error-500">*</span>
  </label>
</template>

<script setup lang="ts">
interface Props {
  label?: string
  required?: boolean
}

withDefaults(defineProps<Props>(), {
  label: 'Form Label',
  required: false,
})
</script>

<style lang="scss" scoped></style>
