<template>
  <div class="tw-p-2">
    <UiAccountPageNavbar
      :tablePermission="{
        refresh_button: true,
        edit_button: detail.edit_button ?? false,
        delete_button: detail.delete_button ?? false,
        back_button: true,
      }"
      backRoute="UserList"
      @edit="edit"
      @delete="remove"
      @refresh="getDetail"
      :title="detail?.name"
    >
      <template #actions-right>
        <UiIconButton
          v-if="detail.email_verified_at && detail.status === 1"
          :dense="true"
          :button-size="40"
          :huge-icon="ResetPasswordIcon"
          :icon-size="20"
          icon-color="primary"
          tooltip="Request Password Reset"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="handleRequestPasswordReset"
          :loading="isForgotLoading"
          :disable="isForgotLoading"
        />
        <UiIconButton
          v-if="!detail.email_verified_at && detail.status === 0"
          :dense="true"
          :button-size="40"
          :huge-icon="SentIcon"
          :icon-size="20"
          icon-color="primary"
          tooltip="Resend Invitation"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="handleResendInvitation"
          :loading="isForgotLoading"
          :disable="isForgotLoading"
        />
        <q-btn
          v-if="
            checkIfHasPermissions(['view-hris-employees']) &&
            checkIfModuleEnabled('HRIS_EMPLOYEE') &&
            !detail.employee
          "
          color="primary"
          label="Convert to Employee"
          :to="`/hr/employee/convert-to-employee?user_id=${route.params.id}`"
        />
      </template>
    </UiAccountPageNavbar>

    <UiDetailLayout>
      <template #left>
        <!-- <UiAvatar :image="detail?.photo" :size="40" /> -->
        <div class="col-12">
          <UiLabelValueCard
            class="tw-col-span-4"
            label="Created On"
            :value="detail?.created_at_parsed ?? '-'"
          />
          <div class="tw-col-span-6" v-if="detail?.created_by">
            <div class="tw-text-gray-500">Created By</div>
            <div v-if="detail?.created_by" class="tw-flex tw-gap-2 q-m-xs tw-items-center">
              <UiAvatar :image="detail?.created_by?.photo" :size="20" />
              <UserLabel :user="detail.created_by" />
            </div>
            <div v-else>-</div>
          </div>
          <div class="tw-col-span-12">
            <AddTagCard add-btn :model-type="detail?.module_name" />
          </div>
        </div>
      </template>
      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-[16px]">
          <UiTabs v-model="tab" :tabs="tabs.filter((tab) => tab.show)" :routeTab="true" />
          <router-view></router-view>
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script lang="ts" setup>
import { api } from 'src/boot/axios'
import { useQuasar } from 'quasar'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import {
  checkIfHasPermissions,
  checkIfModuleEnabled,
  findModuleAliasName,
} from 'src/utils/moduleUtils'

import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import AddTagCard from 'src/components/common/AddTagCard.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore } from 'src/stores/auth/authStore'

import { ResetPasswordIcon, SentIcon } from '@hugeicons-pro/core-stroke-standard'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UserLabel from 'src/components/common/UserLabel.vue'
// import UiAvatar from 'src/components/common/UiAvatar.vue'
// import AddProfileCard from 'src/components/common/AddProfileCard.vue'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { forgotPasswordRequest, resendInvitation } = useAuthStore()

const routePath = 'profile/user'
const apiUrlPath = 'central/users'
const isloading = ref(false)

const storeName = 'user'
const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const store = dynamicStore()

const detail = ref({}) as any
const tab = ref('overview')

const isResending = ref(false)

interface Tab {
  value: string
  label: string
  to: string | { name: string }
  show?: boolean
  quantity?: number
}

interface UserCounts {
  call_count: number
  message_count: number
  comment_count: number
  ticket_count: number
  deal_count: number
  task_count: number
}

const userCounts = ref<UserCounts>({} as UserCounts)

const tabs = computed<Tab[]>(() => [
  { value: 'overview', label: 'Overview', to: { name: 'UserOverview' }, show: true },

  {
    value: 'comments',
    label: findModuleAliasName('COMMENT'),
    to: { name: 'UserComments' },
    show: checkIfModuleEnabled('COMMENT'),
    quantity: userCounts?.value?.comment_count,
  },
])

const getDetail = () => {
  isloading.value = true
  api
    .get(
      `/${apiUrlPath}/${route.params.id}?filters=${JSON.stringify({
        get_all: true,
      })}`,
    )
    .then((res: any) => {
      detail.value = res.data.data
      store.detailData = res?.data?.data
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
      .post(
        `/${apiUrlPath}/delete?filters=${JSON.stringify({
          get_all: true,
        })}`,
        {
          delete_rows: [route.params.id],
        },
      )
      .then(() => {
        router.push(`/${routePath}`)
      })
  })
}

const edit = () => {
  router.push(`/${routePath}/${route.params.id}/edit`)
}

const isForgotLoading = ref(false)

const handleRequestPasswordReset = async () => {
  $q.dialog({
    title: 'Confirm',
    message: 'Are you sure you want to request a password reset?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    isForgotLoading.value = true
    try {
      await forgotPasswordRequest({
        email: detail.value?.email,
      })

      $q.notify({
        type: 'positive',
        message: "A reset link has been sent to user's email address.",
      })
    } catch (error) {
      console.log(error)
    } finally {
      isForgotLoading.value = false
    }
  })
}

const handleResendInvitation = async () => {
  $q.dialog({
    title: 'Confirm',
    message: 'Are you sure you want to resend the invitation?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    isResending.value = true
    try {
      await resendInvitation(detail.value?.id)

      $q.notify({
        type: 'positive',
        message: "An invitation has been resent to user's email address.",
      })
    } catch (error) {
      console.log(error)
    } finally {
      isResending.value = false
    }
  })
}

onMounted(() => {
  getDetail()
})

// watch(
//   () => detail.value,
//   () => {
//     if (detail.value?.id) {
//       getCallCount()
//       getMessageCount()
//       getCommentCount()
//       getTicketCount()
//       getDealCount()
//       getTaskCount()
//     }
//   },
//   { immediate: true },
// )
</script>
