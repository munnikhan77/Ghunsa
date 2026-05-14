<template>
  <UiPermission :permissions="['view-contact-forms']">
    <div class="tw-p-4">
      <UiTable
        :dynamic-store-name="storeName"
        :filter="filters"
        :api-url="apiUrlPath"
        :route-path="routePath"
        title="Contact Form"
        :custom-slots="['name']"
        :show-table-filter="false"
      >
        <template v-slot:name="slotProps">
          <div class="tw-flex tw-items-center tw-gap-1 q-mb-sm">
            {{ slotProps.row?.name }}
          </div>
        </template>
      </UiTable>
    </div>
  </UiPermission>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'
import UiPermission from 'src/components/common/UiPermission.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { onMounted } from 'vue'

const routePath = 'contact-form'
const apiUrlPath = 'contact-form'
const storeName = 'ContactList'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

defineProps({
  filters: {
    default: {},
  },
})

onMounted(() => {
  dStore.filters = {
    get_all: true,
  }
})
</script>

<style lang="scss"></style>
