<template>
  <SubLayoutComponent title="Voices" is-sub-layout :menu-list="menuList" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue';
import type { MenuItemType } from 'src/stores/layout/common/SubLayoutComponent.vue';
import { NewsIcon, Settings02Icon } from '@hugeicons-pro/core-stroke-standard';

const menuList = computed<MenuItemType[]>(() => [
  {
    title: 'Voices',
    children: [
      {
        title: 'Voice Categories',
        hugeIcon: NewsIcon,
        routeName: 'VoiceCategoriesList',
        routePath: '/admin/voices/categories',
        show: true,
      },
      {
        title: 'Voices',
        hugeIcon: Settings02Icon,
        routeName: 'VoicesList',
        show: true,
      },
    ],
  },
]);
</script>

<style></style>
