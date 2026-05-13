<template>
  <UiPermission :permissions="['view-website-setup']">
    <ContactInfo />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import ContactInfo from 'src/components/list/contactInfo/ContactInfo.vue'
</script>
