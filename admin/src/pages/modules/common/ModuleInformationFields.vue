<template>
  <DynamicFormsPage
    :show_header="false"
    :api-url="fieldApiUrlPath"
    :store-name="fieldStoreName"
    :filters="filters"
    :additional-payload="additionalPayload"
    v-if="detail?.module_id"
  />
</template>
<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useRoute } from 'vue-router'

import DynamicFormsPage from '../../DynamicFormField/DynamicFormsPage.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const fieldApiUrlPath = 'central/module-form-fields'
const fieldStoreName = 'module-form-fields'

const storeName = 'ModuleInformation'
const apiUrlPath = 'central/module-information'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const route = useRoute()

const detail: any = computed(() => store.detailData)

const filters = ref({
  module: detail.value?.name,
})

const additionalPayload = ref({
  module: detail.value?.name,
  module_information_id: route.params.id,
})

watch(
  () => detail.value,
  (newValue) => {
    if (newValue) {
      filters.value = { module: detail?.value?.name }
      additionalPayload.value = {
        module: detail.value?.name,
        module_information_id: route.params.id,
      }
    }
  },
)
</script>
