<template>
  <UiPermission :permissions="['view-blogs']">
    <BlogListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import BlogListComponent from 'src/components/list/blog/BlogListComponent.vue'
</script>
