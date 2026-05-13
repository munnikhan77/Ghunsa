<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="findModuleAliasName('Blogs')"
      :customSlots="['description']"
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

const routePath = 'website/blogs'
const apiUrlPath = 'central/blogs'
const storeName = 'blog'

defineProps({
  filters: {
    default: {},
  },
})
</script>

<style lang="scss"></style>
