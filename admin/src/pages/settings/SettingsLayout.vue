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
  AnalyticsUpIcon,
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
        show: true,
      },
      {
        title: 'Social',
        hugeIcon: Globe02Icon,
        routeName: 'SettingsSocial',
        show: true,
      },
      {
        title: 'Home Page',
        hugeIcon: Home01Icon,
        routeName: 'SettingsHome',
        show: true,
      },
      {
        title: 'Analytics',
        hugeIcon: AnalyticsUpIcon,
        routeName: 'SettingsAnalytics',
        show: true,
      },
    ],
  },
])
</script>
