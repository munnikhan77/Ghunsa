<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="findModuleAliasName('CLIENTS')"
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

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import { findModuleAliasName } from 'src/utils/moduleUtils'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'

const router = useRouter()

const routePath = 'website/clients'
const apiUrlPath = 'central/clients'
const storeName = 'client'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})
</script>
