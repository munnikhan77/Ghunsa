<template>
  <div class="tw-min-h-screen tw-w-full tw-flex tw-justify-center tw-items-center tw-bg-background">
    <div class="tw-flex tw-flex-col tw-items-center tw-justify-between tw-my-[60px] tw-w-[65%]">
      <div class="tw-flex tw-flex-col tw-gap-10 tw-w-[490px]">
        <div class="tw-flex tw-flex-col tw-gap-6 tw-items-center">
          <NavLogo class="tw-w-[180px] tw-h-[45.45px]" />

          <h5 class="H3">
            <span class="tw-text-neutral-700">Your one window for </span>
            <GradientTextWrapper text="Business Solutions" />
          </h5>
        </div>

        <q-form @submit.prevent="submitLogin()" class="tw-flex tw-flex-col tw-gap-6">
          <div class="tw-flex tw-flex-col tw-gap-2">
            <label class="P2-M tw-text-primary-700"> Login Credential</label>

            <InputField
              :data="{
                label: 'Enter your username, email or number',
                rules: [isRequired],
                autocomplete: 'username',
              }"
              v-model="form.username"
              class="P2"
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
              class="P2"
              hideBottomSpace
            />
          </div>

          <div class="tw-flex tw-items-center tw-text-center tw-justify-center tw-gap-3">
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-[#D4D3D3]">
              ------------
            </span>
            <a href="/reset-password-request" class="tw-text-[#2374E1] P2-M">
              Forgot your password ?
            </a>
            <span class="tw-text-lg tw-font-medium tw-tracking-[0.2em] tw-text-[#D4D3D3]">
              ------------
            </span>
          </div>

          <UiButton
            :disabled="isLoading"
            :loading="isLoading"
            type="submit"
            label="Login"
            class="tw-w-full tw-h-[54px] B1 !tw-bg-[#2374E1] tw-rounded-lg"
          />
        </q-form>
      </div>

      <div class="tw-flex tw-flex-col tw-gap-4 tw-mt-14">
        <div class="P3 tw-text-gray-500 tw-text-center">
          Copyright © Sociair {{ moment().year() }}.
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'

import moment from 'moment'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import NavLogo from 'src/components/layouts/NavLogo.vue'
import GradientTextWrapper from 'src/pages/auth/common/GradientTextWrapper.vue'

import useValidation from 'src/composable/useValidation'
import { useAuthStore } from 'src/stores/auth/authStore'

import type { LoginRequest } from 'src/types/api'

const { isRequired } = useValidation()
const { login } = useAuthStore()

const isLoading = ref<boolean>(false)

const form = ref<LoginRequest>({
  username: '',
  password: '',
})

const submitLogin = () => {
  isLoading.value = true
  login(form.value)
    .then(() => {
      window.location.href = '/'
    })
    .finally(() => {
      isLoading.value = false
    })
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const usernameFromUrl = params.get('username')
  if (usernameFromUrl) {
    form.value.username = decodeURIComponent(usernameFromUrl)
  }
})

watch(
  () => form.value.username,
  (username: string) => {
    if (username?.length > username.replace(/\s+/g, '').length) {
      form.value.username = username.replace(/\s+/g, '')
      // Notify.create({
      //   message: 'Space not allowed in username',
      //   color: 'negative',
      //   position: 'top-right',
      // })
    }
  },
)

watch(
  () => form.value.username,
  (username: string) => {
    if (username?.length > username.replace(/\s+/g, '').length) {
      form.value.username = username.replace(/\s+/g, '')
    }
  },
)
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

:deep(.q-icon) {
  color: #154687;
  margin-right: 4px;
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
