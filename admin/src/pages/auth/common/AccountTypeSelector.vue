<template>
  <div class="tw-flex tw-flex-col tw-gap-6 tw-mt-[143px] tw-mx-auto tw-w-full tw-max-w-[1008px]">
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiTitle label=" Choose your Account Type" />
      <UiDescription data="Your answer will help us to give you the best start." />
    </div>

    <div class="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-3">
    </div>

    <div class="tw-flex tw-justify-between">
      <UiButton
        label="Skip for now"
        :paddingX="16"
        :paddingY="2"
        :radius="4"
        icon-placement="right"
        :icon="ArrowRight02Icon"
        :icon-size="20"
        class="B2 tw-max-h-10 tw-w-[170px]"
        variant="secondary"
        iconColor="#2374E1"
        iconVariant="solid"
        iconType="rounded"
        @click="nextStep"
      />

      <UiButton
        label="Next"
        :paddingX="16"
        :paddingY="2"
        :radius="4"
        class="B2 tw-max-h-10 tw-w-[67px]"
        :disable="selectedCards.length === 0"
        @click="nextStep"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight02Icon } from '@hugeicons-pro/core-stroke-standard'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiTitle from 'src/pages/auth/common/UiTitle.vue'
import UiDescription from 'src/pages/auth/common/UiDescription.vue'

const emit = defineEmits(['next'])
const selectedCards = ref<any[]>([])

const nextStep = () => {
  if (selectedCards.value.length > 0) {
    emit('next')
  } else {
    emit('next')
  }
}
</script>

<style scoped lang="scss"></style>
