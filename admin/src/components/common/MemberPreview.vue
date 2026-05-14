<template>
  <div>
    <UiAvatar
      v-for="(d, index) in previewLength === 0 ? data : data.slice(0, previewLength)"
      :key="index"
      :name="d?.name"
      :image="d?.photo"
      :size="previewSize"
      tooltip
      @click="openUserDetail(d?.id)"
      :style="computedStyle"
    />

    <q-avatar
      v-if="previewLength && data.length > (previewLength ?? 0)"
      :size="`${previewSize}px`"
      class="tw-items-center tw-justify-center tw-cursor-pointer tw-bg-gray-100 tw-text-gray-600"
      :style="computedStyle"
    >
      <span class="tw-tracking-wide tw-font-medium tw-text-sm">
        +{{ data.length - (previewLength ?? 0) }}
      </span>
      <q-menu class="tw-py-2 tw-px-3" anchor="top middle" self="bottom middle" :offset="[0, 5]">
        <UiAvatar
          v-for="(d, index) in data.slice(previewLength)"
          :key="index"
          :name="d?.name"
          :image="d?.photo"
          :size="previewSize"
          tooltip
          @click="openUserDetail(d?.id)"
          :style="computedStyle"
        />
      </q-menu>
    </q-avatar>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import { computed } from 'vue'

interface Props {
  data: {
    [key: string]: any
  }
  previewLength: number
  previewSize?: number
  previewSeparation?: number
}

const props = withDefaults(defineProps<Props>(), {
  previewSize: 40,
  previewSeparation: -5,
})

const router = useRouter()

const openUserDetail = (id: number) => {
  const url = router.resolve({
    name: 'UserDetail',
    params: { id },
  }).href

  window.open(url, '_blank')
}

const computedStyle = computed(() => {
  return {
    marginLeft: `${props.previewSeparation}px`,
    marginRight: `${props.previewSeparation}px`,
  }
})
</script>

<style scoped></style>
