<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="'Founder'"
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'admin/founders'
const apiUrlPath = 'admin/founders'
const storeName = 'founder'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
