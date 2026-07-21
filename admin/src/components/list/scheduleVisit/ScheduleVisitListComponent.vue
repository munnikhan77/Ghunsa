<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="findModuleAliasName('Physical Visit')"
      :customSlots="['description']"
      :showTableFilter="false"
    >
      <template #description="{ row }">
        <div v-html="row.description" class="tw-line-clamp-2"></div>
      </template>
    </UiTable>
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'
import { findModuleAliasName } from 'src/utils/moduleUtils'

const routePath = 'admin/schedulevisits'
const apiUrlPath = 'admin/schedule-visits'
const storeName = 'scheduleVisit'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
