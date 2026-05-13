<template>
  <div class="tw-grid tw-grid-cols-12 tw-gap-4">
    <UiLabelValueCard class="tw-col-span-4" label="Alias" :value="detail.alias ?? '-'" />

    <div class="tw-flex tw-flex-col tw-col-span-4">
      <div class="tw-text-gray-500 S1">Status</div>
      <div class="tw-pt-2 tw-flex">
        <q-radio
          v-model="status"
          :val="0"
          label="Inactive"
          @click="handleStatusChange(status as 0 | 1)"
        />
        <q-radio
          v-model="status"
          :val="1"
          label="Active"
          @click="handleStatusChange(status as 0 | 1)"
        />
      </div>
    </div>
    <UiLabelValueCard class="tw-col-span-4" label="Enabled" :value="detail.is_enabled ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-4"
      label="Pipeline"
      :value="detail.primary_crm_pipeline?.name ?? '-'"
    />
    <UiLabelValueCard
      class="tw-col-span-4"
      label="Pipeline Stage"
      :value="detail.primary_pipeline_stage?.display_name ?? '-'"
    />
    <UiLabelValueCard class="tw-col-span-4" label="Module" :value="detail.module_id ?? '-'" />
    <UiLabelValueCard
      class="tw-col-span-4"
      label="Module Type"
      :value="detail.module_type ?? '-'"
    />
  </div>
  <div class="row q-row q-col-gutter-md q-mt-sm">
    <div class="col-12">
      <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
      <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { api } from 'src/boot/axios'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, ref } from 'vue'

const storeName = 'module'
const apiUrlPath = 'central/modules-information'
const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}

const status = computed({
  get() {
    return detail?.value?.status ?? 0
  },
  set(value) {
    detail.value.status = value
  },
})

const handleStatusChange = (value: 0 | 1) => {
  api
    .post(
      `${apiUrlPath}/${detail?.value?.id}?filters=${JSON.stringify({
        get_all: true,
      })}`,
      {
        ...detail?.value,
        type: String(detail?.value?.type),
        status: value,
      },
    )
    .then(() => {
      detail.value = {
        ...detail?.value,
        status: value,
      }
    })
    .catch((error) => {
      console.error(error)
    })
}
</script>

<style lang="scss" scoped></style>
