<template>
  <div class="tw-p-4">
    <div class="tw-flex tw-py-4 tw-gap-2 tw-items-center">
      <div class="H4 tw-text-primary-700">Contact Information</div>
    </div>

    <div
      class="tw-flex tw-flex-col tw-gap-4 tw-border tw-p-4 tw-border-primary-100 tw-rounded-lg tw-bg-white"
    >
      <div class="tw-grid tw-grid-cols-2 tw-gap-4">
        <div>
          <UiFormLabel label="Email" required />
          <InputField
            class="tw-bg-white tw-mt-2"
            v-model="payload.email"
            :data="{ label: 'Enter email' }"
          />
        </div>
        <div>
          <UiFormLabel label="Address" required />
          <InputField
            class="tw-bg-white tw-mt-2"
            v-model="payload.address"
            :data="{ label: 'Enter address' }"
          />
        </div>
      </div>

      <div>
        <UiFormLabel label="Contact Number" required />
        <div class="tw-flex tw-gap-4 tw-flex-col">
          <div
            v-for="(number, index) in payload.contact_numbers"
            :key="index"
            class="tw-flex tw-items-center tw-gap-2"
          >
            <InputField
              class="tw-bg-white tw-flex-1 tw-mt-2"
              v-model="payload.contact_numbers[index]"
              :data="{ label: 'Enter number' }"
            />
            <UiIconButton
              :dense="true"
              :huge-icon="MultiplicationSignIcon"
              :icon-size="24"
              :button-size="40"
              icon-color="red-8"
              icon-type="rounded"
              background-color="#FDF4F4"
              :disable="payload.contact_numbers.length === 1"
              @click="removeField(index)"
            />

            <UiIconButton
              :dense="true"
              :huge-icon="Add01Icon"
              :icon-size="24"
              :button-size="40"
              icon-color="blue-8"
              icon-type="rounded"
              background-color="#F0F8FE"
              :disable="!payload.contact_numbers[payload.contact_numbers.length - 1].length"
              @click="addMobileNumber"
            />
          </div>
        </div>
      </div>
      <div class="flex tw-gap-1">
        <UiFormLabel class="tw-cursor-pointer" label="Enter map url" />
        <UiIconButton
          :dense="true"
          :huge-icon="InformationCircleIcon"
          :icon-size="26"
          icon-color="blue-8"
          icon-type="rounded"
        >
          <q-menu :offset="[-10, -200]" self="top left">
            <q-list style="max-width: 400px">
              <q-item>
                <q-item-section class="text-bold">
                  Steps to get the correct Google Maps link:
                </q-item-section>
              </q-item>

              <q-item clickable dense>
                <q-item-section>1. Open Google Maps and search for your location.</q-item-section>
              </q-item>

              <q-item clickable dense>
                <q-item-section>2. Choose 'Copy link'.</q-item-section>
              </q-item>

              <q-item clickable dense>
                <q-item-section
                  >3. Paste the full link here (e.g.
                  https://www.google.com/maps/...).</q-item-section
                >
              </q-item>

              <q-item>
                <q-item-section class="text-negative">
                  ⚠️ Do not paste the short link (e.g. https://maps.app.goo.gl/...).
                </q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </UiIconButton>

        <InputField
          class="tw-bg-white t tw-w-full"
          v-model="payload.map_link"
          :data="{ label: 'Enter map url' }"
        />
      </div>
    </div>

    <!-- Read-Only View -->
    <div class="tw-flex tw-gap-4 tw-mt-[200px] tw-justify-end">
      <UiButton label="Save" variant="primary" @click="handleSaveContactInfo" v-if="isStored()" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Notify } from 'quasar'
import { storeToRefs } from 'pinia'
import { useContactStore } from 'src/stores/contact/contactStore'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import {
  Add01Icon,
  MultiplicationSignIcon,
  InformationCircleIcon,
} from '@hugeicons-pro/core-stroke-standard'

const store = useContactStore()
const { contactInfo } = storeToRefs(store)

const payload = ref({
  email: '',
  address: '',
  map_link: '',
  contact_numbers: [''],
})

const originalPayload = ref({ ...payload.value })

onMounted(async () => {
  // await store.fetchContactInfo()
  // if (contactInfo.value) payload.value = { ...contactInfo.value }
})

const addMobileNumber = () => {
  payload.value.contact_numbers.push('')
}

const removeField = (index: number) => {
  if (payload.value.contact_numbers.length > 1) {
    payload.value.contact_numbers.splice(index, 1)
  }
}

const handleSaveContactInfo = async () => {
  await store.saveContactInfo(payload.value)
  Notify.create({ message: 'Contact info saved', color: 'positive', position: 'top-right' })
}

const isStored = () => {
  return (
    payload.value.email !== originalPayload.value.email ||
    payload.value.address !== originalPayload.value.address ||
    payload.value.map_link !== originalPayload.value.map_link ||
    payload.value.contact_numbers.join(',') !== originalPayload.value.contact_numbers.join(',')
  )
}

// const revertChanges = async () => {
//   await store.revertContactInfo()
//   payload.value = { ...contactInfo.value }
//   Notify.create({ message: 'Reverted to last saved version', color: 'info', position: 'top-right' })
// }
</script>
