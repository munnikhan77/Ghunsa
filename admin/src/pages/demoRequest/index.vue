<template>
  <UiPermission :permissions="['view-demo-requests']">
    <div class="tw-p-4">
      <UiTable
        :dynamic-store-name="storeName"
        :filter="filters"
        :api-url="apiUrlPath"
        :route-path="routePath"
        :title="$t(findModuleAliasName('Registration Request'))"
        :custom-slots="['name']"
      >
        <template v-slot:name="slotProps">
          <div class="tw-flex tw-items-center tw-gap-1 q-mb-sm">
            <!-- <UiAvatar
            :name="slotProps.row?.photo"
            :size="30"
            :image="slotProps.row?.photo"
            class="P3-M tw-text-primary q-mr-sm"
          /> -->
            {{ slotProps.row?.name }}
          </div>
        </template>
      </UiTable>
    </div>
  </UiPermission>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'
import UiPermission from 'src/components/common/UiPermission.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { findModuleAliasName } from 'src/utils/moduleUtils'
import { onMounted } from 'vue'
// import UiAvatar from 'src/components/common/UiAvatar.vue'

const routePath = 'demo-request'
const apiUrlPath = 'central/demo-request'
const storeName = 'DemoList'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

defineProps({
  filters: {
    default: {}, // for default filtering. when using from another pages
  },
})

onMounted(() => {
  dStore.filters = {
    get_all: true,
  }
})
</script>

<style lang="scss"></style>
