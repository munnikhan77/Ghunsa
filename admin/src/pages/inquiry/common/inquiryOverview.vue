<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Full Name"
      :value="detail?.full_name ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Email"
      :value="detail?.email ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Phone Number"
      :value="detail?.phone_number ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Status"
      :value="detail?.status === 1 ? 'Active' : 'Inactive'"
    />
  </div>

  <div class="tw-flex tw-flex-col tw-gap-1">
    <div class="S1 tw-text-gray-400">Description</div>
    <div v-html="detail?.description ?? '-'"></div>
  </div>

</template>

<script lang="ts" setup>
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'inquiry'
const apiUrlPath = 'admin/inquiries'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>

<style lang="scss" scoped></style>
