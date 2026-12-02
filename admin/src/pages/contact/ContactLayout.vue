<template>
<SubLayoutComponent title="Contact" :menu-list="menuList" is-sub-layout />

  
</template>

<script setup lang=ts>
import SubLayoutComponent from 'src/stores/layout/common/SubLayoutComponent.vue';
import {
  Settings02Icon,
  Home01Icon,
  Globe02Icon,
  NewsIcon,
  InformationCircleIcon,
  DashboardSquare01Icon,
} from '@hugeicons-pro/core-stroke-standard';

const menuList = computed<MenuItemType[]>(() =>[
    {
        title: 'Blogs',
    children: [
      {
        title: 'Blog Categories',
        hugeIcon: NewsIcon,
        routeName: 'BlogCategoriesList',
        routePath: '/admin/blogs/blogcategories',
        show: true,
      },
      {
        title: 'Blog',
        hugeIcon: Settings02Icon,
        routeName: 'BlogsList',
        show: true,
      },
    ],
    }
])

</script>

<style>

</style>