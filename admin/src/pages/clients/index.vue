<template>
  <UiPermission :permissions="['view-clients']">
    <ClientListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import ClientListComponent from 'src/components/list/client/ClientListComponent.vue';
</script>
