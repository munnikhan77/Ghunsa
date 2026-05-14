<template>
  <div class="flex tw-justify-center tw-items-center cursor-pointer">
    <UiIconButton
      :dense="true"
      :button-size="32"
      :huge-icon="sideBarState ? SidebarLeftIcon : SidebarRightIcon"
      :icon-size="20"
      icon-color="#f0f0f0"
      border-color="#333850"
      background-color="#333850"
      @click="sideBarState = !sideBarState"
    >
      <q-tooltip>{{ sideBarState ? 'Hide' : 'Show' }} Sidebar</q-tooltip>
    </UiIconButton>
    <NavLogo @click="router.push({ name: 'Home' })" />
  </div>

  <div class="flex tw-gap-3 tw-items-center tw-justify-center tw-h-[45px]">
    <NavUserMenu />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'

import NavLogo from 'src/components/layouts/NavLogo.vue'
import NavUserMenu from 'src/components/layouts/NavUserMenu.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

import { useLayoutStore } from 'src/stores/layout/layoutStore'

import { SidebarLeftIcon, SidebarRightIcon } from '@hugeicons-pro/core-stroke-standard'

const router = useRouter()
const { sideBarState } = storeToRefs(useLayoutStore())
</script>

<style scoped></style>
