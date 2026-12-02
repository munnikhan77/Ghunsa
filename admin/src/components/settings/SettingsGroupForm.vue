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
          <div class="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3 tw-mt-2">
            <InputField v-model="item.value" :data="{ placeholder: `${item.label} (English)` }" />
            <InputField v-model="item.value_ne" :data="{ placeholder: `${item.label} (नेपाली)` }" />
          </div>
        </div>

        <div v-else-if="item.type === 'textarea'" :key="`${item.key}-textarea`">
          <UiFormLabel :label="item.label" />
          <div class="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3 tw-mt-2">
            <InputField
              v-model="item.value"
              :data="{ placeholder: `${item.label} (English)`, type: 'textarea' }"
            />
            <InputField
              v-model="item.value_ne"
              :data="{ placeholder: `${item.label} (नेपाली)`, type: 'textarea' }"
            />
          </div>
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

          <UiFilePicker
            v-if="item.upload || !item.image"
            class="tw-mt-2"
            v-model="item.upload"
            label="Select Image"
          />

          <div v-else class="tw-relative tw-inline-block tw-mt-2">
            <img
              :src="item.image"
              class="tw-max-w-[240px] tw-max-h-[140px] tw-w-auto tw-h-auto tw-rounded-sm tw-object-contain tw-border tw-border-gray-200"
            />
            <UiIconButton
              :huge-icon="Delete02Icon"
              :dense="true"
              :button-size="30"
              :icon-size="16"
              icon-variant="stroke"
              icon-color="#D92D20"
              border-color="#F9E0DE"
              background-color="#FDF4F4"
              class="tw-absolute tw-top-1 tw-right-1"
              @click="item.image = null"
            />
          </div>
        </div>

        <div v-else-if="item.type === 'links'" :key="`${item.key}-links`">
          <UiFormLabel :label="item.label" />

          <div class="tw-flex tw-flex-col tw-gap-3 tw-mt-2">
            <div
              v-for="(row, index) in item.linkRows"
              :key="index"
              class="tw-flex tw-flex-col md:tw-flex-row md:tw-items-center tw-gap-2"
            >
              <InputField
                class="tw-flex-1"
                v-model="row.label"
                :data="{ placeholder: 'Label (English)' }"
              />
              <InputField
                class="tw-flex-1"
                v-model="row.label_ne"
                :data="{ placeholder: 'Label (नेपाली)' }"
              />
              <InputField
                class="tw-flex-1"
                v-model="row.to"
                :data="{ placeholder: 'Path or URL, e.g. /about' }"
              />
              <div class="tw-flex tw-items-center tw-gap-1 tw-flex-shrink-0">
                <UiIconButton
                  :huge-icon="ArrowUp01Icon"
                  :dense="true"
                  :button-size="36"
                  :icon-size="18"
                  icon-variant="stroke"
                  :disable="index === 0"
                  @click="moveLinkRow(item, index, -1)"
                />
                <UiIconButton
                  :huge-icon="ArrowDown01Icon"
                  :dense="true"
                  :button-size="36"
                  :icon-size="18"
                  icon-variant="stroke"
                  :disable="index === (item.linkRows?.length ?? 0) - 1"
                  @click="moveLinkRow(item, index, 1)"
                />
                <UiIconButton
                  :huge-icon="Delete02Icon"
                  :dense="true"
                  :button-size="36"
                  :icon-size="18"
                  icon-variant="stroke"
                  icon-color="#D92D20"
                  border-color="#F9E0DE"
                  background-color="#FDF4F4"
                  @click="removeLinkRow(item, index)"
                />
              </div>
            </div>

            <UiButton
              label="+ Add Link"
              variant="secondary"
              class="tw-self-start"
              @click="addLinkRow(item)"
            />
          </div>
        </div>

        <div v-else-if="item.type === 'social_links'" :key="`${item.key}-social`">
          <UiFormLabel :label="item.label" />

          <div class="tw-flex tw-flex-col tw-gap-3 tw-mt-2">
            <div
              v-for="(row, index) in item.rows"
              :key="index"
              class="tw-flex tw-items-center tw-gap-2"
            >
              <q-select
                outlined
                dense
                emit-value
                map-options
                v-model="row.key"
                :options="availablePlatformOptions(item, row.key)"
                option-label="label"
                option-value="key"
                class="tw-w-48 tw-bg-white tw-flex-shrink-0"
              />
              <InputField class="tw-flex-1" v-model="row.value" :data="{ placeholder: 'URL' }" />
              <UiIconButton
                :huge-icon="Delete02Icon"
                :dense="true"
                :button-size="36"
                :icon-size="18"
                icon-variant="stroke"
                icon-color="#D92D20"
                border-color="#F9E0DE"
                background-color="#FDF4F4"
                @click="removeSocialRow(item, index)"
              />
            </div>

            <UiButton
              label="+ Add Social Link"
              variant="secondary"
              class="tw-self-start"
              :disabled="item.rows.length >= socialPlatforms.length"
              @click="addSocialRow(item)"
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
import {
  Delete02Icon,
  ArrowUp01Icon,
  ArrowDown01Icon,
} from '@hugeicons-pro/core-stroke-standard'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

interface SocialRow {
  key: string
  value: string
}

interface LinkRow {
  label: string
  label_ne: string
  to: string
}

interface SettingItem {
  key: string
  label: string
  type: string
  value: string | null
  value_ne: string | null
  extra: Record<string, string> | unknown[] | null
  image: string | null
  upload?: unknown
  rows?: SocialRow[]
  linkRows?: LinkRow[]
}

const props = defineProps<{
  group: string
  title: string
}>()

const socialPlatforms = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'tiktok', label: 'TikTok' },
  { key: 'whatsapp', label: 'WhatsApp' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'twitter', label: 'Twitter/X' },
]

const availablePlatformOptions = (item: SettingItem, currentKey: string) => {
  const usedKeys = new Set(
    (item.rows ?? []).map((row) => row.key).filter((key) => key && key !== currentKey),
  )
  return socialPlatforms.filter((platform) => !usedKeys.has(platform.key))
}

const addSocialRow = (item: SettingItem) => {
  if (!item.rows) item.rows = []
  item.rows.push({ key: '', value: '' })
}

const removeSocialRow = (item: SettingItem, index: number) => {
  item.rows?.splice(index, 1)
}

const addLinkRow = (item: SettingItem) => {
  if (!item.linkRows) item.linkRows = []
  item.linkRows.push({ label: '', label_ne: '', to: '' })
}

const removeLinkRow = (item: SettingItem, index: number) => {
  item.linkRows?.splice(index, 1)
}

// Footer links render in stored order, so editors need to reorder them here.
const moveLinkRow = (item: SettingItem, index: number, direction: -1 | 1) => {
  const rows = item.linkRows
  if (!rows) return

  const target = index + direction
  if (target < 0 || target >= rows.length) return

  const [row] = rows.splice(index, 1)
  if (row) rows.splice(target, 0, row)
}

const settings = ref<SettingItem[]>([])
const loading = ref(false)
const saving = ref(false)

const fetchSettings = async () => {
  loading.value = true
  try {
    const response = await api.get(`/admin/settings/group/${props.group}`)
    const items: SettingItem[] = response.data.data || []

    settings.value = items.map((item) => {
      // `links` keeps an ordered array in `extra`; everything else keeps an
      // object, and an empty JSON array arrives for both when never saved.
      const rawExtra = item.extra ?? {}
      const linkRows =
        item.type === 'links'
          ? (Array.isArray(rawExtra) ? rawExtra : Object.values(rawExtra)).map((row) => {
              const link = (row ?? {}) as Partial<LinkRow>
              return {
                label: String(link.label ?? ''),
                label_ne: String(link.label_ne ?? ''),
                to: String(link.to ?? ''),
              }
            })
          : undefined

      const extra = Array.isArray(rawExtra) ? {} : rawExtra

      return {
        ...item,
        extra,
        upload: null,
        rows:
          item.type === 'social_links'
            ? Object.entries(extra).map(([key, value]) => ({ key, value: String(value ?? '') }))
            : undefined,
        linkRows,
      }
    })
  } catch (err) {
    console.error(`Failed to load "${props.group}" settings:`, err)
  } finally {
    loading.value = false
  }
}

const extraPayload = (item: SettingItem) => {
  if (item.type === 'social_links') {
    return Object.fromEntries(
      (item.rows ?? []).filter((row) => row.key).map((row) => [row.key, row.value]),
    )
  }

  if (item.type === 'links') {
    return (item.linkRows ?? [])
      .filter((row) => row.label.trim() || row.to.trim())
      .map((row) => ({
        label: row.label.trim(),
        label_ne: row.label_ne.trim(),
        to: row.to.trim(),
      }))
  }

  return item.extra
}

const save = async () => {
  saving.value = true
  try {
    await api.post('/admin/settings/bulk-update', {
      settings: settings.value.map((item) => ({
        key: item.key,
        value: item.value,
        value_ne: item.value_ne,
        extra: extraPayload(item),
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
