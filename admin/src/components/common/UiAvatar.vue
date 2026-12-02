<template>
  <q-avatar
    :size="`${size}px`"
    :class="avatarColor"
    class="tw-items-center tw-justify-center tw-cursor-pointer"
    :rounded="rounded"
    @click="openDetail"
  >
    <div>
      <template v-if="image">
        <q-img loading="lazy" :src="image" :alt="name || 'Avatar'" fit="cover">
          <template v-slot:error>
            <div
              class="absolute-full flex flex-center"
              style="padding: 0; background: none; color: rgb(110, 110, 110)"
            >
              <span class="tw-tracking-wide tw-font-medium" :class="textStyle">
                {{ initials }}
              </span>
            </div>
          </template>
        </q-img>
      </template>
      <template v-else>
        <span class="tw-tracking-wide tw-font-medium" :class="textStyle">
          {{ initials }}
        </span>
      </template>

      <q-tooltip v-if="name && tooltip">
        {{ name }}
      </q-tooltip>
    </div>
    <slot />
  </q-avatar>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { openLinkInNewTab } from 'src/utils/browserUtils'
import { computed } from 'vue'

interface AvatarProps {
  image?: string | null
  name?: string
  size?: number
  color?: string
  tooltip?: boolean
  rounded?: boolean
  url?: string
  routeInfo?: {
    name: string
    params?: Record<string, any>
    query?: Record<string, any>
  }
  allowClick?: boolean
}

const router = useRouter()

const props = defineProps<AvatarProps>()

const initials = computed(() => {
  if (!props.name?.trim()) return ''
  return props.name
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
})

const avatarColor = computed(() => {
  return `tw-bg-${props.color || 'gray-100'} tw-text-${props.color || 'gray-600'}`
})

const textStyle = computed(() => {
  if ((props.size || 42) <= 24) return 'tw-text-xxs'
  if ((props.size || 42) <= 32) return 'tw-text-xs'
  if ((props.size || 42) <= 42) return 'tw-text-sm'
  if ((props.size || 42) <= 52) return 'tw-text-lg'

  return 'tw-text-3xl'
})

const openDetail = () => {
  if (props.allowClick && props.routeInfo) {
    const url = router.resolve(props.routeInfo).href

    window.open(url, '_blank')
  } else if (props?.url) {
    openLinkInNewTab(props?.url)
  }
}
</script>

<style lang="scss" scoped>
:deep(.q-avatar__content > :first-child) {
  height: 100%;
  width: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
