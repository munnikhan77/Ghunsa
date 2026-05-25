<template>
  <div class="tw-p-6">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="findModuleAliasName('Inquiry')"
      :showTableFilter="false"
    />
  </div>
</template>

<script lang="ts" setup>
import UiTable from "sociair-quasar-crud/src/templates/UiTable.vue";
import { findModuleAliasName } from "src/utils/moduleUtils";

const routePath = "admin/inquiries";
const apiUrlPath = "admin/inquiries";
const title = "Inquiry";
const storeName = "inquiries";

defineProps({
  filters: {
    default: {}, 
  },
});
</script>

<style lang="scss"></style>
