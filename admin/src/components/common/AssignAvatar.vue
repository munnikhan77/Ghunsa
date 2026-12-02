<template>
  <div class="tw-flex tw-items-center tw-gap-2">
    <UiAvatar :image="user?.photo" :name="user?.name" :size="20" class="tw-bg-white" />
    <span class="P3 tw-text-gray-700">{{ user?.name }}</span>
  </div>
</template>

<script lang="ts" setup>
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'

interface User {
  [key: string]: any
}

interface Props {
  user: User
}

defineProps<Props>()
</script>
