<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Album Title (Nepali)"
      :value="detail?.title_ne ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Date"
      :value="detail?.event_date_parsed ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Photos"
      :value="String(detail?.photo_count ?? 0)"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Cover Image</p>
      <UiImage
        v-if="detail?.upload?.path"
        :src="detail.upload.path"
        class="tw-w-[62px] tw-rounded-sm"
        :ratio="1 / 1"
      />
      <div v-else>-</div>
    </div>

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12">
      <p class="tw-text-gray-500">Album Photos</p>
      <div class="tw-flex tw-flex-wrap tw-gap-2" v-if="detail.upload_multiple?.length > 0">
        <UiImage
          v-for="(upload, index) in detail.upload_multiple"
          @click="showLightbox(index)"
          :key="index"
          :src="upload.path"
          class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
          :ratio="1 / 1"
        />
      </div>
      <div v-else>-</div>
    </div>

    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="SEO Title"
      :value="detail.seo_title ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="SEO Description"
      :value="detail.seo_description ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="SEO Keywords"
      :value="detail?.seo_keywords?.map((attr: any) => attr).join(', ') ?? '-'"
    />

    <UiLightBox v-model="isLightboxOpen" :medias="detail.upload_multiple" :index="lightBoxIndex" />
  </div>

  <div class="tw-flex tw-flex-col tw-gap-1">
    <div class="S1 tw-text-gray-400">Description</div>
    <div>{{ detail?.description ?? '-' }}</div>
  </div>

  <div class="tw-flex tw-flex-col tw-gap-1 tw-mt-4">
    <div class="S1 tw-text-gray-400">Description (Nepali)</div>
    <div>{{ detail?.description_ne ?? '-' }}</div>
  </div>
</template>

<script lang="ts" setup>
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'gallery'
const apiUrlPath = 'admin/galleries'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const isLightboxOpen = ref(false)
const lightBoxIndex = ref(0)
const showLightbox = (index: number) => {
  lightBoxIndex.value = index
  isLightboxOpen.value = true
}

const detail: any = computed(() => store.detailData)
</script>

<style lang="scss" scoped></style>
