<template>
  <SubLayoutComponent title="Settings" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  Settings01Icon,
  Globe02Icon,
  AlertSquareIcon,
  Home01Icon,
} from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Settings',
    children: [
      {
        title: 'General',
        hugeIcon: Settings01Icon,
        routeName: 'SettingsList',
        path: '/admin/settings',
        show: true,
      },
      {
        title: 'Social',
        hugeIcon: Globe02Icon,
        routeName: 'SettingsSocial',
        path: '/admin/settings/social',
        show: true,
      },
      {
        title: 'Home Page',
        hugeIcon: Home01Icon,
        routeName: 'SettingsHome',
        path: '/admin/settings/home',
        show: true,
      },
    ],
  },
])
</script>
