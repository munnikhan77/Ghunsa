
<template>
  <q-layout view="hHh lpr lFf">
    <q-header
      style="max-height: 55px"
      class="bg-white tw-z-10000 tw-border-b tw-border-blue-50 !tw-bg-[#21263c]"
    >
      <q-toolbar class="tw-flex tw-justify-between tw-px-2 sm:tw-px-4 tw-py-[5px]">
        <NavBar />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="sideBarState"
      :mini="effectiveMini"
      :mini-width="70"
      :width="260"
      :breakpoint="1023"
      bordered
      class="tw-border-r tw-border-blue-50"
    >
      <q-scroll-area ref="drawerScrollArea" class="fit" :thumb-style="thumbStyle">
        <q-list>
          <MenuItem
            v-for="m in menuList.filter((item: Menu) => item.show)"
            :active="isActiveRoute(m.routePath, m.routeName)"
            :ref="isActiveRoute(m.routePath, m.routeName) ? 'activeMenuItem' : ''"
            :key="m.title"
            :huge-icon="resolveHugeIcon(m.hugeIcon)"
            :title="m.title"
            :route-name="m.routeName"
            :route-path="m.routePath"
            :isMini="effectiveMini"
            :iconSize="17"
          />
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <q-page-container class="tw-bg-background tw-relative tw-min-h-screen">
      <router-view v-slot="{ Component, route }">
        <component :is="Component" :key="route.fullPath" />
      </router-view>
    </q-page-container>
  </q-layout>
</template>
<script setup lang="ts">
import { computed, watch } from 'vue';
import { useQuasar } from 'quasar';
import { storeToRefs } from 'pinia';
import { useRoute } from 'vue-router';
import MenuItem from 'src/components/layouts/MenuItem.vue';
import { resolveHugeIcon } from 'src/composable/useIconResolver';
import NavBar from 'src/components/layouts/NavBar.vue';
import { useLayoutStore } from 'src/stores/layout/layoutStore';
import { checkIfHasPermissions } from 'src/utils/moduleUtils';

const { sideBarState, minMode } = storeToRefs(useLayoutStore());
const route = useRoute();
const $q = useQuasar();

// Below 1024px the drawer is an overlay sitting on top of the page, so it must
// start closed and never eat horizontal space from the content.
const isMobile = computed(() => $q.screen.lt.md);

// When the drawer is an overlay there is room for full labels, so mini mode is
// only honoured on desktop. Drawer and menu items must agree on this value or
// the icons render in mini style inside a full-width drawer.
const effectiveMini = computed(() => (isMobile.value ? false : minMode.value));

// Keep the drawer closed by default on small screens, and restore it when the
// viewport grows back to desktop width.
watch(
  isMobile,
  (mobile) => {
    sideBarState.value = !mobile;
  },
  { immediate: true },
);

// On mobile the overlay covers the page, so navigating should dismiss it.
watch(
  () => route.fullPath,
  () => {
    if (isMobile.value) {
      sideBarState.value = false;
    }
  },
);

const thumbStyle = {
  right: '2px !important',
  borderRadius: '50px',
  backgroundColor: '#BDD5F6',
  width: '6px',
  opacity: '1',
};

const isActiveRoute = (routePath?: string, routeName?: string) => {
  if (routeName === 'Home') {
    return route.matched.some((record) => record.name === 'Dashboard')
  }
  if (routePath) {
    return route.path === routePath || route.path.startsWith(routePath + '/');
  }
  return route.name === routeName;
};

export interface Menu {
  title: string;
  hugeIcon?: any;
  routeName?: string;
  routePath?: string;
  show?: boolean;
}

const menuList = computed<Menu[]>(() => [
  {
    title: 'Dashboard',
    hugeIcon: 'DashboardSquare01Icon',
    routeName: 'Home',
    routePath: '/',
    show: true,
  },
  {
    title: 'Blogs',
    hugeIcon: 'NewsIcon',
    routeName: 'BlogsList',
    routePath: '/admin/blogs',
    show: true,
  },
  //   {
  //   title: 'Blog Categories',
  //   hugeIcon: 'NewsIcon',
  //   routeName: 'BlogCategoriesList',
  //   routePath: '/admin/blogcategories',
  //   show: true,
  // },
  {
    title: 'Projects',
    hugeIcon: 'NewsIcon',
    routeName: 'ProjectsList',
    routePath: '/admin/projects',
    show: true,
  },
   {
    title: 'Events',
    hugeIcon: 'NewsIcon',
    routeName: 'EventsList',
    routePath: '/admin/events',
    show: true,
  },
  {
    title: 'Gallery',
    hugeIcon: 'Image01Icon',
    routeName: 'GalleryList',
    routePath: '/admin/galleries',
    show: true,
  },
  {
    title: 'Founders',
    hugeIcon: 'UserMultipleIcon',
    routeName: 'FoundersList',
    routePath: '/admin/founders',
    show: true,
  },
  {
    title: 'Voices',
    hugeIcon: 'NewsIcon',
    routeName: 'VoicesList',
    routePath: '/admin/voices',
    show: true,
  },
    {
    title: 'Inquiry',
    hugeIcon: 'NewsIcon',
    routeName: 'InquiryList',
    routePath: '/admin/inquiries',
    show: true,
  },
  // {
  //   title: 'Physical Visit',
  //   hugeIcon: 'NewsIcon',
  //   routeName: 'ScheduleVisitsList',
  //   routePath: '/admin/schedulevisits',
  //   show: true,
  // },
  // {
  //   title: 'Donations',
  //   hugeIcon: 'MoneyBag02Icon',
  //   routeName: 'DonationList',
  //   routePath: '/donation',
  //   show: true,

  //   // show: checkIfHasPermissions(['view-demo-requests']),
  // },
  // {
  //   title: 'Contact',
  //   hugeIcon: 'Note01Icon',
  //   routeName: 'ContactList',
  //   routePath: '/contact',
  //   show:true,
  //   // show: checkIfHasPermissions(['view-contact-requests']),
  // },
  {
    title: 'Settings',
    hugeIcon: 'WebDesign02Icon',
    routeName: 'SettingsList',
    routePath: '/admin/settings',
    show: true,
  },
]);
</script>
<style scoped>
::placeholder {
  color: #acaaaa;
}

:deep(.q-field__control) {
  background-color: #ffffff;
}

:deep(.q-field__control:before) {
  border: 1px solid #deeafb;
  color: aqua;
}

:deep(.q-field--outlined .q-field__control) {
  border-radius: 4px;
  border-color: #cccccc;
}

:deep(.q-field__native) {
  color: #0e2e5a !important;
}

:deep(.q-field__native::placeholder) {
  color: #b9c1cd !important;
}

:deep(.q-field__marginal) {
  color: #154687;
}

:deep(.q-field--outlined .q-field__control:before) {
  border: 1px solid #deeafb;
}

:deep(.q-field__label) {
  color: #b9c1cd;
}
</style>
