<template>
  <div class="tw-min-h-screen tw-w-full tw-flex tw-bg-background">
    <div class="tw-flex tw-flex-col tw-items-center tw-my-[60px] tw-w-full tw-px-4 sm:tw-w-[80%] lg:tw-w-[65%]">
      <div class="tw-flex tw-flex-col tw-w-full tw-max-w-[490px]">
        <div class="tw-flex tw-flex-col tw-items-center">
          <NavLogo class="tw-mb-4" />

          <h5 class="H3">
            <span class="tw-text-neutral-700">Your one window For </span>
            <GradientTextWrapper text="Business Solutions" />
          </h5>
        </div>

        <q-form @submit.prevent="submitForm()" class="tw-mt-[40px]">
          <label class="P2-M tw-text-primary-700"> Full Name</label>

          <InputField
            :data="{
              label: 'Enter your name',
              rules: [isRequired],
            }"
            v-model="form.username"
            class="tw-mt-2 P3"
          />

          <label class="P2-M tw-text-primary-700"> Email Address </label>

          <InputField
            :data="{
              label: 'Enter your email',
              type: 'email',
              rules: [isRequired],
            }"
            v-model="form.email"
            class="tw-mt-2 P3"
          />

          <UiButton
            :disabled="isLoading"
            :loading="isLoading"
            type="submit"
            label="Sign Up"
            class="tw-w-full tw-h-[54px] tw-mt-7 B1 !tw-bg-[#2374E1] tw-rounded-lg"
          />

          <div class="tw-flex tw-items-center tw-text-center tw-justify-center tw-gap-3 tw-mt-6">
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-[#D5DAE1]">
              ------------
            </span>
            <a href="/login" class="tw-text-[#2374E1] P2-M"> Go to Login </a>
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-[#D5DAE1]">
              ------------
            </span>
          </div>
        </q-form>
      </div>

      <div class="tw-grid tw-grid-cols-2 sm:tw-grid-cols-3 lg:tw-grid-cols-5 tw-gap-[22.35px] tw-mt-[81.38px]">
        <!-- <ModuleCard v-for="module in modules" :key="module.id" v-bind="module" /> -->
      </div>

      <div class="P3 tw-text-gray-400 tw-mt-4 tw-mb-[26px]">
        Copyright © Sociair
        {{ moment().year() }}.
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import moment from 'moment'
import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import useValidation from 'src/composable/useValidation'
import UiButton from 'src/components/common/UiButton.vue'
import NavLogo from 'src/components/layouts/NavLogo.vue'
import GradientTextWrapper from 'src/pages/auth/common/GradientTextWrapper.vue'
import type { RegistrationRequest } from 'src/types/api.ts'

const { isRequired } = useValidation()
const openVerificationDialog = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const form = ref<RegistrationRequest>({
  username: '',
  email: '',
})

const submitForm = () => {
  openVerificationDialog.value = !openVerificationDialog.value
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
  padding-left: 3px;
}
</style>
