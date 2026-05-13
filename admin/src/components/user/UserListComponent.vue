<template>
  <div class="tw-p-2">
    <div
      v-if="tenantInfo?.user_limit_reached"
      class="tw-mb-4 tw-bg-yellow-100 tw-border-l-4 tw-border-yellow-500 tw-text-yellow-700 tw-p-4"
    >
      <p class="tw-font-bold">Warning!</p>
      <p>
        You've reached the maximum number of users allowed. To add more users, upgrade your
        subscription or consult your system administrator.
      </p>
    </div>

    <UiTable
      :dynamic-store-name="storeName"
      :filter="filters"
      :api-url="apiUrlPath"
      :route-path="routePath"
      :title="$t(findModuleAliasName('Users'))"
      :custom-slots="['name']"
      :disable_export_button="true"
    >
      <template v-slot:name="slotProps">
        <div class="tw-flex tw-items-center tw-gap-1 q-mb-sm">
          <UiAvatar
            :name="slotProps.row?.photo"
            :size="30"
            :image="slotProps.row?.photo"
            class="P3-M tw-text-primary q-mr-sm"
          />
          {{ slotProps.row?.name }}
        </div>
        <div class="tw-flex tw-gap-1 tw-items-center">
          <AssignChip v-for="(d, index) in slotProps.row?.tags" :key="index" :data="d" />
        </div>
      </template>
    </UiTable>
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

import { storeToRefs } from 'pinia'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { findModuleAliasName } from 'src/utils/moduleUtils'
import { useAuthStore } from 'src/stores/auth/authStore'
import { onMounted } from 'vue'
import UiAvatar from '../common/UiAvatar.vue'
import AssignChip from '../common/AssignChip.vue'

const routePath = 'profile/user'
const apiUrlPath = 'central/users'
const storeName = 'user'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const { tenantInfo } = storeToRefs(useAuthStore())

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
