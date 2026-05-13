<template>
  <UiContainer>
    <div class="tw-flex tw-flex-col tw-gap-6">
      <p class="H3 tw-text-primary-700">My Profile</p>
      <div class="tw-flex tw-justify-between">
        <div class="tw-flex tw-gap-6">
          <div class="tw-relative">
            <UiImage
              v-if="croppedImage"
              class="tw-relative tw-h-[78px] tw-w-[78px] tw-rounded-full"
              :src="croppedImage"
            />
            <UiAvatar
              v-else
              :name="user?.name"
              :image="user?.photo"
              :size="78"
              color="primary"
              class="PM-3"
              style="background: linear-gradient(180deg, #fbfcfe 0%, #e9f1fc 100%)"
            />
            <IconButton
              color="primary"
              variant="round"
              :dense="true"
              :huge-icon="Camera02Icon"
              icon-color="white"
              :icon-size="16"
              :button-size="28"
              class="tw-absolute tw--right-[4px] tw-bottom-[5px] tw-rounded"
              @dragover.prevent="onDragOver"
              @dragleave.prevent="onDragLeave"
              @drop.prevent="onDrop"
              @click="chooseFile"
            >
              <input
                ref="contentFileRef"
                type="file"
                class="tw-hidden"
                @change="onFileChange"
                accept="image/*"
              />
            </IconButton>
          </div>
          <div class="tw-flex tw-flex-col tw-gap-[6px] tw-justify-center">
            <p class="H4 tw-text-primary-700">{{ user?.name }}</p>
            <p class="P3 tw-text-gray-700 P3">Created on {{ user?.created_at }}</p>
          </div>
        </div>

        <div class="tw-flex tw-items-center tw-gap-4">
          <!-- <UiButton
            v-if="!is2FAEnabled"
            label="Enable 2FA"
            variant="secondary"
            :padding-x="16"
            :padding-y="8"
            :radius="4"
            class="B2 tw-max-h-10"
            @click="toggle2FA"
          /> -->
          <!-- <UiButton
            v-else
            label="Disable 2FA"
            variant="error"
            :padding-x="16"
            :padding-y="8"
            :radius="4"
            class="B2 tw-max-h-10"
            @click="toggleDisable2FA"
          /> -->
          <UiButton
            label="Update Password"
            variant="secondary"
            :padding-x="16"
            :padding-y="8"
            :radius="4"
            class="B2 tw-max-h-10"
            @click="toggleUpdatePasswordDialog"
          />
        </div>
      </div>

      <UiDialog
        v-model:show="showUpdatePassword"
        title="Update Password"
        :type="'rounded'"
        @back="toggleUpdatePasswordDialog"
        position="standard"
        :width="'840px'"
        backgroundClass="#FFFFFF"
      >
        <template #body>
          <div class="tw-flex tw-flex-col tw-gap-4">
            <div>
              <p class="tw-text-gray-700 P3">
                Your password needs to have a minimum of 8 characters and must include at least one
                special character, such as symbols like @, #, $, %, etc. This requirement helps
                enhance the security of your password by making it more difficult for others to
                guess or crack.
              </p>
            </div>
            <div class="tw-flex tw-flex-col tw-gap-2">
              <UiFormLabel label="Current Password" required />
              <InputField
                v-model="currentPassword"
                :data="{
                  label: 'Enter your current password',
                  type: 'password',
                  rules: [isRequired],
                }"
                hideBottomSpace
              />
            </div>
            <div class="tw-flex tw-flex-col tw-gap-2">
              <UiFormLabel label="New Password" required />
              <InputField
                v-model="newPassword"
                :data="{
                  label: 'Enter your new password',
                  type: 'password',
                  rules: [isRequired],
                }"
                hideBottomSpace
              />
              <p v-if="!passwordValidation.different" class="S1 tw-text-error-500">
                Current Password and New Password should not be the same.
              </p>
            </div>
            <div class="tw-flex tw-flex-col tw-gap-2">
              <UiFormLabel label="Confirm Password" required />
              <InputField
                v-model="confirmPassword"
                :data="{
                  label: 'Re-enter your new password',
                  type: 'password',
                  rules: [isRequired],
                }"
                hideBottomSpace
              />
              <p
                v-if="!passwordValidation.match && isPasswordNotMatch"
                class="S1 tw-text-error-500"
              >
                Passwords do not match.
              </p>
            </div>
          </div>
        </template>
        <template #after>
          <div class="tw-flex tw-flex-col tw-gap-4 tw-mt-4">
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
            <div>
              <q-checkbox
                v-model="logoutCheckbox"
                :checked-icon="`img:${checked}`"
                :unchecked-icon="`img:${unchecked}`"
                color="primary"
                class="tw--ml-[10px]"
              >
                <template #default>
                  <span class="tw-text-gray-700 tw-ml-[2px] P3">
                    Log out from other devices. Choose this option if you have logged in from other
                    devices.
                  </span>
                </template>
              </q-checkbox>
            </div>
            <div class="tw-flex tw-justify-between">
              <UiButton
                label="Forgot Password"
                variant="normal"
                :radius="4"
                :padding-x="16"
                :padding-y="8"
                class="tw-max-h-10 B2 tw-text-primary"
                @click="onForgotPasswordClick"
                :loading="isForgotLoading"
              />
              <UiButton
                label="Confirm Password"
                variant="primary"
                :radius="4"
                :padding-x="16"
                :padding-y="8"
                class="tw-max-h-10 B2"
                @click="onConfirmPasswordClick"
                :disabled="!isFormValid || isLoading"
                :loading="isLoading"
              />
            </div>
          </div>
        </template>
      </UiDialog>

      <UiDialog
        v-model:show="show2FADialog"
        title="Two-Factor Authentication"
        :type="'rounded'"
        @back="toggle2FA"
        position="standard"
        :width="'700'"
        backgroundClass="#FFFFFF"
      >
        <template #body>
          <TwoFa
            v-model:twoFA="twoFACheckboxValue"
            @forgot-password="onForgotPasswordClick"
            @toggle-to-setup="toggle2FASetup"
          />
        </template>
      </UiDialog>

      <UiDialog
        v-model:show="showDisableDialog"
        title="Are you Sure? "
        :type="'rounded'"
        @back="toggleDisable2FA"
        position="standard"
        :width="'500px'"
        backgroundClass="#FFFFFF"
      >
        <template #body>
          <p class="tw-text-gray-500">
            Are you sure you want to disable two-factor authentication? Doing so will remove an
            added layer of security from your account.
          </p>
        </template>
        <template #after>
          <div class="tw-flex tw-justify-end tw-mt-6">
            <UiButton
              label="Confirm"
              variant="primary"
              :radius="4"
              :padding-x="16"
              :padding-y="8"
              class="B2 tw-max-h-10"
              @click="onConfirmClick"
            />
          </div>
        </template>
      </UiDialog>

      <UiDialog
        v-model:show="show2FASetupDialog"
        title="Two-Factor Authentication Setup"
        :type="'rounded'"
        @back="toggle2FASetup"
        position="standard"
        :width="'700'"
        backgroundClass="#FFFFFF"
      >
        <template #body>
          <TwoFaSetup />
        </template>
        <template #after>
          <div class="tw-flex tw-justify-end tw-mt-6">
            <UiButton
              label="Submit"
              variant="primary"
              :radius="4"
              :padding-x="16"
              :padding-y="8"
              class="tw-max-h-10 B2"
              @click="toggle2FABtn"
            />
          </div>
        </template>
      </UiDialog>

      <ProfileInformation
        v-if="step === 'info'"
        :name="user?.name"
        :username="user?.username"
        :id="user?.id"
        :email="user?.email || ''"
        :mobile_no="user?.mobile_no || ''"
        @edit="handleStep('form')"
      />

      <div v-if="step === 'form'" class="tw-flex tw-flex-col tw-gap-4">
        <UserProfileForm @cancel="handleStep('info')" @update="handleUpdateProfile" />
      </div>
    </div>
    <q-dialog v-model="showImageCropper">
      <UiCustomImageEditor
        caption="Crop or size your image."
        v-if="imagePreview"
        :image="imagePreview"
        :aspectRatio="1 / 1"
        @closeCropper="storeCroppedImage"
      />
    </q-dialog>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

import { storeToRefs } from 'pinia'
import { useQuasar } from 'quasar'
import useValidation from 'src/composable/useValidation'

import { Camera02Icon } from '@hugeicons-pro/core-stroke-standard'

import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'
import UiAvatar from 'src/components/common/UiAvatar.vue'
import UiButton from 'src/components/common/UiButton.vue'
import IconButton from 'src/components/common/IconButton.vue'
import UiContainer from 'src/components/common/UiContainer.vue'
import UiDialog from 'src/components/common/UiDialog.vue'
import TwoFaSetup from './TwoFaSetup.vue'
import ProfileInformation from './common/ProfileInformation.vue'
import UserProfileForm from './common/UserProfileForm.vue'
import UiFormLabel from 'src/components/common/UiFormLabel.vue'
import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiImage from 'src/components/common/UiImage.vue'
import TwoFa from './TwoFa.vue'
import UiCustomImageEditor from 'src/components/common/UiCustomImageEditor.vue'

import { useAuthStore } from 'src/stores/auth/authStore'
import checked from 'src/assets/svgs/checked-icon.svg'
import unchecked from 'src/assets/svgs/unchecked-icon.svg'
import { Tick02Icon, MultiplicationSignIcon } from '@hugeicons-pro/core-stroke-standard'
import type { User } from 'src/interfaces/profile/profile.interface'

const { isRequired } = useValidation()

const currentPassword = ref<string>('')
const newPassword = ref<string>('')
const confirmPassword = ref<string>('')

const authStore = useAuthStore()
const $q = useQuasar()

const { user } = storeToRefs(useAuthStore())
const { changePassword, forgotPasswordRequest } = useAuthStore()

const isPasswordNotMatch = ref(false)
const selectedFile = ref<File | null>(null)
const croppedImage = ref('')
const contentFileRef = ref<HTMLInputElement | null>(null)
const showUpdatePassword = ref(false)
const logoutCheckbox = ref(false)
const show2FADialog = ref(false)
const showDisableDialog = ref(false)
const show2FASetupDialog = ref(false)
const is2FAEnabled = ref(false)
const isSubmitting = ref(false)
const isDragOver = ref(false)
const twoFACheckboxValue = ref(false)
const step = ref<'info' | 'form'>('info')
const showImageCropper = ref(false)
const imageFile = ref<File | null>(null)

const handleStep = (val: 'info' | 'form') => (step.value = val)

const toggleUpdatePasswordDialog = () => (showUpdatePassword.value = !showUpdatePassword.value)

const toggle2FA = () => (show2FADialog.value = !show2FADialog.value)

const toggleDisable2FA = () => (showDisableDialog.value = !showDisableDialog.value)

interface PasswordValidation {
  length: boolean
  caseMix: boolean
  number: boolean
  specialChar: boolean
  match: boolean
  different: boolean
}

const passwordValidation = ref<PasswordValidation>({
  length: false,
  caseMix: false,
  number: false,
  specialChar: false,
  match: false,
  different: true,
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

const imagePreview = computed(() => {
  return selectedFile.value ? generateFilePreview(selectedFile.value) : ''
})

watch(
  [() => newPassword.value, () => confirmPassword.value, () => currentPassword.value],
  ([newPassword, newPasswordConfirmation, currentPassword]) => {
    const password = newPassword || ''
    const confirmPassword = newPasswordConfirmation || ''
    const currentPasswordVal = currentPassword || ''

    passwordValidation.value.length = password.length >= 8
    passwordValidation.value.caseMix = /[a-z]/.test(password) && /[A-Z]/.test(password)
    passwordValidation.value.number = /[0-9]/.test(password)
    passwordValidation.value.specialChar = /[#?!@$%^&*-]/.test(password)

    passwordValidation.value.match = password === confirmPassword
    if (currentPasswordVal && newPassword) {
      passwordValidation.value.different = password !== currentPasswordVal
    }
  },
)

watch(
  () => confirmPassword.value,
  () => {
    isPasswordNotMatch.value = true
  },
)

const toggle2FASetup = () => {
  if (twoFACheckboxValue.value) {
    show2FASetupDialog.value = !show2FASetupDialog.value
    show2FADialog.value = !show2FADialog.value
  }
}

const generateFilePreview = (file: File): string => {
  return URL.createObjectURL(file)
}

const storeCroppedImage = (file: File) => {
  showImageCropper.value = false
  imageFile.value = file
  const fileUrl = URL.createObjectURL(file)
  croppedImage.value = fileUrl
}

const toggle2FABtn = () => {
  is2FAEnabled.value = true
  show2FASetupDialog.value = false
  $q.notify({
    type: 'positive',
    message: 'Two-factor authentication has been successfully enabled.',
    position: 'bottom-right',
  })
}

const onForgotPasswordClick = async () => {
  isForgotLoading.value = true
  try {
    const res = await forgotPasswordRequest({
      email: user.value?.email,
    })

    $q.notify({
      type: 'positive',
      message: res.data.message,
      position: 'bottom-right',
    })
  } catch (error) {
    console.log(error)
  } finally {
    isForgotLoading.value = false
  }
  showUpdatePassword.value = !showUpdatePassword.value
}

const isForgotLoading = ref(false)
const isLoading = ref(false)

const onConfirmPasswordClick = async () => {
  isLoading.value = true

  try {
    await changePassword({
      current_password: currentPassword.value,
      logout_all_device: logoutCheckbox.value ? 1 : 0,
      password: newPassword.value,
      password_confirmation: confirmPassword.value,
    })
    showUpdatePassword.value = !showUpdatePassword.value
    $q.notify({
      type: 'positive',
      message: 'Password updated successfully!',
      position: 'bottom-right',
    })
  } catch (error) {
    console.log(error)
  } finally {
    isLoading.value = false
  }
}

const onConfirmClick = () => {
  is2FAEnabled.value = false
  showDisableDialog.value = false
}

const handleFiles = (files: File[]) => {
  if (files[0]) {
    selectedFile.value = files[0]
  }
}

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    selectedFile.value = target.files[0]
    showImageCropper.value = true
    target.value = ''
  }
}

const onDragOver = () => (isDragOver.value = true)

const onDragLeave = () => (isDragOver.value = false)

const onDrop = (event: DragEvent) => {
  event.preventDefault()
  isDragOver.value = false

  if (event.dataTransfer?.files.length) {
    const droppedFiles = Array.from(event.dataTransfer.files)
    handleFiles(droppedFiles)
  }
}

const chooseFile = () => {
  if (step.value === 'info') {
    step.value = 'form'
  }
  contentFileRef.value?.click()
}

const handleUpdateProfile = async (profileForm: User) => {
  isSubmitting.value = true
  const newForm = new FormData()

  newForm.append('name', profileForm.name)
  newForm.append('username', profileForm.username)

  if (imageFile.value) {
    newForm.append('image', imageFile.value)
  }

  try {
    await authStore.updateProfile(newForm)

    $q.notify({
      type: 'positive',
      message: 'Profile updated successfully!',
      position: 'bottom-right',
    })

    step.value = 'info'
  } catch (error) {
    console.log(error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped lang="scss">
:deep(.q-btn-dropdown) {
  border-radius: 7.45px;
  box-shadow: 2px 2px 10px 0px #2374e11a;
  color: #154687 !important;
}

:deep(.q-avatar__content > :first-child) {
  height: 100%;
  width: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
}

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
</style>
