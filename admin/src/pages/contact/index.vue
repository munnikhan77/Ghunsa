<template>
  <UiPermission :permissions="['view-contact-requests']">
    <div class="tw-p-4">
      <UiTable
        :dynamic-store-name="storeName"
        :filter="filters"
        :api-url="apiUrlPath"
        :route-path="routePath"
        :title="$t(findModuleAliasName('Contact Form'))"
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
// import UiAvatar from 'src/components/common/UiAvatar.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { findModuleAliasName } from 'src/utils/moduleUtils'
import { onMounted } from 'vue'

const routePath = 'contact-form'
const apiUrlPath = 'central/contact-form'
const storeName = 'ContactList'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

defineProps({
  filters: {
    default: {}, // default filter from another page
  },
})

onMounted(() => {
  dStore.filters = {
    get_all: true,
  }
})
</script>

<style lang="scss"></style>
