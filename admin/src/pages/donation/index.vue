<template>
  <UiPermission :permissions="['view-donations']">
    <div class="tw-p-4">
      <UiTable
        :dynamic-store-name="storeName"
        :filter="filters"
        :api-url="apiUrlPath"
        :route-path="routePath"
        title="Donations"
        :custom-slots="['name']"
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

const routePath = 'donation'
const apiUrlPath = 'donation'
const storeName = 'DonationList'
const dynamicStore = createDynamicStore(storeName, apiUrlPath)

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
