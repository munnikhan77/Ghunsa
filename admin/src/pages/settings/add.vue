<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="findModuleAliasName('SETTINGS')"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
    :api-url="apiUrlPath"
  >
    <template #upload>
      <div v-if="dStore.formData.type === 'image'">
        <p class="tw-text-gray-500 tw-mb-2">Image</p>
        <UiFilePicker v-model="dStore.formData.upload" label="Select Image" />
      </div>
    </template>
  </CreateForm>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import { findModuleAliasName } from 'src/utils/moduleUtils'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'

const router = useRouter()

const routePath = 'admin/settings'
const apiUrlPath = 'admin/settings'
const storeName = 'setting'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})
</script>
