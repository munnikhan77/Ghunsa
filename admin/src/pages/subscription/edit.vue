<template>
  <div class="tw-p-4 tw-flex tw-flex-col tw-gap-4">
    <UiAccountPageNavbar backRoute="SubscriptionsList" :tablePermission="{ back_button: true }" :title="title" />

    <CreateForm @saved="goBack()" :route-path="routePath" :dynamic-store-name="storeName" form-type="edit"
      :api-url="apiUrlPath" v-if="loaded" />

  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()

const routePath = 'subscriptions'
const apiUrlPath = 'central/subscriptions'
const title = 'Subscription'
const storeName = 'subscription'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const loaded = ref(false)

const getDetail = async () => {
  try {
    dStore.apiUrl = apiUrlPath
    if (dStore.fetchMetaData) {
      await dStore.fetchMetaData(true)
    }
    const res: any = await api.get(`/${apiUrlPath}/${route.params.id}`)
    const payload = res?.data?.data ?? res?.data
    if (payload) {
      processEdit(payload)
    } else {
      loaded.value = true
      $q.notify({ type: 'warning', message: 'Subscription data not found' })
    }
  } catch (e: any) {
    loaded.value = true
    console.error('Error fetching subscription detail:', e)
    $q.notify({
      type: 'negative',
      message: e?.response?.data?.message || 'Failed to load subscription details',
    })
  }
}

const processEdit = (data: any) => {
  dStore.formData = data
  dStore.pristine = { ...data }
  dStore.formType = 'edit'
  dStore.apiUrl = apiUrlPath
  loaded.value = true
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})
</script>
