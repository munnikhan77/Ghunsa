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
    form-type="add"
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
import { useRouter } from 'vue-router'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import UiChipInput from 'components/common/UiChipInput.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'

const router = useRouter()

const routePath = 'admin/galleries'
const apiUrlPath = 'admin/galleries'
const title = 'Add Album'
const storeName = 'galleries'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})
</script>
