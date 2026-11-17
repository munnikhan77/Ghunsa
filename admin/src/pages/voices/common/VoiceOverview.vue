<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Categories"
      :value="detail?.category_titles || '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Card Type"
      :value="detail?.card_type ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Student Name"
      :value="detail?.student_name ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="School Name"
      :value="detail?.school_name ?? '-'"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Video URL</p>
      <a
        v-if="detail?.video_url"
        :href="detail.video_url"
        target="_blank"
        rel="noopener"
        class="tw-text-blue-500 tw-underline tw-break-all"
      >
        {{ detail.video_url }}
      </a>
      <span v-else>-</span>
    </div>

    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Status"
      :value="detail?.status ? 'Active' : 'Inactive'"
    />

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Thumbnail</p>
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
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'voice'
const apiUrlPath = 'admin/voices'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}
</script>

<style lang="scss" scoped></style>
