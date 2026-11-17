<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Key" :value="detail?.key ?? '-'" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Group" :value="detail?.group_name ?? '-'" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Type" :value="detail?.type ?? '-'" />

      <div v-if="detail?.type === 'image'" class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
        <p class="tw-text-gray-500">Image</p>
        <UiImage
          v-if="detail?.media_path"
          :src="detail.media_path"
          class="tw-w-[120px] tw-rounded-sm"
          :ratio="1 / 1"
        />
        <div v-else>-</div>
      </div>
      <UiLabelValueCard v-else class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Value" :value="detail?.value ?? '-'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const apiUrlPath = 'admin/settings'
const storeName = 'setting'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)
</script>
