<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="'Gallery'"
      :customSlots="['description']"
    >
      <template #description="{ row }">
        <div class="tw-line-clamp-2">{{ row.description || '-' }}</div>
      </template>
    </UiTable>
  </div>
</template>

<script setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'admin/galleries'
const apiUrlPath = 'admin/galleries'
const storeName = 'galleries'

const props = defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
