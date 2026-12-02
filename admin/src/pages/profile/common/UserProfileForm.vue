<template>
  <div class="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6">
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiFormLabel label="Name" />
      <div>
        <InputField
          v-model="profileForm.name"
          :data="{ label: 'Name', type: 'text', disabled: false }"
        />
      </div>
    </div>
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiFormLabel label="Username" />
      <div>
        <InputField
          v-model="profileForm.username"
          :data="{ label: 'Username', type: 'text', disabled: false }"
        />
      </div>
    </div>
  </div>
  <div class="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-6">
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiFormLabel label="Email" />
      <div>
        <InputField
          v-model="emailInput"
          :data="{ label: user.email, type: 'text', disabled: true }"
        />
      </div>
    </div>
    <div class="tw-flex tw-flex-col tw-gap-2">
      <UiFormLabel label="Mobile Number" />
      <div>
        <InputField
          v-model="profileForm.mobile_no"
          :data="{ label: user.mobile_no, type: 'text', disabled: true }"
        />
      </div>
    </div>
  </div>

  <div class="tw-flex tw-justify-end tw-pt-4 tw-gap-4">
    <UiButton
      label="Cancel"
      variant="error"
      :radius="4"
      :padding-x="16"
      :padding-y="8"
      class="tw-max-h-10 B2"
      @click="handleCancel"
    />
    <UiButton
      label="Save"
      variant="primary"
      :radius="4"
      :padding-x="16"
      :padding-y="8"
      class="tw-max-h-10 B2"
      @click="updateProfile"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from 'src/stores/auth/authStore'
import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'

const { user } = storeToRefs(useAuthStore())
const emailInput = ref<string>('')

const profileForm = reactive<any>({
  id: user.value.id || 0,
  name: user.value.name || '',
  username: user.value.username || '',
  photo: user.value.photo || '',
  is_owner: user.value.is_owner || 0,
})

const handleCancel = () => {
  emit('cancel')
}

const updateProfile = () => {
  emit('update', profileForm)
}

const emit = defineEmits<{
  (e: 'cancel'): void
  (e: 'update', profileForm: any): void
}>()
</script>
