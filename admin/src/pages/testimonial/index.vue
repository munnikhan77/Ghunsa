<template>
  <UiPermission :permissions="['view-testimonials']">
    <TestimonialListComponent />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import TestimonialListComponent from 'src/components/list/testimonial/TestimonialListComponent.vue';
</script>
