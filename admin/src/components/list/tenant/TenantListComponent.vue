<template>
  <div class="tw-p-4">
    <UiTable :dynamic-store-name="storeName" :filter="filters" :api-url="apiUrlPath" :route-path="routePath"
      :title="title" :custom-slots="['subscription']">


      <template #subscription="{ row }">
        <div class="column">
          <span>{{ row?.subscription?.subscription?.name ?? '-' }}</span>
          <template v-if="row?.subscription">
            <q-badge v-if="row?.subscription?.status" class="q-mt-xs self-start" label="Active" :style="{
              backgroundColor: '#DCFCE7',
              color: '#166534',
              border: '1px solid #86EFAC',
            }" />
            <q-badge v-else class="q-mt-xs self-start" label="Expired" :style="{
              backgroundColor: '#FEE2E2',
              color: '#991B1B',
              border: '1px solid #FCA5A5',
            }" />
          </template>
          <q-badge v-else class="q-mt-xs self-start" label="Not Subscribed" :style="{
            backgroundColor: '#FEE2E2',
            color: '#991B1B',
            border: '1px solid #FCA5A5',
          }" />
        </div>
      </template>


    </UiTable>
  </div>
</template>

<script lang="ts" setup>
import UiTable from 'sociair-quasar-crud/src/templates/UiTable.vue'

const routePath = 'tenant'
const apiUrlPath = 'central/tenants'
const title = 'Tenant'
const storeName = 'tenant'

defineProps({
  filters: {
    default: {}, // for default filtering. when using from another pages
  },
})
</script>

<style lang="scss"></style>
