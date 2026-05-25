<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="findModuleAliasName('events')"
      :customSlots="['description']"
      :showTableFilter="false"
    >
      <template #description="{ row }">
        <div v-html="row.description" class="tw-line-clamp-2"></div>
      </template>
    </UiTable>
  </div>
</template>

<script setup>
import UiTable from "sociair-quasar-crud/src/templates/UiTable.vue";
import { findModuleAliasName } from 'src/utils/moduleUtils';

const routePath = "admin/events";
const apiUrlPath = "admin/events";
const title = "Events";
const storeName = "events";

const props = defineProps({
  filters: {
    default: {}, 
  },
});
</script>

<style lang="scss"></style>
