<template>
  <UiPermission :permissions="['view-faqs']">
    <FaqListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import FaqListComponent from 'src/components/list/faq/FaqListComponent.vue';
</script>
