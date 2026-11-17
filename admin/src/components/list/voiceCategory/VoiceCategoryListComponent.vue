<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="('Voice Category')"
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

const routePath = 'admin/voices/categories'
const apiUrlPath = 'admin/voice-categories'
const storeName = 'voicecategory'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
