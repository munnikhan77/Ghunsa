<template>
  <div class="tw-p-4 tw-bg-white tw-rounded tw-shadow">
    <UiTable :dynamic-store-name="storeName" :filter="filters" :api-url="apiUrlPath" :route-path="routePath"
      :title="title" />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'modules/modules-groups'
const apiUrlPath = 'central/module-groups'
const title = 'Module Groups'
const storeName = 'module-group'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
