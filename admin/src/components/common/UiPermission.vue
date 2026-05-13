<template>
  <div>
    <slot v-if="checkIfHasPermissions(permissions)"></slot>

    <div v-else><NoPermission /></div>
  </div>
</template>

<script setup lang="ts">
import { checkIfHasPermissions } from 'src/utils/moduleUtils'
import NoPermission from './NoPermission.vue';

defineProps<{
  permissions: string[]
}>()
</script>

<style scoped></style>

