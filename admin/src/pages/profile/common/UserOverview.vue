<template>
  <div class="tw-flex tw-flex-col tw-gap-4">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4">
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Username" :value="detail.username ?? '-'" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Email" :value="detail.email ?? '-'" />
      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Mobile" :value="detail.mobile_no ?? '-'" />

      <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Role" :value="detail.role_parsed ?? '-'" />
    </div>

    <div>
      <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
      <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />
    </div>
  </div>
</template>

<script setup lang="ts">
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'user'
const apiUrlPath = 'users'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>

<style scoped>
:deep(.file-picker-preview) {
  display: none;
}
</style>
