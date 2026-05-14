<template>
  <div class="tw-p-2">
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
    <template v-if="user.is_owner === 1">
      <div class="tw-mb-2">
        <UiFormLabel label="Is Owner" />
      </div>
      <q-toggle
        v-model="dStore.formData.is_owner"
        label="Is Owner"
        :true-value="1"
        :false-value="0"
      />
    </template>
  </CreateForm>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { onMounted, watch } from 'vue'
import { api } from 'boot/axios'
import { useRoute, useRouter } from 'vue-router'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import { useAuthStore } from 'src/stores/auth/authStore'

const { user } = storeToRefs(useAuthStore())

const route = useRoute()
const router = useRouter()

const routePath = 'profile/user'
const apiUrlPath = 'central/users'
const title = 'Edit User'
const storeName = 'user'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const getDetail = () => {
  api
    .get(
      `/${apiUrlPath}/${route.params.id}?filters=${JSON.stringify({
        get_all: true,
      })}`,
    )
    .then((res: any) => {
      if (res?.data?.data) {
        processEdit(res?.data?.data)
      } else {
        console.log('Invalid response format')
      }
    })
}

const processEdit = (data: any) => {
  dStore.formData = data
}

const goBack = () => {
  router.back()
}

watch(
  () => dStore.formData.username,
  (username) => {
    setTimeout(() => {
      const cleaned = username?.replace(/\s+/g, '').trim()
      if (cleaned !== username) {
        dStore.formData.username = cleaned
      }
    }, 0)
  },
) // Set timeout because vue does not immediately update dom field until next reactivity cycle

onMounted(() => {
  dStore.formData = {}
  dStore.formData.is_owner = 0
  getDetail()
})
</script>
