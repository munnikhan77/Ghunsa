<template>
  <UiPermission :permissions="['view-contact-info']">
    <ContactInfo />
  </UiPermission>
</template>

<script lang="ts" setup>
import UiPermission from 'src/components/common/UiPermission.vue';
import ContactInfo from 'src/components/list/contactInfo/ContactInfo.vue'
</script>
