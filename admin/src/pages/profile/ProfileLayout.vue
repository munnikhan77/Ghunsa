<template>
  <SubLayoutComponent title="Profile" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { UserGroupIcon, UserSettings01Icon } from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'
import { checkIfHasPermissions } from 'src/utils/moduleUtils'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Profile',
    children: [
      // {
      //   title: 'Account Info',
      //   hugeIcon: Home11Icon,
      //   routeName: 'accountInfo',
      //   show: true,
      // },
      {
        title: 'Personal Info',
        hugeIcon: UserSettings01Icon,
        routeName: 'UserProfile',
        show: true,
      },
      {
        title: 'User',
        hugeIcon: UserGroupIcon,
        routeName: 'UserList',
        show: checkIfHasPermissions(['view-users']),
      },
    ],
  },
])
</script>
