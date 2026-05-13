<template>
  <UiAvatar :name="user?.name" :image="user?.photo" :tooltip="false">
    <q-menu
      :offset="[0, 10]"
      class="tw-w-[300px] tw-rounded-md card-shadow tw-border tw-border-primary-100"
    >
      <UiIconButton
        tooltip="Clear Cache"
        dense
        icon-color="blue-8"
        :huge-icon="CleanIcon"
        @click="handleCacheClear"
        class="absolute tw-right-2 tw-top-2"
      />

      <div class="flex tw-p-4 tw-gap-3 tw-flex-col tw-items-center tw-justify-center">
        <UiAvatar :name="user?.name" :image="user?.photo" :size="60" :tooltip="false" />
        <h6 class="tw-text-xl">{{ user?.name }}</h6>
      </div>

      <q-separator color="primary-100" />

      <q-list>
        <q-item clickable @click="goToProfile" class="items-center tw-gap-3">
          <DynamicHugeIcon :iconName="Settings02Icon" style="rounded" color="#2374E1" />
          <q-item-label class="S1 tw-pl-2">Settings</q-item-label>
        </q-item>

        <q-separator color="primary-100" />

        <!-- <q-item clickable @click="goToChannel" class="items-center tw-gap-3">
          <DynamicHugeIcon :iconName="BubbleChatIcon" style="rounded" color="#2374E1" />
          <q-item-label class="S1 tw-pl-2">Sociair channel</q-item-label>
        </q-item> -->

        <q-separator color="primary-100" />

        <q-item @click="handleLogout" clickable class="items-center tw-gap-3">
          <DynamicHugeIcon :iconName="Logout03Icon" style="rounded" color="#D92D20" />
          <q-item-label class="S1 tw-pl-2 tw-text-[#D92D20]">Logout</q-item-label>
        </q-item>
      </q-list>
    </q-menu>
  </UiAvatar>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import UiAvatar from '../common/UiAvatar.vue'

import { Logout03Icon, Settings02Icon, CleanIcon } from '@hugeicons-pro/core-stroke-standard'

import { useAuthStore } from 'src/stores/auth/authStore'
import { storeToRefs } from 'pinia'

import { Toast } from 'src/composable/useToast'

const $q = useQuasar()
const router = useRouter()
const { user } = storeToRefs(useAuthStore())
const { logout } = useAuthStore()

// const emit = defineEmits(['closeDrawer'])

const goToProfile = () => {
  router.push('/profile')
}

// const goToChannel = () => {
//   const url = '/chat'
//   emit('closeDrawer')
//   window.open(url, '_blank')
// }

const handleLogout = async () => {
  $q.dialog({
    title: 'Log Out',
    message: `<p class="S1 tw-text-neutral-700">Are you sure you want to <span class="S1-M tw-text-primary">Log Out</span>?</p>`,
    html: true,
    cancel: {
      label: 'Cancel',
      color: 'black',
      flat: true,
      noCaps: true,
    },
    ok: {
      label: 'Log Out',
      color: 'primary',
      unelevated: true,
      noCaps: true,
    },
    persistent: true,
  }).onOk(async () => {
    try {
      await logout()
      router.push('/login')
      Toast.success('Logged out successfully.', {
        position: 'bottom-center',
      })
    } catch (error) {
      console.error('Logout failed:', error)
      Toast.error('Logout failed. Please try again.', {
        position: 'bottom-center',
      })
    }
  })
}

const handleCacheClear = () => {
  const excludeKeys = ['access_token', 'keyboard-shortcuts']

  const tempStore: Record<string, string> = {}
  excludeKeys.forEach((key) => {
    const value = localStorage.getItem(key)
    if (value !== null) tempStore[key] = value
  })

  localStorage.clear()

  Object.entries(tempStore).forEach(([key, value]) => {
    localStorage.setItem(key, value)
  })

  Toast.success('Cache cleared successfully', {
    position: 'bottom-center',
  })
}
</script>

<style scoped lang="scss">
:deep(.q-avatar__content > :first-child) {
  height: 100%;
  width: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
