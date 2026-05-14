<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: detail.edit_button ?? false,
        delete_button: detail.delete_button ?? false,
        back_button: true,
      }"
      backRoute="TestimonialList"
      @edit="edit"
      @delete="remove"
      @refresh="getDetail"
      :title="findModuleAliasName('TESTIMONIALS')"
    />

    <UiDetailLayout :loading="isloading">
      <template #left>
        <div class="row q-row">
          <div class="col-12">
            <div class="tw-text-gray-500">Created By</div>
            <div class="tw-flex tw-gap-2 q-mt-xs tw-items-center">
              <UiAvatar :image="detail?.created_by?.photo" :size="20" />
              <UserLabel :user="detail.created_by" />
            </div>
            <UiLabelValueCard
              class="tw-col-span-4"
              label="Created At"
              :value="detail?.created_at ?? '-'"
            />
          </div>
        </div>
        <div class="tw-col-span-12">
          <AddTagCard add-btn :model-type="detail?.module_name" />
        </div>
      </template>
      <template #right>
        <div>
          <UiTabs route-tab v-model="tab" :tabs="tabs" />
          <router-view></router-view>
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script lang="ts" setup>
import { useQuasar } from 'quasar'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { api } from 'boot/axios'

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import UserLabel from 'src/components/common/UserLabel.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { findModuleAliasName } from 'src/utils/moduleUtils'
import AddTagCard from 'src/components/common/AddTagCard.vue'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const isloading = ref(false)

const routePath = 'website/testimonials'
const apiUrlPath = 'central/testimonials'
const storeName = 'testimonial'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any
const tab = ref('overview')

const tabs = [
  {
    label: 'Overview',
    value: 'overview',
    to: { name: 'TestimonialOverview' },
  },
]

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
    message: `<p class="S1 tw-text-neutral-700">Are you sure you want to delete <span class="S1-M tw-text-primary"> ${detail.value?.title ?? detail.value?.name ?? 'testimonial'}</span>?</p>`,
    html: true,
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

onMounted(() => {
  getDetail()
})
</script>
