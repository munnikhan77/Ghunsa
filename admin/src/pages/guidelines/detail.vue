<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: detail.edit_button ?? false,
        delete_button: detail.delete_button ?? false,
        back_button: true,
      }"
      @edit="edit"
      @delete="remove"
      @refresh="getDetail"
      :title="detail?.title || title"
    />

    <UiDetailLayout :loading="isloading">
      <template #left>
        <div class="col-12">
          <div class="tw-text-gray-500">Created By</div>
          <div class="tw-flex tw-gap-2 q-mt-xs tw-items-center">
            <UiAvatar
              :name="detail?.created_by?.name || detail?.createdBy?.name"
              :image="detail?.created_by?.photo || detail?.createdBy?.photo"
              :size="20"
            />
            <UserLabel :user="detail?.created_by || detail?.createdBy" />
          </div>
        </div>
        <UiLabelValueCard
          class="tw-col-span-4"
          label="Created At"
          :value="detail?.created_at_parsed || detail?.created_at || '-'"
        />
        <AddTagCard add-btn :model-type="detail?.module_name" />
      </template>
      <template #right>
        <div>
          <UiTabs v-model="tab" :tabs="tabs" />
          <q-tab-panels animated v-model="tab">
            <q-tab-panel name="overview">
              <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
                <UiLabelValueCard class="tw-col-span-4" label="Title" :value="detail.title" />
                <UiLabelValueCard class="tw-col-span-4" label="Type" :value="detail.type" />
                <UiLabelValueCard
                  class="tw-col-span-4"
                  label="Description"
                  :value="detail.description"
                />
                <UiLabelValueCard
                  class="tw-col-span-4"
                  label="Display Order"
                  :value="detail.display_order"
                />
              </div>
              <div class="tw-flex tw-flex-col tw-py-3 tw-gap-1 tw-col-span-4">
                <p class="tw-text-gray-500">Image</p>
                <div v-if="detail?.upload?.path">
                  <UiImage
                    :src="detail?.upload?.path"
                    class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
                    :ratio="1 / 1"
                  />
                </div>
                <div v-else>-</div>
              </div>
            </q-tab-panel>
          </q-tab-panels>
          <ActivityComments :model-type="detail?.module_name" @refresh="refreshTimeline" />
          <ActivityTimeline ref="activityTimelineRef" :model-type="detail?.module_name" />
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

import { api } from 'boot/axios'

import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UserLabel from 'src/components/common/UserLabel.vue'
import AddTagCard from 'src/components/common/AddTagCard.vue'
import ActivityComments from 'src/components/common/ActivityComments.vue'
import ActivityTimeline from 'src/components/common/ActivityTimeline.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const isloading = ref(false)

const routePath = 'guidelines'
const apiUrlPath = 'central/guidelines'
const title = 'Guidelines'
const storeName = 'guidelines'

const detail = ref({}) as any
const tab = ref('overview')

const tabs = [
  {
    label: 'Overview',
    value: 'overview',
  },
]

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const getDetail = () => {
  isloading.value = true
  api
    .get(`/${apiUrlPath}/${route.params.id}`)
    .then((res: any) => {
      detail.value = res.data.data
      store.detailData = res.data.data
    })
    .finally(() => {
      isloading.value = false
    })
}

const remove = () => {
  $q.dialog({
    title: 'Confirm',
    message: 'Are you sure?',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    api
      .post(`/${apiUrlPath}/delete`, {
        delete_rows: [route.params.id],
      })
      .then(() => {
        router.push(`/${routePath}`)
      })
  })
}

const edit = () => {
  router.push(`/${routePath}/${route.params.id}/edit`)
}

const activityTimelineRef = ref<InstanceType<typeof ActivityTimeline> | null>(null)
const refreshTimeline = () => {
  activityTimelineRef.value?.getActivityTimeline()
}

onMounted(() => {
  getDetail()
})
</script>
