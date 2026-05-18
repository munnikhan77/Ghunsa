<template>
  <div class="tw-flex tw-flex-col tw-gap-4 tw-mt-4">
    <div class="P2-M tw-text-primary-700">Comment</div>

    <div class="tw-h-[80px]" v-if="medias?.length">
      <FilePickerPreview />
    </div>

    <div class="tw-flex tw-gap-3 tw-items-center">
      <UiAvatar :name="user.name" :size="40" :image="user.photo" class="P3-M tw-text-primary" />
      <div class="tw-w-full tw-min-h-[50px]">
        <div class="tw-relative">
          <q-input
            v-model="comment"
            placeholder="Write a comment"
            autogrow
            hide-bottom-space
            outlined
            class="P3 tw-text-gray-300 tw-bg-base-white"
          >
            <template v-slot:append>
              <div
                class="tw-absolute tw-top-1/2 -tw-translate-y-1/2 tw-right-4 tw-flex tw-items-center tw-gap-4"
              >
                <!-- <UiFilePicker
                  :multiple-selection="false"
                  v-model="medias"
                  api-path="central/medias"
                  :data="{
                    type: 'upload_multiple',
                  }"
                >
                  <template>
                    <UiIconButton
                      :dense="true"
                      :huge-icon="Album02Icon"
                      :icon-size="26"
                      icon-color="blue-8"
                      icon-type="rounded"
                    />
                  </template>
                </UiFilePicker> -->

                <UiButton
                  label="Send"
                  :disabled="isSubmitting"
                  :loading="isSubmitting"
                  :paddingX="12"
                  :paddingY="4"
                  :radius="4"
                  @click="sendActivityComments"
                  class="B2 tw-max-h-[26px] tw-text-primary-50 tw-cursor-pointer"
                />
              </div>
            </template>
          </q-input>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'

// import { Album02Icon } from '@hugeicons-pro/core-stroke-standard'

import UiAvatar from 'src/components/common/UiAvatar.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
// import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
// import UiFilePicker from 'sociair-quasar-crud/src/templates/UiFilePicker.vue'
import FilePickerPreview from 'src/assets/images/ghunsa-foundation-logo.jpg'

import { useActivityStore } from 'src/stores/activityStore'

import { useGlobalStore } from 'src/stores/globalStore'
import { useAuthStore } from 'src/stores/auth/authStore'

import type { ActivityComment } from 'src/interfaces/global/activity-comments.interface.ts'

interface Props {
  modelType: string
}

const globalStore = useGlobalStore()

const route = useRoute()

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'refresh'): void
}>()

const { user } = storeToRefs(useAuthStore())
const { medias } = storeToRefs(useActivityStore())

const comment = ref<string>('')
const isSubmitting = ref(false)

const sendActivityComments = async () => {
  isSubmitting.value = true
  const media_ids = medias.value?.map((media: any) => media.id)

  const commentPayload: ActivityComment = {
    model_type: props.modelType,
    model_id: route.params.id as string,
    comment: comment.value,
    public_description: comment.value,
    media_ids: media_ids,
  }

  try {
    await globalStore.addActivityComment(commentPayload)
    comment.value = ''
    medias.value = null
    emit('refresh')
  } catch (error) {
    console.log(error)
  } finally {
    isSubmitting.value = false
  }
}

// const deleteActivityComment = async () => {
//   const commentPayload: ActivityComment = {
//     model_type: props.modelType,
//     model_id: route.params.id as string,
//     comment_id: 1,
//   }

//   try {
//     await globalStore.removeActivityComment(commentPayload)
//   } catch (error) {
//     console.log(error)
//   }
// }
</script>

<style lang="scss" scoped>
:deep(.q-field__control) {
  border-radius: 4px !important;
}
:deep(.q-field__native) {
  padding: 13px 16px !important;
  padding-top: 17px !important;
  padding-right: 120px !important;
}

:deep(.file-picker-preview) {
  display: none;
}
</style>
