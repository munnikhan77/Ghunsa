<template>
  <div class="tw-p-4">
    <div class="tw-flex tw-justify-between tw-items-center tw-mb-4">
      <div class="H4 tw-text-primary-700">{{ title }}</div>
      <UiButton label="Save Changes" variant="primary" :loading="saving" @click="save" />
    </div>

    <div v-if="loading" class="tw-text-center tw-py-16 tw-text-gray-500">Loading...</div>

    <div
      v-else
      class="tw-flex tw-flex-col tw-gap-6 tw-border tw-p-4 tw-border-primary-100 tw-rounded-lg tw-bg-white"
    >
      <template v-for="item in settings">
        <div v-if="item.type === 'text'" :key="`${item.key}-text`">
          <UiFormLabel :label="item.label" />
          <InputField class="tw-mt-2" v-model="item.value" :data="{ label: item.label }" />
        </div>

        <div v-else-if="item.type === 'textarea'" :key="`${item.key}-textarea`">
          <UiFormLabel :label="item.label" />
          <InputField
            class="tw-mt-2"
            v-model="item.value"
            :data="{ label: item.label, type: 'textarea' }"
          />
        </div>

        <div
          v-else-if="item.type === 'boolean'"
          :key="`${item.key}-boolean`"
          class="tw-flex tw-items-center tw-gap-3"
        >
          <q-toggle
            :model-value="item.value === '1'"
            @update:model-value="(val) => (item.value = val ? '1' : '0')"
          />
          <span class="tw-text-gray-700">{{ item.label }}</span>
        </div>

        <div v-else-if="item.type === 'image'" :key="`${item.key}-image`">
          <UiFormLabel :label="item.label" />
          <UiFilePicker class="tw-mt-2" v-model="item.upload" label="Select Image" />
          <UiImage
            v-if="!item.upload && item.image"
            :src="item.image"
            class="tw-w-[120px] tw-mt-2 tw-rounded-sm"
            :ratio="1 / 1"
          />
        </div>

        <div
          v-else-if="item.type === 'social_links'"
          :key="`${item.key}-social`"
          class="tw-grid tw-grid-cols-2 tw-gap-4"
        >
          <div v-for="platform in socialPlatforms" :key="platform.key">
            <UiFormLabel :label="platform.label" />
            <InputField
              class="tw-mt-2"
              v-model="item.extra[platform.key]"
              :data="{ label: `${platform.label} URL` }"
            />
          </div>
        </div>
      </template>

      <div v-if="!settings.length" class="tw-text-center tw-text-gray-500 tw-py-8">
        No settings found for this group.
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { Notify } from 'quasar'
import { api } from 'boot/axios'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import UiImage from 'sociair-quasar-crud/src/templates/UiImage.vue'

interface SettingItem {
  key: string
  label: string
  type: string
  value: string | null
  extra: Record<string, string> | unknown[] | null
  image: string | null
  upload?: unknown
}

const props = defineProps<{
  group: string
  title: string
}>()

const socialPlatforms = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'twitter', label: 'X (Twitter)' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'youtube', label: 'YouTube' },
]

const settings = ref<SettingItem[]>([])
const loading = ref(false)
const saving = ref(false)

const fetchSettings = async () => {
  loading.value = true
  try {
    const response = await api.get(`/admin/settings/group/${props.group}`)
    const items: SettingItem[] = response.data.data || []

    settings.value = items.map((item) => ({
      ...item,
      extra: Array.isArray(item.extra) ? {} : (item.extra ?? {}),
      upload: null,
    }))
  } catch (err) {
    console.error(`Failed to load "${props.group}" settings:`, err)
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  try {
    await api.post('/admin/settings/bulk-update', {
      settings: settings.value.map((item) => ({
        key: item.key,
        value: item.value,
        extra: item.extra,
        upload: item.upload,
      })),
    })

    Notify.create({ message: 'Settings saved', color: 'positive', position: 'top-right' })
    await fetchSettings()
  } catch (err) {
    console.error(`Failed to save "${props.group}" settings:`, err)
    Notify.create({ message: 'Failed to save settings', color: 'negative', position: 'top-right' })
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  void fetchSettings()
})
</script>
