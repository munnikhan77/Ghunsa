<template>
  <div class="tw-p-4">
    <UiAccountPageNavbar :tablePermission="{
      back_button: true,
    }" :title="title" />
  </div>
  <CreateForm @saved="handleSaved" :route-path="routePath" :dynamic-store-name="storeName" form-type="add"
    :api-url="apiUrlPath" />
  <div class="tw-bg-white tw-rounded tw-shadow tw-p-4 tw-mt-4">
    <div class="tw-text-gray-700 tw-font-medium tw-mb-3">Modules</div>
    <NestedUiCheckboxes v-model="selectedModules" :modules="modulesList" :open="true" />
    <div class="tw-text-xs tw-text-gray-500 tw-mt-2">You can also update modules later from the detail page.</div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import NestedUiCheckboxes from 'src/components/common/NestedUiCheckboxes.vue'

const router = useRouter()
const $q = useQuasar()

const routePath = 'modules/modules-groups'
const apiUrlPath = 'central/module-groups'
const title = 'Module Group'
const storeName = 'module-group'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const modulesList = ref<any[]>([])
const selectedModules = ref<(number | string)[]>([])

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  fetchModules()
})

const fetchModules = async () => {
  try {
    const response = await api.get('/central/modules-informations/formatted-list')
    const data = response.data?.data || {}

    modulesList.value = Object.keys(data).map((moduleKey) => {
      const moduleGroup = data[moduleKey]
      const parent = moduleGroup.find((m: any) => m.module_type === 'DEFAULT')

      const children = moduleGroup.map((child: any) => ({
        id: child.module_id,
        name: child.name,
        alias: child.alias || child.name,
        module_id: child.module_id,
        module_type: child.module_type,
        status: child.status,
      }))

      return {
        id: parent?.module_id || moduleKey,
        name: parent?.alias || parent?.name || moduleKey,
        module_id: parent?.module_id || moduleKey,
        module_type: parent?.module_type,
        status: parent?.status,
        children,
      }
    })
  } catch (error: any) {
    console.error('Error fetching modules:', error)
    $q.notify({
      type: 'negative',
      message: error?.response?.data?.message || 'Failed to load modules list',
    })
  }
}

const handleSaved = async (res: any) => {
  try {
    const newId = res?.data?.id || res?.id || res?.data?.data?.id
    if (!newId) {
      $q.notify({ type: 'warning', message: 'Module group created but ID not found' })
      return goBack()
    }
    if (selectedModules.value?.length) {
      await api.post(`/central/module-groups/${newId}/sync-modules`, {
        modules: (selectedModules.value || []).map((m) => String(m)),
      })
      $q.notify({ type: 'positive', message: 'Module group and modules saved successfully' })
    } else {
      $q.notify({ type: 'positive', message: 'Module group created successfully' })
    }
    goBack()
  } catch (error: any) {
    const errorMessage = error?.response?.data?.message || 'Failed to save modules'
    $q.notify({ type: 'negative', message: errorMessage })
    // Don't go back on error - let user see the error and retry
    console.error('Error saving modules:', error)
  }
}
</script>
