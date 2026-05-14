<template>
  <div class="tw-flex tw-flex-col tw-gap-4">
    <p class="P3 tw-text-gray-700">
      For enhanced security, we recommand enabling two-factor authentication (2FA) with your mobile
      phone:
    </p>
    <div class="tw-flex tw-flex-col tw-gap-3">
      <div class="tw-flex tw-flex-col tw-gap-1">
        <UiFormLabel label="Step 1: Scan QR Code" />
        <p class="P3 tw-text-gray-700">
          Scan the QR code below or manually enter the key into your authenticator app.
        </p>
      </div>
      <div class="tw-flex tw-gap-4 tw-p-3">
        <div>
          <qrcode :value="twoFASecret" :size="110" level="H" class="tw-bg-white tw-rounded" />
        </div>
        <div class="tw-flex tw-flex-col tw-gap-2">
          <div class="tw-gap-1">
            <p class="P2-M tw-text-primary-700">Can't scan QR code?</p>
            <p class="P3 tw-text-gray-700">Enter this code instead</p>
          </div>
          <div class="tw- tw-flex tw-gap-2">
            <div
              class="tw-flex tw-items-center tw-h-10 tw-border tw-border-[#DEEAFB40] tw-rounded-[4px] tw-p-2 tw-bg-primary-50"
            >
              <span class="P3-M tw-text-gray-700">{{ twoFASecret }}</span>
            </div>
            <UiIconButton
              dense
              :button-size="40"
              :huge-icon="Copy01Icon"
              :icon-size="20"
              icon-color="#2374E1"
              border-color="#DEEAFB"
              background-color="#F0F8FE"
              @click="copyToClipboard(twoFASecret)"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="tw-flex tw-flex-col tw-gap-3">
      <div class="tw-flex tw-flex-col tw-gap-1">
        <UiFormLabel label="Step 2: Get Verification Code" />
        <p class="P3 tw-text-gray-700">
          Enter the 6-digit code you see in your authentication app.
        </p>
      </div>
      <div class="tw-bg-background">
        <div class="tw-flex tw-gap-3 tw-p-3 tw-bg-[#FFFFFF]">
          <q-input
            v-for="i in 6"
            :key="i"
            v-model="verificationCode[i - 1]"
            maxlength="1"
            class="tw-w-10 tw-h-10 tw-text-center tw-border tw-border-primary-200 tw-rounded tw-text-lg focus:tw-ring-2 focus:tw-ring-primary-500"
            outlined
            dense
            type="text"
            inputmode="numeric"
            pattern="[0-9]*"
            @update:modelValue="handleVerificationInput(i - 1, $event)"
            @keydown="handleVerificationDelete(i - 1, $event)"
            ref="codeInputs"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useQuasar } from 'quasar'

// import Qrcode from 'qrcode.vue'
import { Copy01Icon } from '@hugeicons-pro/core-stroke-standard'

import UiFormLabel from 'src/components/common/UiFormLabel.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

const $q = useQuasar()
const twoFASecret = ref('ZPYK7654ASDFE34')
const verificationCode = ref(Array(6).fill(''))
const codeInputs = ref<HTMLInputElement[]>([])

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    $q.notify({ type: 'positive', message: 'Copied to clipboard!' })
  } catch {
    $q.notify({ type: 'negative', message: 'Failed to copy' })
  }
}

const handleVerificationInput = (index: number, value: string | number | null) => {
  if (typeof value === 'string' && /^[0-9]$/.test(value)) {
    if (index < 5) {
      codeInputs.value[index + 1]?.focus()
    }
  } else {
    verificationCode.value[index] = ''
  }

  if (index === 5 && typeof value === 'string' && /^[0-9]$/.test(value)) {
    handleSubmitVerification()
  }
}

const handleVerificationDelete = (index: number, event: KeyboardEvent) => {
  if (event.key === 'Backspace' && !verificationCode.value[index] && index > 0) {
    codeInputs.value[index - 1]?.focus()
  }
}

const handleSubmitVerification = () => {
  const code = verificationCode.value.join('')
  if (code.length === 6) {
    console.log('Verification code:', code)
  }
}
</script>
