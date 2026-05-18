<template>
  <div class="tw-flex tw-flex-col tw-gap-3 tw-mt-4 tw-h-full">
    <div class="tw-text-primary-700 P2-M">Activity</div>
    <UiInfiniteScroll
      ref="infiniteScrollRef"
      :height="height"
      :offset="300"
      message="No Activity"
      :url="'central/activity-timeline/list'"
      store-name="activity-timeline"
      :params="scrollParams"
      v-if="props.modelType || url"
    >
      <template v-slot="{ items }">
        <q-timeline class="tw-px-2" v-if="items.length">
          <q-timeline-entry
            v-for="entry in items"
            :key="entry.id || ''"
            :title="entry?.title || ''"
            :subtitle="entry?.subtitle || ''"
            :side="entry.side || 'left'"
            :color="entry.color || 'primary'"
            :avatar="entry.title?.includes('Failed') ? failed_icon : timeline_icon"
            :dark="true"
          >
            <template #title>
              <div>
                <div v-if="entry.extra?.reference && entry.extra?.reference_id">
                  <router-link
                    :to="
                      entry.extra.reference.apiUrlPath && entry.extra.reference_id
                        ? `/${entry.extra.reference.routePath}/${entry.extra.reference_id}`
                        : ''
                    "
                  >
                    <DynamicHugeIcon
                      :iconName="LinkSquare01Icon"
                      variant="stroke"
                      :size="24"
                      color="#2374E1"
                    />
                    <q-tooltip anchor="top end">Go to: {{ entry.extra?.reference_no }}</q-tooltip>
                  </router-link>
                </div>
                <div class="S1 tw-text-gray-900" v-if="entry?.extra?.order_lost_reason != ''">
                  {{ entry?.extra?.order_lost_reason }}
                </div>
                <div class="S1 tw-text-gray-900" v-html="processDescription(entry)"></div>
                <div v-for="attachment in entry?.attachments" :key="attachment.id" class="tw-mt-2">
                  <UiImage
                    v-if="attachment?.aggregate_type === 'image'"
                    :src="attachment.path"
                    class="tw-w-[62px] tw-rounded-sm tw-cursor-pointer"
                    :ratio="1 / 1"
                    @click="openAttachment(attachment.path)"
                  />
                  <div
                    v-if="attachment?.aggregate_type === 'pdf'"
                    @click="openAttachment(attachment.path)"
                    class="tw-h-[62px] tw-w-[62px] tw-bg-primary-50 tw-border tw-border-primary-100 tw-rounded-sm tw-flex tw-items-center tw-justify-center tw-cursor-pointer"
                  >
                    <DynamicHugeIcon
                      :iconName="Pdf02Icon"
                      variant="stroke"
                      :size="28"
                      color="#2374E1"
                    />
                  </div>
                </div>
              </div>
            </template>

            <template #default>
              <div class="S1 tw-text-gray-400">
                <span>
                  {{ entry.created_at }}
                  <q-tooltip v-if="entry.created_at_parsed">
                    {{ entry.created_at_parsed }}
                  </q-tooltip>
                </span>
                <template v-if="showCreatedBy">
                  By
                  <UiAvatar
                    :name="entry?.createdBy?.name"
                    :image="entry?.createdBy?.photo"
                    :size="28"
                  />
                  {{ entry?.createdBy?.name }}
                </template>
              </div>
            </template>

            <template #subtitle>
              <!-- <div class="P4 tw-text-gray-700 tw-capitalize">
                    {{ entry.title }}
                  </div> -->
              <p
                class="P4 tw-text-gray-700 tw-capitalize"
                v-html="processTitle(entry?.title, entry?.createdBy)"
              ></p>
            </template>
          </q-timeline-entry>
        </q-timeline>
      </template>
    </UiInfiniteScroll>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from 'boot/axios'
import { Pdf02Icon, LinkSquare01Icon } from '@hugeicons-pro/core-stroke-standard'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import timeline_icon from 'src/assets/images/ghunsa-foundation-logo.jpg'
import failed_icon from 'src/assets/images/ghunsa-foundation-logo.jpg'
import { useGlobalStore } from 'src/stores/globalStore'
import { openLinkInNewTab } from 'src/utils/browserUtils'
import UiInfiniteScroll from './UiInfiniteScroll.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const globalStore = useGlobalStore()
const route = useRoute()

interface Data {
  [key: string]: any
}

interface Props {
  modelType?: string
  url?: string
  showCreatedBy?: boolean
  detailId?: any
  customHeight?: string
}

const dynamicStore = createDynamicStore('activity-timeline', 'central/activity-timeline/list')
const store = dynamicStore()

const props = withDefaults(defineProps<Props>(), {
  showCreatedBy: false,
  detailId: null,
})

const activityTimeline = ref<Data[]>([])
const infiniteScrollRef = ref<InstanceType<typeof UiInfiniteScroll> | null>(null)

const scrollParams = computed(() => ({
  model_type: props.modelType || '',
  model_id: props.detailId ?? (route.params.id as string),
  page: 1,
  rowsPerPage: 10,
  simplePaginates: true,
}))

const refreshTimeline = async () => {
  if (infiniteScrollRef.value) {
    await nextTick()
    await infiniteScrollRef.value.refresh()
    await getActivityTimeline()
  }
}

const height = computed(() => {
  if (props.customHeight) {
    return props.customHeight
  } else if (store.listData?.length) {
    return '400px'
  } else {
    return '200px'
  }
})

// const formatActivityDateTime = (time: string) => moment(time).format('ddd, MMM D, YYYY h:mm A')
const forceRefresh = async () => {
  await refreshTimeline()
}

const getActivityTimeline = async () => {
  if (props.modelType) {
    try {
      const response = await globalStore.fetchActivityTimeline(
        props.modelType,
        props.detailId ?? (route.params.id as string),
      )

      if (response?.data?.data) {
        activityTimeline.value = response.data.data.map((timeline) =>
          timeline?.media
            ? {
                ...timeline,
                attachments: [
                  {
                    attachment_id: timeline?.media?.id,
                    aggregate_type: timeline?.media?.aggregate_type,
                    path: timeline?.media?.path,
                  },
                ],
              }
            : timeline,
        )

        if (infiniteScrollRef.value) {
          await infiniteScrollRef.value.refresh()
        }
      }
    } catch (error) {
      console.log(error)
    }
  } else if (props.url) {
    await getData()
  }
}

const getData = async () => {
  if (props.url) {
    try {
      const res = await api.get(`${props.url}/${route.params.id}`)
      if (res?.data?.data?.activities) {
        activityTimeline.value = res.data.data.activities

        if (infiniteScrollRef.value) {
          await infiniteScrollRef.value.refresh()
        }
      }
    } catch (error) {
      console.log(error)
    }
  }
}
watch(
  [() => props.modelType, () => props.url, () => globalStore.fetchActivityTimeline],
  async () => {
    await refreshTimeline()
  },
  { deep: true },
)

const openAttachment = (url: string) => {
  openLinkInNewTab(url)
}

const processDescription = (entry: any) => {
  if (!entry?.extras) return entry?.description
  let link = ''
  if (entry?.extras.product) {
    link = `<a target="_blank" href="/central/products/${entry?.extras?.product?.id}" class="tw-text-primary-600 tw-underline S1-M">${entry?.extras?.product?.name}</a>`
    return entry?.description?.replace(entry?.extras?.product?.name, link)
  }

  if (entry?.extras?.assigned_user) {
    link = `<a target="_blank" href="/profile/user/${entry?.extras?.assigned_user?.id}" class="tw-text-primary-600 tw-underline S1-M">${entry?.extras?.assigned_user?.name}</a>`
    return entry?.description?.replace(entry?.extras?.assigned_user?.name, link)
  }

  if (entry?.source_url) {
    link = `<a target="_blank" href="/${entry?.source_url}/${entry?.extras?.model_id}?copyLink=true" class="tw-text-primary-600 tw-underline S1-M">${entry?.extras?.source}</a>`
    return entry?.description?.replace(entry?.extras?.source, link)
  }

  return entry?.description
}

const processTitle = (title: string, user: any) => {
  if (!user) return title
  const link = `<a target="_blank" href="/profile/user/${user?.id}" class="tw-text-primary-600 tw-underline S1-M">${user.name}</a>`
  return title?.replace(user.name, link)
}

defineExpose({
  getActivityTimeline,
  forceRefresh,
})

onMounted(() => {
  if (props.modelType || props.url) {
    getActivityTimeline()
  }
})
</script>

<style lang="scss" scoped>
:deep(.q-timeline__heading-title) {
  padding: 0px;
}

:deep(.q-timeline__dot-img) {
  background-color: white;
  border-radius: 0%;
}

:deep(.q-timeline__subtitle) {
  opacity: 1 !important;
}
</style>
