<template>
  <UiDialog
    position="standard"
    :persistent="true"
    :maximized="$q.screen.lt.md"
    v-model:show="dialogModel"
    :closeBtn="false"
  >
    <template #body>
      <div class="tw-flex tw-flex-col tw-items-center tw-text-center tw-gap-6 tw-px-6 tw-py-6">
        <div class="tw-flex tw-items-center tw-justify-center tw-w-32 tw-h-32 tw-rounded-full tw-bg-red-50">
          <DynamicHugeIcon :iconName="Alert02Icon" :size="90" color="#dc2626" />
        </div>

        <div class="tw-flex tw-flex-col tw-gap-1">
          <p class="tw-text-base tw-font-semibold tw-text-gray-900">Subscription Expired</p>
          <p class="tw-text-sm tw-text-gray-400">
            {{ tenantName }}'s <span class="tw-text-gray-600">{{ subscriptionName }}</span> subscription has expired
          </p>
        </div>

        <UiButton
          label="Update Subscription"
          :icon="Edit01Icon"
          :height="44"
          :radius="10"
          @click="handleUpdate"
        />
      </div>
    </template>
  </UiDialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { Alert02Icon, Edit01Icon } from '@hugeicons-pro/core-stroke-standard'

import UiDialog from './UiDialog.vue'
import UiButton from './UiButton.vue'
import DynamicHugeIcon from './DynamicHugeIcon.vue'

const props = defineProps<{
  modelValue: boolean
  tenantName?: string
  subscriptionName?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [boolean]
  'update-click': []
}>()

const $q = useQuasar()

const dialogModel = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})

const handleUpdate = () => {
  emit('update-click')
  dialogModel.value = false
}
</script>
