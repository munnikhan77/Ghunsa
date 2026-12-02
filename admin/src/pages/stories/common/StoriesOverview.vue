<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Company Name" :value="detail.company_name" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Company Address" :value="detail.company_address" />

      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Content" :value="detail.content" />
      <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Company Logo</p>
        <UiImage :src="detail?.upload?.path" class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer" :ratio="1 / 1"
          v-if="detail?.upload?.path" @click="showLightbox" />
        <div v-else>-</div>
      </div>
    </div>
    <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
    <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />

    <UiLightBox v-model="isLightboxOpen" :medias="[{ path: detail.upload, aggregate_type: 'image' }]" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const apiUrlPath = 'story'
const storeName = 'stories'
const isLightboxOpen = ref(false)

const showLightbox = () => {
  isLightboxOpen.value = true
}

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const detail: any = computed(() => store.detailData)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>
