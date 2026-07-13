<template>
  <div class="tw-p-6">
    <UiAccountPageNavbar
      :tablePermission="{
        back_button: true,
      }"
      :title="$t(`${title}`)"
    />
  </div>
  <CreateForm
    @saved="goBack()"
    :route-path="routePath"
    :dynamic-store-name="storeName"
    form-type="add"
    :api-url="apiUrlPath"
  >
    <template #seo_keywords>
      <UiChipInput
        v-model="dStore.formData.seo_keywords"
        label="SEO Keywords"
        :add-button="false"
        :type="'add-unique'"
        :readonly="false"
      />
    </template>
    <template #image>
      <div
        v-if="!dStore.formData.image?.length"
        class="tw-border-2 tw-border-dashed tw-w-full tw-flex tw-justify-center tw-items-center tw-h-40 tw-border-primary-600"
      >
        <UiFilePicker
          v-model="dStore.formData.image"
          api-path="central/medias"
          :data="{
            type: 'upload_multiple',
          }"
          :iconClass="'tw-w-full tw-h-full tw-text-center tw-flex tw-items-center tw-flex-col tw-justify-center'"
        >
          <template #icon>
            <div class="tw-flex tw-justify-center">
              <DynamicHugeIcon :icon-name="ImageUploadIcon" color="#2374E1" :size="32" />
            </div>
            <p class="tw-text-gray-600 tw-cursor-pointer tw-pt-">
              Choose From
              <span class="tw-text-primary-500 tw-font-bold">Media Library</span>
            </p>
          </template>
        </UiFilePicker>
      </div>
      <div v-else>
        <div class="tw-flex tw-flex-wrap tw-pt-2 tw-gap-3">
          <div class="tw-w-52" v-for="(image, index) in dStore.formData.image" :key="index">
            <img
              :src="image?.path"
              :key="index"
              class="tw-h-32 tw-w-full tw-z-0 tw-border tw-object-contain tw-object-center"
            />
            <div
              class="tw-bg-primary-100 tw-w-full tw-p-2 tw-items-center tw-line-clamp-1 tw-flex tw-justify-between"
            >
              <span
                class="S1 tw-text-primary-900 tw-overflow-ellipsis tw-overflow-hidden tw-whitespace-nowrap tw-w-[90%] tw-h-[24px] tw-mt-1"
              >
                {{ image.filename }}
              </span>
              <DynamicHugeIcon
                :icon-name="Edit01Icon"
                :size="20"
                class="tw-cursor-pointer primary q-mr-md text-primary"
                @click="editImage(image, index)"
              />
              <DynamicHugeIcon
                :icon-name="Delete02Icon"
                color="#AE241A"
                :size="20"
                class="tw-cursor-pointer"
              />
            </div>
          </div>

          <div class="tw-w-52 tw-h-full">
            <div
              class="tw-border-2 tw-border-dashed tw-w-full tw-flex tw-justify-center tw-items-center tw-h-40 tw-border-primary-500"
            >
              <UiFilePicker
                v-model="dStore.formData.image"
                api-path="central/medias"
                :data="{
                  type: 'upload_multiple',
                }"
              >
                <template #icon>
                  <div class="tw-flex tw-justify-center">
                    <DynamicHugeIcon :icon-name="ImageAdd01Icon" color="#2374E1" :size="32" />
                  </div>
                  <p class="tw-text-gray-600 tw-cursor-pointer tw-pt-">
                    Add More
                    <span class="tw-text-primary-500 tw-font-bold">Images</span>
                  </p>
                </template>
              </UiFilePicker>
            </div>
          </div>
        </div>
      </div>
    </template>
  </CreateForm>

  <q-dialog v-model="imageCropperDialog">
    <UiImageEditor :image="imageToCrop" @finishCropper="finishCropper" />
  </q-dialog>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import { createDynamicStore } from 'src/stores/dynamicCrudStore'

import UiImageEditor from 'src/components/common/UiImageEditor.vue'
import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'
import UiChipInput from 'components/common/UiChipInput.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import {
  ImageUploadIcon,
  ImageAdd01Icon,
  Edit01Icon,
  Delete02Icon,
} from '@hugeicons-pro/core-stroke-standard'

const router = useRouter()

const routePath = 'admin/blogs/blogcategories'
const apiUrlPath = 'admin/blog-categories'
const title = 'Blog Categories'
const storeName = 'blogCategory'

const dynamicStore = createDynamicStore(storeName, apiUrlPath)
const dStore = dynamicStore()

const goBack = () => {
  router.back()
}

onMounted(() => {
  dStore.formData = {}
})

const imageToCrop = ref('')
const imageToCropIndex = ref(0)
const imageCropperDialog = ref(false)

const editImage = (image: any, ind: any) => {
  imageToCrop.value = image.path
  imageToCropIndex.value = ind
  imageCropperDialog.value = true
}

const finishCropper = (croppedImage: any) => {
  console.log(croppedImage)
  // Make sure formData and imageToCropIndex are defined and accessible
  if (dStore.formData && dStore.formData.image && imageToCropIndex.value !== undefined) {
    dStore.formData.image[imageToCropIndex.value] = croppedImage
  }

  imageCropperDialog.value = false
}

// const handleFileDelete = (image: any) => {
//   publishStore.handleRemoveImage(image)
// }
</script>
