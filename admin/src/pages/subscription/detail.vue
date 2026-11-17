<template>
  <div class="tw-p-4 tw-bg-white tw-rounded tw-shadow">
    <UiAccountPageNavbar backRoute="SubscriptionsList" :tablePermission="{
      refresh_button: true,
      edit_button: detail.is_editable ?? false,
      delete_button: detail.is_editable ?? false,
      back_button: true,
    }" @edit="edit" @delete="remove" @refresh="getDetail" :title="detail?.name || title" />

    <div v-if="isLoading" class="tw-p-6 tw-text-sm tw-text-gray-500">Loading...</div>
    <div v-else-if="!detail || Object.keys(detail).length === 0" class="tw-p-6 tw-text-sm tw-text-gray-500">No data
      found.</div>
    <UiDetailLayout v-else :loading="isLoading">
      <template #left>
        <div class="col-12">
          <div class="tw-text-gray-500">Created By</div>
          <div class="tw-flex tw-gap-2 q-mt-xs tw-items-center">
            <UiAvatar :name="detail?.created_by?.name || detail?.createdBy?.name"
              :image="detail?.created_by?.photo || detail?.createdBy?.photo" :size="20" />
            <UserLabel :user="detail?.created_by || detail?.createdBy" />
          </div>
        </div>
        <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Created At"
          :value="detail?.created_at_parsed || detail?.created_at || '-'" />
        <AddTagCard add-btn :model-type="detail?.module_name" />
      </template>
      <template #right>
        <div>
          <UiTabs v-model="tab" :tabs="tabs" />
          <q-tab-panels animated v-model="tab">
            <q-tab-panel name="overview">
              <div class="tw-grid tw-grid-cols-12 tw-gap-4 tw-mt-4">
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Name" :value="detail.name" />
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Price" :value="'Rs. ' + detail.price" />
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Status" :value="detail.status ? 'Active' : 'Inactive'" />
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Is Free" :value="detail.is_free ? 'Yes' : 'No'" />
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Is Public" :value="detail.is_public ? 'Yes' : 'No'" />
                <UiLabelValueCard class="tw-col-span-12 sm:tw-col-span-6 lg:tw-col-span-4" label="Created At" :value="detail.created_at" />
                <UiLabelValueCard class="tw-col-span-12" label="Description" :value="detail.description" />
              </div>
            </q-tab-panel>
          </q-tab-panels>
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

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const apiUrlPath = 'subscriptions'
const title = 'Subscription'
const detail = ref({}) as any
const isLoading = ref(false)
const tab = ref('overview')

const tabs = [
  {
    label: 'Overview',
    value: 'overview',
  },
]

const getDetail = () => {
  isLoading.value = true
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    detail.value = res.data.data
  }).finally(() => {
    isLoading.value = false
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
        router.push({ name: 'SubscriptionsList' })
      })
  })
}

const edit = () => {
  router.push({ name: 'SubscriptionsEdit', params: { id: route.params.id } })
}

onMounted(() => {
  getDetail()
})
</script>
