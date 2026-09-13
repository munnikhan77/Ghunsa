<template>
  <SubLayoutComponent title="Dashboard" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { AnalyticsUpIcon, Award01Icon, Location01Icon } from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Dashboard',
    children: [
      {
        title: 'Visitors',
        hugeIcon: AnalyticsUpIcon,
        routeName: 'Home',
        path: '/',
        show: true,
      },
      {
        title: 'Success Stories',
        hugeIcon: Award01Icon,
        routeName: 'DashboardSuccessStories',
        path: '/success-stories',
        show: true,
      },
      {
        title: 'Physical Visit',
        hugeIcon: Location01Icon,
        routeName: 'DashboardScheduleVisitsList',
        path: '/physical-visits',
        show: true,
      },
    ],
  },
])
</script>
