<template>
  <UiPermission :permissions="['view-website-setup']">
    <div class="tw-p-4">
      <h1 class="tw-pt-4 tw-font-bold H4 tw-text-primary-700">Privacy Policy</h1>

      <CustomAddDescriptionCard
        hide-title
        title="Privacy Policy"
        apiUrlPath="central/website/manager/privacy-policy"
        :detail="{
          id: privacyPolicy?.id,
          key: privacyPolicy?.key,
          description: privacyPolicy?.value,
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
import { usePrivacyPolicyStore } from 'src/stores/privacy-policy/privacyPolicyStore'
import UiPermission from 'src/components/common/UiPermission.vue'

const store = usePrivacyPolicyStore()
const { privacyPolicy } = storeToRefs(store)

onMounted(async () => {
  await store.fetchPrivacyPolicy()
})

const handleSave = async (payload: any) => {
  await store.savePrivacyPolicy(payload)
  await store.fetchPrivacyPolicy()
}
</script>

<style scoped></style>
