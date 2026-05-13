<template>
  <span @click="openProductDetail" class="tw-text-primary tw-cursor-pointer tw-underline P3">
    {{ user?.name }}
  </span>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
})

const router = useRouter()

const openProductDetail = () => {
  const url = router.resolve({
    name: 'UserDetail',
    params: { id: props.user?.id?.toString() },
  }).href

  window.open(url, '_blank')
}
</script>
