<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-4" label="Name" :value="detail.name" />

      <!-- <UiLabelValueCard class="tw-col-span-4" label="Content" :value="detail.content" /> -->
      <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
        <p class="tw-text-gray-500">Image</p>
        <UiImage :src="detail?.upload?.path" class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer" :ratio="1 / 1"
          v-if="detail?.upload?.path" @click="showLightbox" />
        <div v-else>-</div>
      </div>
      <!-- <div class="tw-col-span-12">
        <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1">
          <div class="tw-text-gray-500">Content</div>
          <div v-html="detail?.content"></div>
        </div>
      </div> -->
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

const apiUrlPath = 'central/clients'
const storeName = 'client'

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
