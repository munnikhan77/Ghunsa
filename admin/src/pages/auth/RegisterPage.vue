<template>
  <div
    class="tw-w-full tw-h-[100vh] tw-flex tw-flex-col tw-items-center tw-justify-between tw-py-10"
  >
    <div class="tw-flex tw-flex-col tw-w-full tw-max-w-[490px] tw-gap-10">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-6">
        <NavLogo class="tw-w-[180px] tw-h-[45.45px]" />

        <h5 class="H3">
          <span class="tw-text-neutral-700">Your one window for </span>
          <GradientTextWrapper text="Business Solutions" />
        </h5>
      </div>

      <div class="tw-flex tw-flex-col tw-gap-6">
        <div class="tw-flex tw-flex-col tw-gap-3">
          <div class="H4 tw-text-primary-700">Complete Invitation</div>

          <div class="P2-M tw-text-gray-500">
            <span class="tw-text-primary"> Hello {{ firstName }}, </span>
            please take a moment to set up your username and password in order to complete your
            invitation.
          </div>
        </div>

        <q-form @submit.prevent="submitForm()" class="tw-flex tw-flex-col tw-gap-6">
          <div class="tw-flex tw-flex-col tw-gap-2">
            <label class="P2-M tw-text-primary-700"> Username </label>

            <InputField
              :data="{
                label: 'Enter your username',
                rules: [isRequired],
              }"
              v-model="form.username"
              hideBottomSpace
            />
          </div>

          <div class="tw-flex tw-flex-col tw-gap-2">
            <label class="P2-M tw-text-primary-700"> Password </label>

            <InputField
              :data="{
                label: 'Enter your password',
                type: 'password',
                rules: [isRequired],
              }"
              v-model="form.password"
              hideBottomSpace
            />
          </div>

          <div class="tw-flex tw-flex-col tw-gap-2">
            <label class="P2-M tw-text-primary-700"> Confirm Password </label>
            <InputField
              :data="{
                label: 'Enter your password',
                type: 'password',
                rules: [isRequired],
              }"
              v-model="form.confirm_password"
              hideBottomSpace
            />
            <p
              v-if="formSubmitted && isFormValid && !passwordValidation.match"
              class="S1 tw-text-error"
            >
              Passwords do not match.
            </p>
          </div>

          <div class="S1 tw-flex tw-flex-col tw-gap-2 tw-text-gray-500">
            <div class="tw-flex tw-items-center tw-gap-2">
              <DynamicHugeIcon
                v-if="passwordValidation.length"
                :size="20"
                :icon-name="Tick02Icon"
                class="tw-text-success-500"
              />
              <DynamicHugeIcon
                v-else
                :size="20"
                :icon-name="MultiplicationSignIcon"
                class="tw-text-error-500"
              />
              <p>At least 8 characters long.</p>
            </div>
            <div class="tw-flex tw-items-center tw-gap-2">
              <DynamicHugeIcon
                v-if="passwordValidation.caseMix"
                :size="20"
                :icon-name="Tick02Icon"
                class="tw-text-success-500"
              />
              <DynamicHugeIcon
                v-else
                :size="20"
                :icon-name="MultiplicationSignIcon"
                class="tw-text-error-500"
              />
              <p>Includes a mix of uppercase and lowercase letters.</p>
            </div>
            <div class="tw-flex tw-items-center tw-gap-2">
              <DynamicHugeIcon
                v-if="passwordValidation.number"
                :size="20"
                :icon-name="Tick02Icon"
                class="tw-text-success-500"
              />
              <DynamicHugeIcon
                v-else
                :size="20"
                :icon-name="MultiplicationSignIcon"
                class="tw-text-error-500"
              />
              <p>Includes numbers.</p>
            </div>
            <div class="tw-flex tw-items-center tw-gap-2">
              <DynamicHugeIcon
                v-if="passwordValidation.specialChar"
                :size="20"
                :icon-name="Tick02Icon"
                class="tw-text-success-500"
              />
              <DynamicHugeIcon
                v-else
                :size="20"
                :icon-name="MultiplicationSignIcon"
                class="tw-text-error-500"
              />
              <p>Includes special characters.</p>
            </div>
          </div>

          <UiButton
            :disabled="!isFormValid || isLoading"
            :loading="isLoading"
            type="submit"
            label="Confirm"
            class="B1 tw-w-full tw-max-h-[54px] tw-rounded-lg"
          />

          <div class="tw-flex tw-items-center tw-text-center tw-justify-center tw-gap-3">
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-gray-200">
              -----------------
            </span>
            <div @click="goToLogin" class="tw-text-primary P2-M tw-cursor-pointer">Go to login</div>
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-gray-200">
              -----------------
            </span>
          </div>
        </q-form>
      </div>
    </div>

    <div class="P3 tw-text-gray-400 tw-mt-10">
      Copyright © Sociair
      {{ moment().year() }}.
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useQuasar } from 'quasar'

import useValidation from 'src/composable/useValidation'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'

import { MultiplicationSignIcon, Tick02Icon } from '@hugeicons-pro/core-stroke-standard'
import NavLogo from 'src/components/layouts/NavLogo.vue'
import GradientTextWrapper from 'src/pages/auth/common/GradientTextWrapper.vue'

import { useAuthStore } from 'src/stores/auth/authStore'

import moment from 'moment'

import type { AcceptInviteRequest } from 'src/types/api.ts'

interface PasswordValidation {
  length: boolean
  caseMix: boolean
  number: boolean
  specialChar: boolean
  match: boolean
  different: boolean
}

const router = useRouter()
const route = useRoute()
const $q = useQuasar()

const { isRequired } = useValidation()
const { acceptInvitation } = useAuthStore()
const formSubmitted = ref(false)

const isLoading = ref<boolean>(false)
const form = reactive<AcceptInviteRequest>({
  name: '',
  username: '',
  password: '',
  confirm_password: '',
  key: '',
})

const passwordValidation = ref<PasswordValidation>({
  length: false,
  caseMix: false,
  number: false,
  specialChar: false,
  match: false,
  different: true,
})

watch(
  [() => form.password, () => form.confirm_password],
  ([newPassword, newPasswordConfirmation]) => {
    const password = newPassword || ''
    const confirmPassword = newPasswordConfirmation || ''

    passwordValidation.value.length = password.length >= 8
    passwordValidation.value.caseMix = /[a-z]/.test(password) && /[A-Z]/.test(password)
    passwordValidation.value.number = /[0-9]/.test(password)
    passwordValidation.value.specialChar = /[#?!@$%^&*-]/.test(password)

    passwordValidation.value.match = password === confirmPassword
  },
)

watch(
  () => form.confirm_password,
  () => {
    formSubmitted.value = false
  },
)

watch(
  () => form.username,
  (username) => {
    if (username?.length > username?.replace(/\s+/g, '')?.length) {
      form.username = username?.replace(/\s+/g, '')
    }
  },
)

const isFormValid = computed(() => {
  return (
    passwordValidation.value.length &&
    passwordValidation.value.caseMix &&
    passwordValidation.value.number &&
    passwordValidation.value.specialChar
  )
})

const submitForm = async (): Promise<void> => {
  if (isLoading.value) return

  formSubmitted.value = true

  if (!isFormValid.value || !passwordValidation.value.match) {
    isLoading.value = false
    return
  }

  isLoading.value = true

  await acceptInvitation(form, route.query?.customerId as string)
    .then((res) => {
      $q.notify({
        type: 'positive',
        message: res.data.message,
      })
      router.push('/login')
    })
    .finally(() => {
      isLoading.value = false
    })
}

const goToLogin = (): void => {
  if (isLoading.value) return
  router.push('/login')
}

const firstName = computed(() => {
  return form.name.split(' ')[0]
})

onMounted(() => {
  form.key = (route.query?.key as string) || ''
  form.username = (route.query?.username as string) || ''
  form.name = (route.query?.name as string) || ''
})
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
