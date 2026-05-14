<template>
  <q-layout container view="hHh LpR fFf" style="min-height: calc(100vh - 56px)">
    <q-drawer
      show-if-above
      v-model="leftDrawerOpen"
      :mini-width="68"
      :mini="minMode"
      side="left"
      :width="200"
      class="tw-border-r tw-border-blue-50"
    >
      <!-- @mouseenter="minMode = false"
      @mouseleave="handleMouseLeave" -->
      <!-- Minimize Button -->
      <div class="tw-absolute tw-right-[-5px] tw-top-[11px] tw-z-10">
        <UiIconButton
          :dense="true"
          :button-size="26"
          :huge-icon="minMode ? ArrowRight01Icon : ArrowLeft01Icon"
          :icon-size="16"
          icon-color="#2374E1"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="toggleMinMode"
        />
      </div>

      <q-scroll-area ref="drawerScrollArea" class="fit" :thumb-style="thumbStyle">
        <q-list>
          <!-- Header -->
          <!-- <div
            class="tw-px-4 tw-min-h-12 tw-py-[13.5px] tw-flex tw-items-center tw-w-full tw-justify-between"
          >
            <h6 v-if="!minMode" class="S2 tw-text-gray-400">{{ title }}</h6>
          </div> -->

          <!-- Menu Items -->

          <template v-for="menuItem in processedMenuList" :key="menuItem.title">
            <!-- Single Menu Item -->

            <div v-if="menuItem.show ?? true">
              <MenuItem
                v-if="menuItem?.children === undefined || menuItem.children.length === 0"
                :ref="isActiveRoute(menuItem.path, menuItem.routeName) ? 'activeMenuItem' : ''"
                :active="isActiveRoute(menuItem.path, menuItem.routeName)"
                :huge-icon="menuItem.hugeIcon"
                :title="menuItem.title ?? ''"
                :route-name="menuItem.routeName ?? ''"
                :tooltip="menuItem.title ?? ''"
                :isMini="minMode"
                is-child
                :iconSize="17"
              />

              <!-- Menu Item with Children -->
              <template v-else>
                <!-- <q-expansion-item :expand-icon="`img:${downArrow}`" class="S1-M tw-text-primary-700">
              <template #header>
                <div class="tw-w-full tw-flex tw-gap-4 tw-items-center">
                  <DynamicHugeIcon :icon-name="menuItem.hugeIcon" :size="24" color="#154687" />
                  <span class="header-label">{{ menuItem.title }}</span>
                </div>
              </template>

              <q-list>
                <MenuItem
                  v-for="child in menuItem?.children"
                  :key="child.routeName"
                  :active="route.name === child.routeName"
                  :title="child.title"
                  :route-name="child.routeName"
                  :tooltip="child.title"
                  :huge-icon="child.hugeIcon"
                  :is-mini="minMode"
                />
              </q-list>
            </q-expansion-item> -->

                <div
                  v-if="!minMode && menuItem.show_title"
                  class="tw-px-4 tw-py-[13.5px] tw-flex tw-items-center tw-w-full tw-justify-between"
                >
                  <h6 class="S1-M tw-text-gray-500">{{ menuItem.title }}</h6>
                </div>

                <div v-if="!minMode" class="tw-relative">
                  <MenuItem
                    v-for="(child, index) in menuItem?.children?.filter((c) => c.show)"
                    :key="child.routeName ?? ''"
                    :ref="isActiveRoute(child.path, child.routeName) ? 'activeMenuItem' : ''"
                    :active="isActiveRoute(child.path, child.routeName)"
                    :title="child.title ?? ''"
                    :route-name="child.routeName ?? ''"
                    :tooltip="child.title ?? ''"
                    :huge-icon="child.hugeIcon ?? ''"
                    :is-mini="minMode"
                    is-child
                    :iconSize="17"
                    v-rightclick="handleRightClick"
                    :show-tree-line="true"
                    :is-last-child="index === menuItem.children.filter((c) => c.show).length - 1"
                    class="tree-line-item"
                  />
                </div>

                <div v-else>
                  <MenuItem
                    v-for="child in menuItem?.children?.filter((c) => c.show)"
                    :key="child.routeName ?? ''"
                    :ref="isActiveRoute(child.path, child.routeName) ? 'activeMenuItem' : ''"
                    :active="isActiveRoute(child.path, child.routeName)"
                    :title="child.title ?? ''"
                    :route-name="child.routeName ?? ''"
                    :tooltip="child.title ?? ''"
                    :huge-icon="child.hugeIcon ?? ''"
                    :is-mini="minMode"
                    is-child
                    :iconSize="17"
                    v-rightclick="handleRightClick"
                  />
                </div>
              </template>
            </div>
          </template>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script lang="ts" setup>
import { computed, ref, watch, nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'

import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons-pro/core-stroke-standard'

import MenuItem from 'src/components/layouts/MenuItem.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

export interface Menu {
  title: string
  hugeIcon?: any
  svgIcon?: any
  routeName?: string
  separator?: any
  module_id?: string
  show?: boolean
  id?: any
  inOriginal?: boolean
  alias?: string
  allow_in_main_menu?: boolean
  routePath?: string
  children?: Menu[]
  newNotification?: boolean
}

const route = useRoute()
const minMode = ref(true)
const leftDrawerOpen = ref(false)
const STORAGE_KEY = 'sub_layout_min_mode'

const drawerScrollArea = ref()
const activeMenuItem = ref()
const contextMenuMode = ref(false)

export interface MenuItemType {
  title: string
  routeName?: string
  hugeIcon?: any
  children?: MenuItemType[]
  show?: boolean
  path?: string
}

interface Props {
  menuList: Menu[]
  title?: string
  isSubLayout?: boolean
  miniMode?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  menuList: () => [],
  isSubLayout: false,
  miniMode: true,
})

const processedMenuList = computed(() => {
  return props?.menuList?.map((item: any) => {
    if (item?.children) {
      const check = item.children.filter((child: any) => child.show === true)
      if (check.length > 0) {
        item.show_title = true
      } else {
        item.show_title = false
      }
    }
    return item
  })
})

const thumbStyle = {
  right: '2px !important',
  borderRadius: '50px',
  backgroundColor: '#BDD5F6',
  width: '6px',
  opacity: '1',
}

watch(minMode, async (val) => {
  if (!val) {
    await nextTick()
    const el = activeMenuItem.value?.$el || activeMenuItem.value?.[0]?.$el
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
})

// const handleMouseLeave = () => {
//   console.log('Mouse left the drawer area', contextMenuMode.value)
//   if (!contextMenuMode.value) {
//     minMode.value = true
//   }
// }

const handleRightClick = () => {
  contextMenuMode.value = true
}

const isActiveRoute = (path: string, routeName: string) => {
  if (path) {
    return route.path === path || route.path.startsWith(path + '/')
  }
  return route.name === routeName
}

const toggleMinMode = () => {
  minMode.value = !minMode.value
  try {
    localStorage.setItem(STORAGE_KEY, String(minMode.value))
  } catch (err) {
    console.warn('Failed to persist sublayout min mode:', err)
  }
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== null) {
      minMode.value = saved === 'true'
      return
    }
  } catch (err) {
    console.warn('Failed to read sublayout min mode:', err)
  }
  // fallback to prop on first run if no saved preference
  minMode.value = props.miniMode
})
</script>

<style scoped>
.tree-line-item {
  position: relative;
}

.tree-line-item::before {
  content: '';
  position: absolute;
  left: 18px;
  top: 0;
  bottom: 0;
  width: 1.2px;
  background-color: #e5e5e7;
}

.tree-line-item::after {
  content: '';
  position: absolute;
  left: 18px;
  top: 15.5px;
  width: 10px;
  height: 1.2px;
  background-color: #e5e5e7;
}

.tree-line-item:last-child::before {
  bottom: 50%;
}
</style>
