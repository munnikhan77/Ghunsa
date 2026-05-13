<template>
  <div class="tw-p-4">
    <UiAccountPageNavbar :tablePermission="{
      back_button: true,
    }" :title="title" />
  </div>
  <CreateForm @saved="goBack()" :route-path="routePath" :dynamic-store-name="storeName" form-type="add"
    :api-url="apiUrlPath" />
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'

const router = useRouter()

const routePath = 'subscriptions'
const apiUrlPath = 'central/subscriptions'
const title = 'Subscription'
const storeName = 'subscription'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})
</script>
