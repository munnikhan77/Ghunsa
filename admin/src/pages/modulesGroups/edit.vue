<template>
  <div class="tw-p-4 tw-flex tw-flex-col tw-gap-4">
    <UiAccountPageNavbar backRoute="ModulesGroupsList" :tablePermission="{ back_button: true }" :title="title" />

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

const routePath = 'modules/modules-groups'
const apiUrlPath = 'central/module-groups'
const title = 'Module Group'
const storeName = 'module-group'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const loaded = ref(false)

// Removed modules edit UI and related state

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
      $q.notify({ type: 'warning', message: 'Module group data not found' })
    }
  } catch (e: any) {
    loaded.value = true
    console.error('Error fetching module group detail:', e)
    $q.notify({
      type: 'negative',
      message: e?.response?.data?.message || 'Failed to load module group details',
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

// Removed modules fetch/save logic

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})
</script>
