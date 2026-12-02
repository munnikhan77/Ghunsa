<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Name" :value="detail?.name ?? '-'" />
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Name (Nepali)" :value="detail?.name_ne ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Designation"
      :value="detail?.designation ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Designation (Nepali)"
      :value="detail?.designation_ne ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Section Title"
      :value="detail?.section_title ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Section Title (Nepali)"
      :value="detail?.section_title_ne ?? '-'"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12">
      <p class="tw-text-gray-500">Quote / Description</p>
      <p class="tw-whitespace-pre-line">{{ detail?.quote || '-' }}</p>
    </div>

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12">
      <p class="tw-text-gray-500">Quote / Description (Nepali)</p>
      <p class="tw-whitespace-pre-line">{{ detail?.quote_ne || '-' }}</p>
    </div>

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Link</p>
      <a
        v-if="detail?.link"
        :href="detail.link"
        target="_blank"
        rel="noopener"
        class="tw-text-blue-500 tw-underline tw-break-all"
      >
        {{ detail.link }}
      </a>
      <span v-else>-</span>
    </div>

    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Order" :value="detail?.sort_order ?? '-'" />

    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Status"
      :value="detail?.status ? 'Active' : 'Inactive'"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Photo</p>
      <img
        v-if="detail?.upload?.path"
        :src="detail.upload.path"
        class="tw-h-32 tw-w-32 tw-object-cover tw-border tw-rounded"
      />
      <span v-else>-</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed } from 'vue'

const storeName = 'founder'
const apiUrlPath = 'admin/founders'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = computed(() => store.detailData as any)
</script>
