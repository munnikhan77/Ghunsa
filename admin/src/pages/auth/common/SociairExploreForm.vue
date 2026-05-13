<template>
  <div class="tw-flex tw-flex-col tw-mx-auto tw-gap-6 tw-mt-10 tw-w-[850px]">
    <div class="tw-flex tw-flex-col tw-gap-2">
      <div class="tw-flex tw-items-center tw-gap-[6px]">
        <UiTitle label=" What brings you to" />
        <img :src="sociair" alt="sociair" class="tw-w-[79.2px] tw-h-[20px]" />
        <span class="H3 tw-text-primary-700"> ? </span>
      </div>

      <UiDescription data="Your answer will help us to give you the best start." />
    </div>
    <div class="tw-grid tw-grid-cols-3 tw-gap-3">
      <!-- <SociairExploreCard
        v-for="(data, index) in sociairData"
        :key="index"
        :data="data"
        showIcon
        @toggleSelection="toggleSelection(data)"
        :selected="selectedCards.some((c) => c.id === data.id)"
      /> -->
    </div>
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiTitle label=" How did you hear about us?" />
      <UiDescription data="Your answer will help us to give you the best start." />
    </div>

    <div class="tw-grid tw-grid-cols-3 tw-gap-3">
      <!-- <SociairExploreCard
        v-for="(data, index) in howHeardAboutSociar"
        :key="index"
        :data="data"
        showIcon
        @toggleSelection="toggleSelection(data)"
        :selected="selectedCards.some((c) => c.id === data.id)"
      /> -->
    </div>

    <UiButton
      label="Next"
      :paddingX="16"
      :paddingY="2"
      :radius="4"
      class="B2 tw-max-h-10 tw-w-[67px] tw-flex tw-self-end"
      :disable="selectedCards.length === 0"
      @click="nextStep"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

import UiTitle from 'src/pages/auth/common/UiTitle.vue'
import UiDescription from 'src/pages/auth/common/UiDescription.vue'
// import SociairExploreCard from 'src/pages/auth/common/SociairExploreCard.vue'

import sociair from 'src/assets/svgs/sociair.svg'

// import { sociairData, howHeardAboutSociar } from 'src/constants/modules'

const emit = defineEmits(['next'])

const selectedCards = ref<any[]>([])

// const toggleSelection = (card: any) => {
//   const index = selectedCards.value.findIndex((c) => c.id === card.id)
//   if (index !== -1) {
//     selectedCards.value.splice(index, 1)
//   } else {
//     selectedCards.value.push(card)
//   }
// }

const nextStep = () => {
  if (selectedCards.value.length > 0) {
    emit('next')
  }
}
</script>

<style lang="scss" scoped></style>
