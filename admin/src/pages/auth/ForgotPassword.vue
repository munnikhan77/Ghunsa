<template>
  <div class="tw-h-[100vh] tw-flex tw-flex-col tw-justify-between tw-items-center tw-py-[60px]">
    <div class="tw-flex tw-flex-col tw-w-[490px] tw-gap-10 tw-flex-grow tw-items-center">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-6">
        <NavLogo class="tw-w-[180px] tw-h-[45.45px]" />

        <div class="H3">
          <span class="tw-text-neutral-700">Your one window for </span>
          <GradientTextWrapper text="Business Solutions" />
        </div>
      </div>

      <q-form
        v-if="!resetRequested"
        @submit.prevent="submitForm"
        class="tw-flex tw-flex-col tw-gap-6"
      >
        <div class="tw-flex tw-flex-col tw-gap-3">
          <div class="H4 tw-text-primary-700">Forgot Password?</div>
          <p class="P3 tw-text-gray-500">
            No worries, Just provide your username or email, and we'll send you reset instructions
            right away!
          </p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-2">
          <label class="P2-M tw-text-primary-700"> Email </label>

          <InputField
            :data="{
              label: 'Enter your email',
              type: 'email',
              rules: [isRequired],
            }"
            v-model="form.email"
            hideBottomSpace
          />
        </div>

        <UiButton
          :disable="isLoading || isButtonDisabled"
          :loading="isLoading"
          type="submit"
          label="Proceed"
          class="tw-w-full tw-h-[54px] B1 !tw-bg-[#2374E1] tw-rounded-lg"
        />

        <div class="tw-flex tw-items-center tw-text-center tw-justify-center tw-gap-3">
          <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-gray-200">
            -----------------
          </span>
          <a href="/login" class="tw-text-primary P2-M"> Go to login </a>
          <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-gray-200">
            -----------------
          </span>
        </div>
      </q-form>

      <div v-else class="tw-flex tw-flex-col tw-items-center tw-gap-6">
        <q-icon :name="'img:' + EmailSentIcon" size="120px" />

        <div class="tw-flex tw-flex-col tw-gap-3 tw-items-center">
          <label class="H3 tw-text-primary-700"> Email has been sent! </label>

          <p class="P3 tw-text-gray-500 tw-text-center">
            Please check your email for instructions on how to reset your password.
          </p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-3 tw-items-center">
          <UiButton
            label="Resend Email"
            :loading="isLoading"
            class="B2 tw-max-h-10 !tw-bg-[#F0F8FE]"
            @click="submitForm"
            :disable="isLoading || startTimer"
            :class="isLoading || startTimer ? '!tw-text-primary-100' : '!tw-text-primary'"
          />

          <p v-if="countdown > 0" class="tw-text-gray-500 S1 tw-text-center">
            after {{ countdown }} seconds
          </p>
        </div>

        <a href="/login" class="tw-text-primary P1-M"> Go to login </a>
      </div>
    </div>

    <div class="P3 tw-text-gray-400 tw-mt-10">
      Copyright © Sociair
      {{ moment().year() }}.
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

import useValidation from 'src/composable/useValidation'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

import NavLogo from 'src/components/layouts/NavLogo.vue'
import GradientTextWrapper from 'src/pages/auth/common/GradientTextWrapper.vue'

import EmailSentIcon from 'src/assets/svgs/email-sent.svg'

import { useAuthStore } from 'src/stores/auth/authStore'

import moment from 'moment'

const { isRequired } = useValidation()
const { forgotPasswordRequest } = useAuthStore()

interface FormState {
  email: string
}

const form = ref<FormState>({
  email: '',
})

const isLoading = ref<boolean>(false)
const resetRequested = ref<boolean>(false)
const startTimer = ref<boolean>(false)
const countdown = ref<number>(0)

const isButtonDisabled = computed(() => form.value.email.trim() === '')

const submitForm = (): void => {
  isLoading.value = true
  forgotPasswordRequest(form.value)
    .then(() => {
      resetRequested.value = true
      handleTimer()
    })
    .finally(() => {
      isLoading.value = false
    })
}

const handleTimer = (): void => {
  startTimer.value = true
  countdown.value = 60

  const timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value -= 1
    } else {
      clearInterval(timer)
      startTimer.value = false
    }
  }, 1000)
}
</script>

<style lang="scss" scoped>
:deep(.q-field__control) {
  background-color: #ffffff;
}

:deep(.q-field__control:before) {
  border: 1px solid #e9f1fc;
}

:deep(.q-field__label) {
  color: #b9c1cd;
  padding-left: 4px;
}

:deep(.q-field--labeled .q-field__native) {
  padding-top: 0px !important;
  padding-bottom: 0px !important;
  margin-left: 4px;
}

:deep(input:-webkit-autofill),
:deep(input:-webkit-autofill:hover),
:deep(input:-webkit-autofill:focus) {
  -webkit-box-shadow: 0 0 0 30px white inset !important;
}

:deep(.q-field--labeled) {
  .q-field__label {
    top: 50%;
    transform: translateY(-50%);
    color: #b9c1cd;
    padding-left: 4px;
  }

  input:-webkit-autofill + .q-field__label {
    display: none;
  }

  &.q-field--float .q-field__label {
    display: none;
  }
}
</style>
