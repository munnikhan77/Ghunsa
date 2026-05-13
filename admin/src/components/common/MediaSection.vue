<template>
  <div class="tw-flex tw-items-center tw-gap-2 tw-flex-wrap">
    <div
      v-if="medias.length > 0"
      class="tw-flex tw-gap-2 tw-flex-wrap tw-items-center tw-h-full tw-w-full"
    >
      <div class="tw-h-full tw-w-full tw-aspect-[1/1] tw-relative" v-if="previewedMedia">
        <UiImage
          :src="previewedMedia.path as string"
          fit="cover"
          class="tw-h-full tw-w-full tw-border-[1px] tw-border-solid tw-border-primary-100 tw-rounded tw-cursor-pointer"
          allowClick
        />
        <!-- <DynamicHugeIcon
          :iconName="Cancel01Icon"
          variant="stroke"
          :size="16"
          color="#154687"
          class="tw-cursor-pointer tw-w-[15px] tw-h-[15px] tw-absolute tw--top-1 tw--right-1 tw-bg-base-white tw-rounded-[1.88px] tw-border-[0.5px] tw-border-solid tw-border-primary-100"
          @click="handleConfirmRemoveAttachment(previewedMedia)"
        /> -->
        <IconButton
          :dense="true"
          :button-size="28"
          :huge-icon="Delete02Icon"
          :icon-size="16"
          icon-color="red-8"
          border-color="#F9E0DE"
          background-color="#FDF4F4"
          class="tw-absolute tw-bottom-2 tw-right-12"
          @click="handleConfirmRemoveAttachment(previewedMedia)"
        />

        <IconButton
          dense
          icon-color="blue-8"
          :button-size="28"
          :huge-icon="StarIcon"
          :icon-size="16"
          icon-type="sharp"
          :icon-variant="previewedMedia.tag === featuredTag ? 'solid' : 'stroke'"
          :tooltip="previewedMedia.tag === featuredTag ? '' : 'Set as Feature Image'"
          class="tw-absolute tw-bottom-2 tw-right-3"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="handleUpdateFeaturedMedia(previewedMedia)"
        />
      </div>
      <template v-if="multiple">
        <div
          v-for="(media, index) in medias"
          :key="`${media.id}-${index}`"
          @click="handlePreviewImage(media)"
        >
          <UiImage
            :src="media.path"
            fit="cover"
            :class="
              media.id === previewedMedia?.id
                ? 'tw-h-[64px] tw-w-[64px] tw-border-2 tw-border-solid tw-border-primary tw-rounded tw-cursor-pointer'
                : 'tw-h-[64px] tw-w-[64px] tw-border-[1px] tw-border-solid tw-border-primary-100 tw-rounded tw-cursor-pointer'
            "
          />

          <!-- <DynamicHugeIcon
            :iconName="Cancel01Icon"
            variant="stroke"
            :size="16"
            color="#154687"
            class="tw-cursor-pointer tw-w-[15px] tw-h-[15px] tw-absolute tw--top-1 tw--right-1 tw-bg-base-white tw-rounded-[1.88px] tw-border-[0.5px] tw-border-solid tw-border-primary-100"
            @click="handleConfirmRemoveAttachment(media)"
          /> -->
        </div>
        <UiFilePicker
          v-model="filePickerMedia"
          api-path="central/medias"
          :multiple-selection="false"
          class="tw-flex-grow tw-flex"
          aggregate-type="image"
          @update:modelValue="handleCropDialog"
        >
          <template>
            <IconButton
              :dense="true"
              :button-size="38"
              :huge-icon="PlusSignIcon"
              :icon-size="20"
              icon-color="blue-8"
              border-color="#DEEAFB"
              background-color="#F0F8FE"
            />
          </template>
        </UiFilePicker>
      </template>
    </div>
    <div v-else class="tw-flex-grow tw-flex tw-flex-col">
      <UiFilePicker
        v-model="filePickerMedia"
        api-path="central/medias"
        :multiple-selection="false"
        :iconClass="'tw-w-full tw-text-center tw-flex tw-items-center tw-flex-col tw-justify-center'"
        aggregate-type="image"
        @update:modelValue="handleCropDialog"
      >
        <template>
          <div
            class="tw-border tw-border-dashed tw-flex-grow tw-flex tw-flex-col tw-items-center tw-border-primary tw-p-2 hover:tw-underline tw-decoration-[#5c6a7c] tw-cursor-pointer"
          >
            <div class="tw-flex tw-justify-center">
              <DynamicHugeIcon :icon-name="ImageUploadIcon" color="#2374E1" :size="32" />
            </div>
            <p class="tw-text-gray-600 tw-text-center">
              {{ label }}
              <!-- <span class="tw-text-primary-500 tw-font-bold">Media Library</span> -->
            </p>
          </div>
        </template>
      </UiFilePicker>
    </div>
  </div>

  <UiDialog
    v-model:show="showCropDialog"
    title=""
    persistent
    position="standard"
    :width="'calc(2 / 3 * 100vw)'"
    :max-width="'calc(2 / 3 * 100vw)'"
    @back="handleCropDialog"
  >
    <template #body>
      <UiCustomImageEditor
        class="w-full"
        :image="filePickerMedia?.path"
        @closeCropper="storeCroppedImage"
        :resizable="true"
        :movable="true"
        :adjustStencil="false"
        :aspect-ratio="4 / 3"
        image-restriction="none"
      />
    </template>
  </UiDialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'

import {
  PlusSignIcon,
  Delete02Icon,
  StarIcon,
  ImageUploadIcon,
} from '@hugeicons-pro/core-stroke-standard'

import UiImage from 'src/components/common/UiImage.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import IconButton from 'src/components/common/IconButton.vue'
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'

// import { useProductStore } from 'src/stores/central/productStore'

import type {
  Attachment,
  AttachmentPayload,
  MediaFile,
} from 'src/interfaces/global/attachments.interface'
import { useGlobalStore } from 'src/stores/globalStore'
import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import UiCustomImageEditor from './UiCustomImageEditor.vue'

const route = useRoute()
const globalStore = useGlobalStore()
const medias = ref<Attachment[]>([])
const q = useQuasar()
const isSubmitting = ref(false)
const previewedMedia = ref<Partial<MediaFile> | null>(null)
const filePickerMedia = ref([]) as any
const showCropDialog = ref(false)
const binaryImage = ref()

interface Props {
  addBtn?: boolean
  modelType: string
  modelId?: string
  tag?: string
  featuredTag: string
  multiple?: boolean
  label?: string
  crop?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  addBtn: false,
  tag: 'MEDIA',
  multiple: true,
  label: 'Select Image',
})

const getAttachments = async () => {
  try {
    const response = await globalStore.fetchAttachments(
      props.modelType,
      props.modelId ?? (route.params.id as string),
    )
    medias.value = response?.data?.data
    previewedMedia.value =
      medias.value?.find((m: any) => m.tag === props.featuredTag) || medias.value?.[0] || null
  } catch (error) {
    console.log(error)
  }
}

watch(
  () => route.params.id,
  () => {
    getAttachments()
  },
)

watch(
  () => filePickerMedia.value,
  async (newVal) => {
    if (newVal && newVal.id && !props.crop) {
      await handleAddMedia()
    }
  },
  { immediate: true, deep: true },
)

const storeCroppedImage = (file: File) => {
  console.log(file)
  binaryImage.value = file
  handleAddMedia(true)
  handleCropDialog()
}

const handleAddMedia = async (isBinaryImageUpload?: boolean) => {
  const formData = new FormData()

  formData.append('model_type', props.modelType)
  formData.append('model_id', props.modelId ?? (route.params.id as string))
  formData.append('media_id', String(filePickerMedia.value.id))
  formData.append('tag', props.tag)

  if (isBinaryImageUpload && binaryImage.value) {
    formData.append('binary', binaryImage.value) // this is your File
  }

  if (medias.value.length === 0) {
    formData.append('featured_tag', props.featuredTag)
  }

  isSubmitting.value = true

  try {
    await globalStore.addAttachments(formData)
    getAttachments()
    filePickerMedia.value = []
  } catch (error) {
    console.log(error)
  } finally {
    isSubmitting.value = false
  }
}

const handleConfirmRemoveAttachment = (media: any) => {
  q.dialog({
    title: 'Confirm',
    message: `Are you sure you want to delete this image?`,
    color: 'primary',
    ok: `Yes`,
    cancel: true,
    persistent: true,
  }).onOk(() => {
    handleRemoveMedia(media.id)
  })
}

const handleRemoveMedia = async (media_id: number) => {
  const attachmentPayload: AttachmentPayload = {
    model_type: props.modelType,
    model_id: props.modelId ?? (route.params.id as string),
    media_id: media_id,
  }

  try {
    await globalStore.removeAttachments(attachmentPayload)
    getAttachments()
  } catch (error) {
    console.log(error)
  }
}

const handleUpdateFeaturedMedia = async (media: any) => {
  if (media.tag === props.featuredTag) {
    return
  }

  const attachmentPayload: AttachmentPayload = {
    model_type: props.modelType,
    model_id: route.params.id as string,
    media_id: media.id,
    tag: props.tag,
    featured_tag: props.featuredTag,
  }

  try {
    await globalStore.updateFeaturedMedia(attachmentPayload)
    getAttachments()
  } catch (error) {
    console.log(error)
  }
}

const handlePreviewImage = (media: any) => {
  previewedMedia.value = media
}

const handleCropDialog = () => {
  if (props?.crop) {
    showCropDialog.value = !showCropDialog.value
  }
}

watch(
  () => props.modelType,
  () => {
    if (props.modelType) {
      getAttachments()
    }
  },
  { immediate: true, deep: true },
)
</script>

<style scoped>
:deep(.file-picker-preview) {
  display: none;
}
</style>
