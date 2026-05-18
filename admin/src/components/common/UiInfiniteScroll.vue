<template>
  <UiScrollableContainer ref="scrollRef" :style="{ height: height }">
    <q-infinite-scroll @load="handleOnLoadMore" :offset="offset">
      <div class="tw-relative">
        <div
          v-if="isLoading"
          class="tw-flex tw-items-center tw-justify-center"
          :style="{ height: height }"
        >
          <slot name="loading">
            <q-spinner color="primary" size="40px" />
          </slot>
        </div>

        <div v-else>
          <slot :items="store.listData"></slot>

          <div v-if="isLoadingMore" class="tw-flex tw-items-center tw-justify-center tw-p-4">
            <slot name="loading-more">
              <q-spinner color="primary" size="40px" />
            </slot>
          </div>

          <div
            v-if="store.listData.length === 0"
            class="tw-flex tw-items-center tw-justify-center"
            :style="{ height: height }"
          >
            <slot name="no-data">
              <div class="tw-flex tw-flex-col tw-gap-2 tw-text-center">
                <q-img width="88px" :src="props.image || openEnvelope" class="tw-mx-auto" />
                <p class="P1-M tw-text-primary-700">
                  {{ props.message ? props.message : 'No Data' }}
                </p>
              </div>
            </slot>
          </div>
        </div>
      </div>
    </q-infinite-scroll>
  </UiScrollableContainer>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onUnmounted, onMounted, nextTick } from 'vue'
import { api } from 'boot/axios'
import { buildQueryString } from 'src/utils/buildQueryString'
import UiScrollableContainer from 'src/components/common/UiScrollableContainer.vue'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import openEnvelope from 'src/assets/images/ghunsa-foundation-logo.jpg'

import { throttle } from 'src/utils/throttle'

interface Props {
  height: string
  url?: string
  params?: Record<string, any>
  offset?: number
  message?: string
  image?: any
  storeName: string
}

const props = withDefaults(defineProps<Props>(), {
  height: '500px',
  offset: 200,
  params: () => ({ page: 1 }),
})

const dynamicStore = createDynamicStore(props.storeName, props.url)
const store = dynamicStore()

const localParams = reactive({ ...props.params })

watch(
  () => props.params,
  (newVal) => {
    Object.assign(localParams, newVal)
  },
  { deep: true },
)

const emit = defineEmits<{
  (e: 'loadMore', index: number, done: () => void): void
}>()

// const items = ref<any[]>([])
const endPagination = ref(false)
const isLoading = ref(false)
const isLoadingMore = ref(false)
const metaData = ref<any>({})
const scrollRef = ref<InstanceType<typeof UiScrollableContainer> | null>(null)

const onLoadMoreSimple = async (index: number, done: () => void) => {
  if (!props.url || isLoading.value || isLoadingMore.value || endPagination.value) {
    done()
    return
  }

  if (localParams.page === 1) {
    isLoading.value = true
  } else {
    isLoadingMore.value = true
  }

  try {
    const res = await api.get(buildQueryString(props.url, localParams))

    if (res.data?.data?.length === 0) {
      endPagination.value = true
      done()
      return
    } else {
      store.listData = [...store.listData, ...res.data.data]
      localParams.page += 1
    }
    done()
  } catch (error) {
    console.error('Error fetching data:', error)
    return
  } finally {
    isLoading.value = false
    isLoadingMore.value = false
  }
}

const onLoadMore = async (_: number, done: () => void): Promise<void> => {
  if (
    !props.url ||
    isLoading.value ||
    isLoadingMore.value ||
    metaData.value.current_page >= metaData.value.last_page
  ) {
    done()
    return
  }

  if (localParams.page === 1) {
    isLoading.value = true
  } else {
    isLoadingMore.value = true
  }

  try {
    const res = await api.get(buildQueryString(props.url, localParams))
    metaData.value = res.data.meta
    store.listData = [...store.listData, ...res.data.data]

    // items.value.push(...res.data.data)
    localParams.page += 1
    done()
  } finally {
    isLoading.value = false
    isLoadingMore.value = false
  }
}

const handleOnLoadMore = (index: number, done: () => void) => {
  emit('loadMore', index, done)
  if (props.params?.simplePaginates) {
    onLoadMoreSimple(index, done)
  } else {
    onLoadMore(index, done)
  }
}

const refresh = throttle(() => {
  onRefresh()
}, 500)

const onRefresh = async () => {
  localParams.page = 1
  // items.value = []
  store.listData = []
  endPagination.value = false
  metaData.value = {}

  await nextTick() // Ensure DOM updates reflect empty state before loading

  handleOnLoadMore(0, () => {})
}

defineExpose({
  // items,
  refresh,
})

onUnmounted(() => {
  store.listData = []
})

onMounted(() => {
  store.listData = []
  store.scrollRef = scrollRef.value
})
</script>

<style scoped></style>
