<template>
  <SubLayoutComponent title="Profile" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { UserGroupIcon, UserSettings01Icon } from '@hugeicons-pro/core-stroke-standard'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'
import { checkIfHasPermissions } from 'src/utils/moduleUtils'
import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Profile',
    children: [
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
        show: checkIfHasPermissions(['view-profile']),
      },
    ],
  },
])
</script>
