<template>
  <UiPermission :permissions="['view-social-links']">
    <div class="tw-p-4">
      <div class="H4 tw-text-primary-700 tw-py-4">Social Links</div>
      <div
        class="tw-flex tw-flex-col tw-gap-4 tw-border tw-p-4 tw-border-primary-100 tw-bg-white tw-rounded"
      >
        <div
          v-for="row in rows"
          :key="row.name"
          class="tw-flex tw-items-center tw-gap-4 tw-p-2 tw-rounded tw-border-gray-200"
        >
          <img :src="row.profile_icon" class="tw-w-10 tw-h-10" />

          <div class="tw-font-medium tw-w-[150px]">{{ row.name }}</div>

          <div class="tw-flex tw-gap-2 tw-items-center tw-flex-1">
            <InputField
              class="tw-bg-white tw-flex-1"
              v-model="row.link"
              :data="{
                label: 'Enter link',
                type: 'text',
                disabled: editingSocialMedia !== row.name,
              }"
            />

            <div v-if="editingSocialMedia === row.name" class="tw-flex tw-gap-2">
              <UiButton label="Save" variant="primary" @click="handleSave(row.link, row.name)" />
            </div>

            <div v-else>
              <div v-if="row.link?.length" class="tw-flex tw-gap-3">
                <div class="tw-p-[10px] tw-rounded tw-border-primary-100 tw-bg-primary-50">
                  <DynamicHugeIcon
                    :iconName="LinkSquare02Icon"
                    variant="stroke"
                    :size="24"
                    color="#2374E1"
                  />
                </div>

                <div
                  class="tw-p-[10px] tw-rounded tw-border-primary-100 tw-bg-primary-50 tw-cursor-pointer"
                  @click="handleEdit(row.name)"
                >
                  <DynamicHugeIcon
                    :iconName="PencilEdit01Icon"
                    variant="stroke"
                    :size="24"
                    color="#2374E1"
                  />
                </div>

                <div
                  class="tw-p-[10px] tw-border tw-rounded tw-border-error-100 tw-bg-error-50 tw-cursor-pointer"
                  @click="confirmDelete(row)"
                >
                  <DynamicHugeIcon
                    :iconName="Unlink04Icon"
                    variant="stroke"
                    :size="24"
                    color="#D92D20"
                  />
                </div>
              </div>

              <UiButton label="Add" variant="secondary" @click="handleEdit(row.name)" v-else />
            </div>
          </div>
        </div>
      </div>

      <!-- Delete Confirmation Dialog -->
      <q-dialog v-model="showDeleteConfirm" persistent>
        <q-card class="tw-p-4 tw-w-full tw-max-w-[400px]">
          <q-card-section>
            <div class="H5 tw-mb-4">Confirm Deletion</div>
            <div>
              Are you sure you want to delete the social link for
              <b>{{ deleteTarget?.name }}</b
              >?
            </div>
          </q-card-section>

          <q-card-actions align="right">
            <UiButton label="Cancel" variant="secondary" @click="showDeleteConfirm = false" />
            <UiButton label="Delete" variant="error" @click="handleDelete" />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </div>
  </UiPermission>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { Notify } from 'quasar'

import {
  LinkSquare02Icon,
  PencilEdit01Icon,
  Unlink04Icon,
} from '@hugeicons-pro/core-stroke-standard'

import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'

import facebookicon from 'src/assets/svgs/FacebookIcon.svg'
import instagramicon from 'src/assets/svgs/instagram.svg'
import linkedInicon from 'src/assets/svgs/linkedin.svg'
import youtubeicon from 'src/assets/svgs/youtube.svg'
import xicon from 'src/assets/svgs/X.svg'
import { useSocialLinksStore } from 'src/stores/social-links/socialLinkStore'

const store = useSocialLinksStore()
const { socialLinks } = storeToRefs(store)

const rows = ref([
  { profile_icon: facebookicon, name: 'Facebook', link: '' },
  { profile_icon: instagramicon, name: 'Instagram', link: '' },
  { profile_icon: xicon, name: 'Twitter', link: '' },
  { profile_icon: linkedInicon, name: 'LinkedIn', link: '' },
  { profile_icon: youtubeicon, name: 'YouTube', link: '' },
])

const editingSocialMedia = ref<string | null>(null)
const showDeleteConfirm = ref(false)
const deleteTarget = ref<{ name: string; link: string } | null>(null)

onMounted(async () => {
  await store.fetchSocialLinks()
  if (socialLinks.value) {
    rows.value = rows.value.map((row) => ({
      ...row,
      link: socialLinks.value[row.name.toLowerCase()] || '',
    }))
  }
})

const handleEdit = (name: string) => {
  editingSocialMedia.value = name
}

const handleSave = async (link: string, name: string) => {
  try {
    const updatedLinks = {
      ...socialLinks.value,
      [name.toLowerCase()]: link,
    }
    await store.saveSocialLinks(updatedLinks)
    Notify.create({ message: 'Link saved', color: 'positive', position: 'top-right' })
  } catch (error) {
    console.error('Error while saving link', error)
  } finally {
    editingSocialMedia.value = null
  }
}

const confirmDelete = (row: { name: string; link: string }) => {
  deleteTarget.value = row
  showDeleteConfirm.value = true
}

const handleDelete = async () => {
  if (!deleteTarget.value) return

  try {
    const updatedLinks = { ...store.socialLinks }
    delete updatedLinks[deleteTarget.value.name.toLowerCase()]

    await store.saveSocialLinks(updatedLinks)

    rows.value = rows.value.map((r) =>
      r.name.toLowerCase() === deleteTarget.value?.name.toLowerCase() ? { ...r, link: '' } : r,
    )

    Notify.create({
      message: `${deleteTarget.value.name} link deleted successfully.`,
      color: 'positive',
      position: 'top-right',
    })
  } catch (error) {
    console.error('Error deleting link:', error)
    Notify.create({
      message: 'Failed to delete link.',
      color: 'negative',
      position: 'top-right',
    })
  } finally {
    showDeleteConfirm.value = false
    deleteTarget.value = null
  }
}

watch(
  () => store.socialLinks,
  (newVal) => {
    if (newVal) {
      rows.value = rows.value.map((item) => ({
        ...item,
        link: newVal[item.name.toLowerCase()] || '',
      }))
    }
  },
  { deep: true, immediate: true },
)
</script>
