<template>
  <div class="tw-flex tw-flex-col tw-gap-4">
    <div>
      <p class="tw-text-gray-700 P3">
        For enhanced security, we recommand enabling two-factor authentication (2FA) with your
        mobile phone:
      </p>
    </div>
    <div>
      <q-checkbox
        v-model="TwoFACheckbox"
        :checked-icon="`img:${checked}`"
        :unchecked-icon="`img:${unchecked}`"
        color="primary"
        class="tw--ml-[10px]"
      >
        <template #default>
          <span class="tw-text-gray-700 tw-ml-[2px] P3"> Enable Two-Factor Authentication </span>
        </template>
      </q-checkbox>
    </div>
    <div>
      <div class="tw-flex tw-flex-col tw-gap-3">
        <UiFormLabel label="Enter Password" />
        <InputField
          v-model="currentPassword2"
          :data="{
            label: 'Enter your current password',
            type: 'password',
            rules: [isRequired],
          }"
        />
      </div>
      <div class="tw-flex tw-justify-between">
        <UiButton
          label="Forgot Password"
          variant="normal"
          :radius="4"
          :padding-x="16"
          :padding-y="8"
          class="tw-max-h-10 B2 tw-text-primary"
          @click="forgotPassword"
        />
        <UiButton
          label="Submit"
          variant="primary"
          :radius="4"
          :padding-x="16"
          :padding-y="8"
          class="tw-max-h-10 B2"
          @click="toggleToSetup"
        />
      </div>
    </div>
    <div v-if="TwoFACheckbox" class="tw-flex tw-flex-col tw-gap-3">
      <p class="P3-M tw-text-primary-700">Download:</p>
      <div class="tw-flex tw-gap-6 tw-justify-between">
        <AuthDropdown />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, watch } from 'vue'

// import InputField from 'quasar-crud-yaj/src/templates/InputField.vue'
import useValidation from 'src/composable/useValidation'

import UiButton from 'src/components/common/UiButton.vue'

import UiFormLabel from 'src/components/common/UiFormLabel.vue'
import AuthDropdown from './common/AuthDropdown.vue'

import checked from 'src/assets/svgs/checked-icon.svg'
import unchecked from 'src/assets/svgs/unchecked-icon.svg'

const { isRequired } = useValidation()

const currentPassword2 = ref<string>('')
const TwoFACheckbox = ref(false)

watch(TwoFACheckbox, (newValue) => {
  emit('update:twoFA', newValue)
})

const forgotPassword = () => {
  emit('forgotPassword')
}
const toggleToSetup = () => {
  emit('toggleToSetup')
}
const emit = defineEmits(['forgotPassword', 'toggleToSetup', 'update:twoFA'])
</script>
