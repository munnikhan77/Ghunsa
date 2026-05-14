<template>
  <div class="tw-flex tw-items-center tw-gap-8 tw-px-[72px] tw-pt-[48px]">
    <UiIconButton
      :dense="true"
      :button-size="40"
      :huge-icon="ArrowLeft02Icon"
      :icon-size="20"
      icon-color="blue-8"
      border-color="#DEEAFB"
      background-color="#F0F8FE"
      @click="handlePrev"
      iconType="rounded"
      iconVariant="solid"
    />
    <div class="tw-flex tw-w-full tw-items-center tw-justify-center">
      <StepFormTab ref="stepFormRef" :steps="formSteps" :current-step="currentStep" />
    </div>
  </div>

  <div class="tw-w-full">
    <component
      :is="formSteps[currentStep]?.component"
      @next="handleNext"
      @prev="handlePrev"
      v-model="formData[formSteps[currentStep]?.key as string]"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { ArrowLeft02Icon } from '@hugeicons-pro/core-stroke-standard'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

import StepFormTab from 'src/pages/auth/common/StepFormTab.vue'
import SociairExploreForm from 'src/pages/auth/common/SociairExploreForm.vue'
import OrganizationDetail from 'src/pages/auth/common/SociairOrganizationDetails.vue'
import AccountTypeSelector from 'src/pages/auth/common/AccountTypeSelector.vue'
import UnifiedBusinessPortal from 'src/pages/auth/common/UnifiedBusinessPortal.vue'

const router = useRouter()

const stepFormRef = ref<InstanceType<typeof StepFormTab> | null>(null)
const currentStep = ref(0)
const formData = ref<Record<string, any>>({})

const formSteps = [
  { title: 'SociairExploreForm', component: SociairExploreForm, key: 'personalInfo' },
  { title: 'OrganizationDetails', component: OrganizationDetail, key: 'organizationDetail' },
  { title: 'AccountTypeSelector', component: AccountTypeSelector, key: 'accountType' },
  {
    title: 'UnifiedBusinessPortal',
    component: UnifiedBusinessPortal,
    key: 'unifiedBusinessPortal',
  },
]

formSteps.forEach((step) => {
  formData.value[step.key] = {}
})

// const goBack = () => {
//   console.log('button is clicked')
//   if (stepFormRef.value) {
//     stepFormRef.value.handlePrev()
//   }
// }

// const handleStepUpdate = (newStep: number) => {
//   currentStep.value = newStep
// }

const handleNext = () => {
  if (currentStep.value < formSteps.length - 1) {
    currentStep.value++
  }
}

const handlePrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  } else {
    router.push('/registration')
  }
}
</script>

<style scoped lang="scss"></style>
