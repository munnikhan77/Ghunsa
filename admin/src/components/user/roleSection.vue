<template>
  <div class="tw-flex tw-flex-col tw-gap-3">
    <UiFormLabel label="Role" required />
    <div class="tw-flex tw-gap-6">
      <div
        v-for="role in data?.centralRoles"
        :key="role.id"
        class="tw-flex tw-items-center tw-gap-2"
      >
        <input
          :id="`central-${role.id}`"
          v-model="dStore.formData.role_id"
          :value="role.id"
          type="radio"
          name="central-role"
          class="tw-h-4 tw-w-4 tw-text-blue-600 tw-border-gray-300 focus:tw-ring-blue-500 cursor-pointer"
        />
        <label :for="`central-${role.id}`" class="tw-text-sm tw-text-gray-700 cursor-pointer">
          {{ role.name }}
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import { createDynamicStore } from 'src/stores/dynamicCrudStore'

const props = defineProps<{
  data?: any
}>()

const dynamicStore = createDynamicStore(
  props.data?.module_info?.storeName,
  props.data?.module_info?.apiUrlPath,
)

const dStore = dynamicStore()
</script>

<style scoped></style>
