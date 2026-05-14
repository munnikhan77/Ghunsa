<template>
    <div class="tw-p-4">
      <UiTable
        :dynamic-store-name="storeName"
        :filter="filters"
        :api-url="apiUrlPath"
        :route-path="routePath"
        :title="findModuleAliasName('Faqs')"
        :customSlots="['content']"
      >
        <template #content="{ row }">
          <div v-html="row?.content" class="tw-line-clamp-2"></div>
        </template>
      </UiTable>
    </div>
  </template>

  <script lang="ts" setup>
  import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'
  import { findModuleAliasName } from 'src/utils/moduleUtils'

  const routePath = 'website/faqs'
  const apiUrlPath = 'central/faqs'
  const storeName = 'faq'

  defineProps({
    filters: {
      default: {},
    },
  })
  </script>

  <style lang="scss"></style>
