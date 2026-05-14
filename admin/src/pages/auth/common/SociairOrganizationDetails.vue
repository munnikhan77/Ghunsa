<template>
  <div class="tw-flex tw-flex-col tw-gap-6 tw-mx-auto tw-mt-[130px] tw-w-[603px]">
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiTitle label=" Tell us about your Organization" />
      <UiDescription data="Your answer will help us to give you the best start." />
    </div>

    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiFormLabel label="Organization Name " />

      <InputField
        v-model="organizationName"
        :data="{ label: 'Enter the name of your organization' }"
      />
    </div>

    <div class="tw-flex tw-flex-col tw-gap-3">
      <div class="tw-text-primary-700 P1-Ms">How many employees are there in your company?</div>
      <div class="tw-grid tw-grid-cols-5 tw-gap-3 tw-w-[603px]">
        <!-- <SociairExploreCard
          v-for="(data, index) in organizationDetails"
          :key="index"
          :data="data"
          cardWidth="107.8px"
          :selected="selectedCard?.id === data.id" 
          @click="selectCard(data)"  
        /> -->
      </div>
    </div>
    <UiButton
      label="Next"
      :paddingX="16"
      :paddingY="2"
      :radius="4"
      class="B2 tw-max-h-10 tw-w-[67px] tw-flex tw-self-end"
      :disable="!selectedCard || !organizationName"
      @click="nextStep"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

import UiTitle from 'src/pages/auth/common/UiTitle.vue'
import UiDescription from 'src/pages/auth/common/UiDescription.vue'
// import SociairExploreCard from 'src/pages/auth/common/SociairExploreCard.vue'

// import { organizationDetails } from 'src/constants/modules'

const organizationName = ref<string>('')
const selectedCard = ref<any | null>(null)

const emit = defineEmits(['next'])

// const selectCard = (data: any) => {
//   selectedCard.value = selectedCard.value?.id === data.id ? null : data
// }

const nextStep = () => {
  console.log('Selected Card:', selectedCard.value)
  if (selectedCard.value && organizationName.value) {
    emit('next')
  }
}
</script>

<style scoped lang="scss"></style>
