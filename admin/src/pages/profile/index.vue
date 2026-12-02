<template>
  <UiPermission :permissions="['view-profile']">
    <UserListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import UserListComponent from 'src/components/user/UserListComponent.vue'
</script>
