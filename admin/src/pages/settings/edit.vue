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
    form-type="edit"
    :api-url="apiUrlPath"
  >
    <template #upload>
      <div v-if="dStore.formData.type === 'image'">
        <p class="tw-text-gray-500 tw-mb-2">Image</p>
        <UiFilePicker v-model="dStore.formData.upload" label="Select Image" />
        <UiImage
          v-if="!dStore.formData.upload && dStore.formData.media_path"
          :src="dStore.formData.media_path"
          class="tw-w-[120px] tw-mt-2 tw-rounded-sm"
          :ratio="1 / 1"
        />
      </div>
    </template>
  </CreateForm>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { findModuleAliasName } from 'src/utils/moduleUtils'

const route = useRoute()
const router = useRouter()

const routePath = 'admin/settings'
const apiUrlPath = 'admin/settings'
const storeName = 'setting'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const getDetail = () => {
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    if (res?.data?.data) {
      processEdit(res?.data?.data)
    } else {
      console.log('Invalid response format')
    }
  })
}

const processEdit = (data: any) => {
  dStore.formData = data
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})
</script>
