<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar :tablePermission="{
      refresh_button: true,
      edit_button: detail.edit_button ?? false,
      delete_button: detail.delete_button ?? false,
      back_button: true,
    }" backRoute="ModulesList" @edit="edit" @delete="remove" @refresh="getDetail" :title="detail.name" />

    <UiDetailLayout :loading="isloading">
      <template #left>
        <div class="col-12">
          <div class="tw-text-gray-500">Created By</div>
          <div class="tw-flex tw-gap-2 q-mt-xs tw-items-center">
            <UiAvatar :name="detail?.created_by?.name || detail?.createdBy?.name"
              :image="detail?.created_by?.photo || detail?.createdBy?.photo" :size="20" />
            <UserLabel :user="detail?.created_by || detail?.createdBy" />
          </div>
        </div>
        <UiLabelValueCard class="tw-col-span-4" label="Created At"
          :value="detail?.created_at_parsed || detail?.created_at || '-'" />
        <AddTagCard add-btn :model-type="detail?.module_name" />
      </template>
      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-[16px]">
          <UiTabs v-model="tab" :tabs="tabs" />
          <q-tab-panels animated v-model="tab">
            <q-tab-panel name="overview">
              <ModuleInformationOverview />
            </q-tab-panel>
            <q-tab-panel name="fields">
              <ModuleInformationFields />
            </q-tab-panel>
            <q-tab-panel name="settings">
              <ModuleInformationSettings />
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

import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import AddTagCard from 'src/components/common/AddTagCard.vue'
import UserLabel from 'src/components/common/UserLabel.vue'
import ModuleInformationOverview from './common/ModuleInformationOverview.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const isloading = ref(false)

const routePath = 'modules/list'
const apiUrlPath = 'central/modules-informations'
const storeName = 'module'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any
const tab = ref('overview')

const tabs = [
  {
    label: 'Overview',
    value: 'overview',
  },
  // {
  //   label: 'Settings',
  //   value: 'settings',
  // },
  // {
  //   label: 'Module Fields',
  //   value: 'fields',
  // },

]

const getDetail = () => {
  isloading.value = true
  api
    .get(`/${apiUrlPath}/${route.params.id}`)
    .then((res: any) => {
      detail.value = res.data.data
      store.detailData = res.data.data
      console.log(detail.value);
    })
    .finally(() => {
      isloading.value = false
    })
}

const remove = () => {
  $q.dialog({
    title: 'Confirm',
    message: `<p class="S1 tw-text-neutral-700">Are you sure you want to delete <span class="S1-M tw-text-primary"> ${detail.value?.title ?? detail.value?.name ?? 'module'}</span>?</p>`,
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
