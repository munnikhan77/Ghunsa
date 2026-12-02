<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Name" :value="detail.name" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Subtitle" :value="detail.subtitle" />
      <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
        <p class="tw-text-gray-500">Image</p>
        <div @click="showImageLightbox" v-if="detail?.upload?.path">
          <UiImage
            :src="detail?.upload?.path"
            class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
            :ratio="1 / 1"
          />
        </div>
        <div v-else>-</div>
      </div>

      <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
        <p class="tw-text-gray-500">Company Logo</p>
        <div
          @click="showCompanyImageLightbox"
          v-if="detail?.upload_multiple?.length && detail.upload_multiple[0].path"
        >
          <UiImage
            :src="detail?.upload_multiple[0]?.path"
            class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
            :ratio="1 / 1"
          />
        </div>
        <div v-else>-</div>
      </div>

      <div class="tw-col-span-12 md:tw-col-span-6">
        <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
          <div class="tw-text-gray-500">Content</div>
          <div v-html="detail?.content"></div>
        </div>
      </div>
    </div>
    <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
    <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />

    <UiLightBox
      v-model="isImageLightboxOpen"
      :medias="[{ path: detail?.upload?.path, aggregate_type: 'image' }]"
    />

    <UiLightBox
      v-if="detail?.upload_multiple?.length && detail.upload_multiple[0].path"
      v-model="isCompanyImageLightboxOpen"
      :medias="[{ path: detail?.upload_multiple[0]?.path, aggregate_type: 'image' }]"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import UiLightBox from 'src/components/common/UiLightBox.vue'

const apiUrlPath = '/testimonials'
const storeName = 'testimonial'

const isImageLightboxOpen = ref(false)
const isCompanyImageLightboxOpen = ref(false)

const showImageLightbox = () => {
  isImageLightboxOpen.value = true
}

const showCompanyImageLightbox = () => {
  isCompanyImageLightboxOpen.value = true
}

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const detail: any = computed(() => store.detailData)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>
