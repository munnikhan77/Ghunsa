<template>
  <div class="tw-flex tw-flex-col tw-gap-6">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Question" :value="detail.question" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Answer" :value="detail.answer" />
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
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const apiUrlPath = 'faqs'
const storeName = 'faq'
const isLightboxOpen = ref(false)
const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()
const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)
const detail: any = computed(() => store.detailData)
const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>
