<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="findModuleAliasName('TESTIMONIAL')"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="edit"
    :api-url="apiUrlPath"
  />
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import { findModuleAliasName } from 'src/utils/moduleUtils'

const route = useRoute()
const router = useRouter()

const routePath = 'website/testimonials'
const apiUrlPath = 'central/testimonials'
const storeName = 'testimonial'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const getDetail = () => {
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    console.log('edit', res.data.data)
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
