<template>
  <div class="tw-p-2">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: false,
        delete_button: false,
        back_button: true,
        show_print: false,
      }"
      backRoute="ContactList"
      @refresh="getDetail"
      :title="detail?.name"
    >
      <!-- <template #actions-right></template> -->
    </UiAccountPageNavbar>

    <UiDetailLayout :loading="isloading">
      <template #left>
        <!-- <div class="row q-row tw-space-y-3">
          <div class="col-12">
            <div class="tw-text-gray-500">Name</div>
            <div>{{ detail?.name ?? '-' }}</div>
          </div>
        </div> -->

        <div class="col-12">
          <div
            class="tw-py-2 tw-flex tw-flex-col tw-gap-1 tw-border-b-[0.65px] tw-border-solid tw-border-neutral-100"
          >
            <!-- <MediaSection
              add-btn
              :model-type="detail?.module_name"
              :tag="'upload_mstbrand'"
              :featured-tag="'profile_pic'"
              :multiple="false"
              label="Add Profile Picture"
            /> -->
          </div>
        </div>

        <div class="tw-col-span-12">
          <AddTagCard add-btn :model-type="detail?.module_name" />
        </div>
      </template>

      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-[16px]">
          <UiTabs v-model="tab" :tabs="tabs.filter((tab) => tab.show)" :routeTab="true" />
          <ContactOverview />
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { api } from 'boot/axios'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
// import MediaSection from 'src/components/common/MediaSection.vue'
import AddTagCard from 'src/components/common/AddTagCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import ContactOverview from './ContactOverview.vue'

const route = useRoute()

// const routePath = 'contact-form'
const apiUrlPath = 'central/contact-form'
const storeName = 'ContactList'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any
const isloading = ref(false)
const tab = ref('overview')

interface Tab {
  value: string
  label: string
  to: string | { name: string }
  show?: boolean
}
const tabs = computed<Tab[]>(() => [
  { value: 'overview', label: 'Overview', to: { name: 'ContactOverview' }, show: true },
])

const getDetail = () => {
  isloading.value = true
  api
    .get(`/${apiUrlPath}/${route.params.id}?filters=${JSON.stringify({ get_all: true })}`)
    .then((res: any) => {
      detail.value = res.data.data
      store.detailData = res.data.data
    })
    .finally(() => (isloading.value = false))
}

onMounted(() => {
  getDetail()
})
</script>
