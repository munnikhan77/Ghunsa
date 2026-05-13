<template>
  <UiPermission :permissions="['view-stories']">
    <StoriesListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import StoriesListComponent from 'src/components/list/story/StoriesListComponent.vue'
</script>
