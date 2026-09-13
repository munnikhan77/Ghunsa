<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="$t(`${title}`)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="edit"
    :api-url="apiUrlPath"
  >
    <template #seo_keywords>
      <UiChipInput
        v-model="dStore.formData.seo_keywords"
        label="SEO Keywords"
        :add-button="false"
        :type="'add-unique'"
        :readonly="false"
      />
    </template>
  </CreateForm>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'

import UiChipInput from 'components/common/UiChipInput.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const route = useRoute()
const router = useRouter()

const routePath = 'admin/blogs'
const apiUrlPath = 'admin/blogs'
const title = 'Blog'
const storeName = 'blog'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const getDetail = () => {
  api.get(`/${apiUrlPath}/${route.params.id}`).then((res: any) => {
    if (res?.data?.data) {
      processEdit(res?.data?.data)
    } else {
      console.log('Invalid response format')
    }
  })
}

const processEdit = (data: any) => {
  dStore.formData = {
    ...data,
    categories: (data.categories ?? []).map((category: any) => category.id),
    published_at: data.published_at || null,
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
  getDetail()
})
</script>

