<template>
  <div class="tw-p-4">
    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routepath"
      :title="findModuleAliasName('projects')"
      :showTableFilter="false"
    >
      <template> </template>
    </UiTable>
  </div>
</template>

<script setup lang="ts">
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue';
import { findModuleAliasName } from 'src/utils/moduleUtils';

const apiUrlPath = 'admin/projects';
const routepath = 'admin/projects';
const storeName = 'project';

defineProps({
  filters: {
    default: {},
  },
});
</script>

<style lang="scss"></style>
