<template>
  <div class="tw-p-6">
    <UiTable :dynamic-store-name="storeName" :filter="filters" :api-url="apiUrlPath" :route-path="routePath"
      :title="title" />
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'subscriptions'
const apiUrlPath = 'central/subscriptions'
const title = 'Subscription'
const storeName = 'subscription'

defineProps({
  filters: {
    default: {}, // for default filtering. when using from another pages
  },
})
</script>
