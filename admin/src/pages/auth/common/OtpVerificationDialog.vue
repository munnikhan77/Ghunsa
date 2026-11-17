<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-flex tw-flex-col tw-justify-between">
      <div class="tw-flex tw-flex-col tw-gap-3 tw-items-center">
        <img :src="data?.image as string" alt="image" />
        <div class="H3 tw-text-primary-700">
          {{ data?.label }}
        </div>
      </div>
      <div class="P3 tw-text-gray-500 tw-w-full tw-max-w-[392px] tw-flex tw-self-center tw-text-center tw-mt-3">
        {{ data?.description }}
      </div>
    </div>

    <div class="tw-flex tw-items-center tw-justify-center tw-gap-3 tw-p-4">
      <OtpInput v-model="otpValue"   />
    </div>

    <div class="tw-flex tw-flex-col tw-gap-3 tw-items-center tw-p-4">
      <UiButton
        :disable="isVerifyDisabled || isLoading"
        :loading="isLoading"
        label="Verify"
        class="tw-w-full tw-h-[54px] tw-mt-7 B1 !tw-bg-[#2374E1] tw-rounded-lg"
        @click="verifyCode"
      />

      <UiButton
        :disable="isDisabled"
        label="Resend Email"
        :class="isDisabled ? '!tw-text-primary-100' : '!tw-text-primary'"
        class="tw-w-[200px] tw-h-10 B2 !tw-bg-[#F0F8FE] tw-rounded"
        @click="resendEmail"
      />
      <div v-if="isDisabled" class="S1 tw-text-gray-500">after {{ countdown }} seconds</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'


import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

import OtpInput from 'src/pages/auth/common/OtpInput.vue'

const router = useRouter()

const isLoading = ref<boolean>(false)
const isDisabled = ref<boolean>(true)
const countdown = ref<number>(0)
const otpValue = ref<string>('')

const otpLength = 6

interface Data {
  image?: string
  label: string
  description: string
}

defineProps<{
  data: Data
}>()

const isVerifyDisabled = computed(() => otpValue.value?.length !== otpLength)

const verifyCode = () => {
  console.log('Verify Button is clicked')
  isDisabled.value = false
  otpValue.value = ''
  router.push({ name: 'SetupForm' })
  

}

const resendEmail = () => {
  otpValue.value = ''
  isDisabled.value = true
  startTimer()
}

const startTimer = () => {
  countdown.value = 0
  isDisabled.value = true
  const timer = setInterval(() => {
    if (countdown.value < 30) {
      countdown.value++
    } else {
      isDisabled.value = false
      clearInterval(timer)
    }
  }, 1000)
}

onMounted(() => {
  startTimer()
})
</script>

<style scoped lang="scss"></style>
