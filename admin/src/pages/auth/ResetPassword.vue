<template>
  <div
    class="tw-min-h-[100vh] tw-w-full tw-flex tw-flex-col tw-items-center tw-justify-between tw-py-10"
  >
    <div class="tw-flex tw-flex-col tw-w-[490px] tw-gap-10 tw-flex-grow">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-6">
        <NavLogo class="tw-w-[180px] tw-h-[45.45px]" />

        <h5 class="H3">
          <span class="tw-text-neutral-700">Your one window for </span>
          <GradientTextWrapper text="Business Solutions" />
        </h5>
      </div>

      <q-form @submit.prevent="submitForm" class="tw-flex tw-flex-col tw-gap-6">
        <div class="tw-flex tw-flex-col tw-gap-3">
          <h4 class="H4 tw-text-primary-700">Reset Password</h4>
          <p class="P3 tw-text-gray-500">
            Enter your new password and confirm it to reset your password.
          </p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-2">
          <label class="P2-M tw-text-primary-700"> New Password </label>

          <InputField
            :data="{
              label: 'Enter your new password',
              type: 'password',
              rules: [isRequired],
            }"
            v-model="form.password"
            hideBottomSpace
          />
          <p v-if="isOldPasswordError" class="S1 tw-text-error-500">
            Current Password and New Password should not be the same.
          </p>
        </div>

        <div class="tw-flex tw-flex-col tw-gap-2">
          <label class="P2-M tw-text-[#194581]"> Confirm Password </label>

          <InputField
            :data="{
              label: 'Re-enter your new password',
              type: 'password',
              rules: [isRequired],
            }"
            v-model="form.password_confirmation"
            hideBottomSpace
          />
          <p v-if="!passwordValidation.match && confirming" class="S1 tw-text-error-500">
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
            <!-- variant="solid" -->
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
          label="Proceed"
          class="tw-w-full tw-h-[54px] B1 tw-rounded-lg"
        />
      </q-form>
    </div>

    <div class="P3 tw-text-gray-400 tw-mt-10">
      Copyright © Sociair
      {{ moment().year() }}.
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useQuasar } from 'quasar'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

import useValidation from 'src/composable/useValidation'

import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'
import NavLogo from 'src/components/layouts/NavLogo.vue'
import GradientTextWrapper from 'src/pages/auth/common/GradientTextWrapper.vue'

import { useAuthStore } from 'src/stores/auth/authStore'

import moment from 'moment'

import { MultiplicationSignIcon, Tick02Icon } from '@hugeicons-pro/core-stroke-standard'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { isRequired } = useValidation()
const { resetPasswordGuest } = useAuthStore()

interface Form {
  password: string
  password_confirmation: string
  token: string | string[] | undefined
}

interface PasswordValidation {
  length: boolean
  caseMix: boolean
  number: boolean
  specialChar: boolean
  match: boolean
}

const confirming = ref(false)
const isLoading = ref(false)
const isOldPasswordError = ref(false)
const form = ref<Form>({
  password: '',
  password_confirmation: '',
  token: route.params?.token,
})
const passwordValidation = ref<PasswordValidation>({
  length: false,
  caseMix: false,
  number: false,
  specialChar: false,
  match: false,
})

const isFormValid = computed(() => {
  return (
    passwordValidation.value.length &&
    passwordValidation.value.caseMix &&
    passwordValidation.value.number &&
    passwordValidation.value.specialChar &&
    passwordValidation.value.match
  )
})

const goToLogin = () => {
  router.push('/login')
}

watch(
  [() => form.value.password, () => form.value.password_confirmation],
  ([newPassword, newPasswordConfirmation]) => {
    const password = newPassword || ''
    const confirmPassword = newPasswordConfirmation || ''

    passwordValidation.value.length = password.length >= 8
    passwordValidation.value.caseMix = /[a-z]/.test(password) && /[A-Z]/.test(password)
    passwordValidation.value.number = /[0-9]/.test(password)
    passwordValidation.value.specialChar = /[#?!@$%^&*-]/.test(password)

    passwordValidation.value.match = password === confirmPassword
    if (isOldPasswordError.value) {
      isOldPasswordError.value = false
    }
  },
)

watch(
  () => form.value.password_confirmation,
  () => {
    confirming.value = true
  },
)

const submitForm = (): void => {
  isLoading.value = true
  isOldPasswordError.value = false
  resetPasswordGuest(form.value)
    .then((res) => {
      $q.notify({
        type: 'positive',
        message: res.data.message,
      })
      goToLogin()
    })
    .catch((error) => {
      const errorMessage = error.response?.data?.message || error.message || ''

      if (errorMessage === 'Password reset token is invalid.') {
        router.push('/404')
        return
      }
      if (errorMessage === 'New password cannot be the same as your current password.') {
        isOldPasswordError.value = true
        return
      }
    })
    .finally(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  if (!form.value.token) {
    $q.notify({
      type: 'negative',
      message: 'Invalid or missing token.',
    })
    router.push('/404')
  }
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
