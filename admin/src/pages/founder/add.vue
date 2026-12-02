<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="$t(`${title}`)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
    :api-url="apiUrlPath"
  />
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const router = useRouter()

const routePath = 'admin/founders'
const apiUrlPath = 'admin/founders'
const title = 'Founders'
const storeName = 'founder'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})
</script>
