<template>
  <div class="tw-flex tw-flex-col tw-gap-4">
    <div class="tw-grid tw-grid-cols-12 tw-gap-4">
      <UiLabelValueCard class="tw-col-span-4" label="Name" :value="detail.name ?? '-'" />
      <UiLabelValueCard class="tw-col-span-4" label="Email" :value="detail.email ?? '-'" />

      <div class="tw-flex tw-flex-col tw-col-span-3">
        <div class="tw-text-gray-500 S1">Status</div>
        <div class="tw-pt-2 tw-flex">
          <q-radio
            :model-value="tempStatus"
            :val="1"
            label="Pending"
            @update:model-value="confirmStatusChange"
          />
          <q-radio
            :model-value="tempStatus"
            :val="2"
            label="Seen"
            @update:model-value="confirmStatusChange"
          />
        </div>
      </div>
      <UiLabelValueCard class="tw-col-span-4" label="Mobile" :value="detail.mobile ?? '-'" />
      <!-- <UiLabelValueCard class="tw-col-span-4" label="Message" :value="detail.message ?? '-'" />

      <UiLabelValueCard
        class="tw-col-span-4"
        label="Created On"
        :value="detail?.created_at_parsed ?? '-'"
      /> -->
    </div>
    <div>
      <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
      <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from 'boot/axios'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import { computed, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'

const $q = useQuasar()
const apiUrlPath = 'central/contact-form'
const storeName = 'ContactList'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail: any = computed(() => store.detailData)

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)

const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}

const tempStatus = ref<number | null>(null)

const status = computed({
  get() {
    return detail.value?.status ?? 1
  },
  set(value) {
    detail.value.status = value
  },
})

const confirmStatusChange = (value: 1 | 2) => {
  tempStatus.value = value

  const actionText = value === 1 ? 'Pending' : 'Seen'

  $q.dialog({
    title: 'Confirm Status Change',
    message: `Are you sure you want to switch this user to ${actionText}?`,
    cancel: true,
    persistent: true,
  })
    .onOk(() => {
      handleStatusChange(value)
    })
    .onCancel(() => {
      tempStatus.value = status.value
    })
}

const handleStatusChange = (value: 1 | 2) => {
  api
    .post(
      `central/contact-form/${detail.value?.id}?filters=${JSON.stringify({
        get_all: true,
      })}`,
      {
        ...detail.value,
        status: value,
      },
    )
    .then(() => {
      status.value = value
      tempStatus.value = value
      $q.notify({ type: 'positive', message: 'User status updated successfully.' })
    })
    .catch(() => {
      tempStatus.value = status.value
      $q.notify({ type: 'negative', message: 'Failed to update status.' })
    })
}
watch(
  detail,
  (newDetail) => {
    tempStatus.value = newDetail?.status ?? 0
  },
  { immediate: true },
)
</script>
<style scoped>
:deep(.file-picker-preview) {
  display: none;
}
</style>
