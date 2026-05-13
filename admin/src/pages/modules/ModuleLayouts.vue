<template>
  <SubLayoutComponent title="Modules" :menu-list="menuList" is-sub-layout />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CellsIcon, CheckListIcon } from '@hugeicons-pro/core-stroke-standard'

import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue'
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue'

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Modules',
    children: [
      {
        title: 'Modules',
        hugeIcon: CellsIcon,
        routeName: 'ModulesList',
        path: '/modules/list',
        show: true,
      },
      {
        title: 'Module Groups',
        hugeIcon: CheckListIcon,
        routeName: 'ModulesGroupsList',
        path: '/modules/modules-groups',
        show: true,
      },
    ],
  },
])
</script>
