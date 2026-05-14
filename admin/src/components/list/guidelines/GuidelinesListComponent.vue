<template>
  <div class="tw-p-6">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="title"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'guidelines'
const apiUrlPath = 'central/guidelines'
const title = 'Guidelines'
const storeName = 'guidelines'

defineProps({
  filters: {
    default: {}, // for default filtering. when using from another pages
  },
})
</script>

<style lang="scss"></style>
