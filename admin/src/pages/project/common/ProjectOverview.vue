<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Short Description"
      :value="detail?.short_description"
    />
    <div class="tw-flex tw-flex-col tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4 tw-py-3 tw-gap-1">
  <div class="tw-text-gray-500">Category</div>
  <div class="tw-text-gray-800">
    <span
      v-if="detail?.category?.id"
      class="tw-text-blue-500 tw-underline tw-cursor-pointer"
      @click="handleOpenInNewTab('BlogCategoryOverview', detail.category.id)"
    >
      {{ detail.category.name ?? '-' }} 
    </span>
    <span v-else>-</span>
  </div>
</div>

    <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4">
      <p class="tw-text-gray-500">Image</p>
      <div class="tw-flex tw-gap-2" v-if="detail.upload_multiple?.length > 0">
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

    <UiLabelValueCard
    v-if="detail?.start_date_parsed"
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Start Date"
      :value="detail?.start_date_parsed ?? '-'"
    />
    <UiLabelValueCard
    v-if  ="detail?.end_date_parsed"
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="End Date"
      :value="detail?.end_date_parsed ?? '-'"
    />

      <UiLabelValueCard
      class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4"
      label="Read Time"
      :value="detail?.read_time ?? '-'"
    />


    <UiLightBox v-model="isLightboxOpen" :medias="detail.upload_multiple" :index="lightBoxIndex" />
  </div>

  <div class="tw-flex tw-flex-col tw-gap-1">
    <div class="S1 tw-text-gray-400">Description</div>
    <div v-html="detail?.description ?? '-'"></div>
  </div>

  <div>
  </div>
</template>

<script lang="ts" setup>
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { openLinkInNewTab } from 'src/utils/browserUtils'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const storeName = 'project'
const apiUrlPath = 'admin/projects'

const router = useRouter()

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const isLightboxOpen = ref(false)
const lightBoxIndex = ref(0)
const showLightbox = (index: number) => {
  lightBoxIndex.value = index
  isLightboxOpen.value = true
}

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}

const handleOpenInNewTab = (routeName: string, id: number) => {
  const url = router.resolve({
    name: routeName,
    params: { id: id },
  }).href

  openLinkInNewTab(url)
}
</script>

<style lang="scss" scoped></style>
