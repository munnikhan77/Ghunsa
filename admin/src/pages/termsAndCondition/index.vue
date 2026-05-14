<template>
  <UiPermission :permissions="['view-website-setup']">
    <div class="tw-p-4">
      <h1 class="tw-pt-4 tw-font-bold H4 tw-text-primary-700">Terms And Conditions</h1>

      <CustomAddDescriptionCard
        hide-title
        title="Terms And Conditions"
        apiUrlPath="central/website/manager/terms-and-conditions"
        :detail="{
          id: termsAndCondition?.id,
          key: termsAndCondition?.key,
          description: termsAndCondition?.value,
        }"
        :disable-edit="false"
        @save="handleSave"
      />
    </div>
  </UiPermission>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import CustomAddDescriptionCard from 'src/components/common/CustomAddDescriptionCard.vue'
import { useTermsAndConditionStore } from 'src/stores/terms-condition/termsAndConditionStore'

const store = useTermsAndConditionStore()
const { termsAndCondition } = storeToRefs(store)

onMounted(async () => {
  await store.fetchTermsAndCondition()
})

const handleSave = async (payload: any) => {
  await store.saveTermsAndCondition(payload)
  await store.fetchTermsAndCondition()
}
</script>

<style scoped></style>
