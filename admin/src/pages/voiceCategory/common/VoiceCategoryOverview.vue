<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Title" :value="detail?.title ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Title (Nepali)"
      :value="detail?.title_ne ?? '-'"
    />
    <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Slug" :value="detail?.slug ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Order"
      :value="detail?.sort_order ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Status"
      :value="detail?.status ? 'Active' : 'Inactive'"
    />
    <UiLabelValueCard
      class="tw-col-span-12"
      label="Short Description"
      :value="detail?.short_description ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12"
      label="Short Description (Nepali)"
      :value="detail?.short_description_ne ?? '-'"
    />
  </div>
</template>

<script lang="ts" setup>
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed } from 'vue'

const storeName = 'voiceCategory'
const apiUrlPath = 'admin/voice-categories'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)
</script>

<style lang="scss" scoped></style>
