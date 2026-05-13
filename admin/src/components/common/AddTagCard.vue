<template>
  <div class="tw-flex tw-flex-col">
    <div v-if="$slots.default">
      <slot @click="showForm = true" />

      <AssignTagsMenu
        ref="assignMenuRef"
        v-model="showAssignMenu"
        v-model:modelSelectedOptions="selectedOptions"
        api-endpoint="central/tags-list/simple-list"
        title="Tags"
        list-label="Tags"
        btn-label="Add New Tag"
        :query="{
          model_type: modelType,
          model_id: (props.modelId as string) || (route.params.id as string),
        }"
        @add="showForm = true"
        @add-option="handleAddOption"
        @remove-option="handleRemoveOption"
      />
    </div>

    <div v-else class="tw-flex tw-flex-col tw-py-3">
      <div class="tw-flex tw-items-center tw-justify-between">
        <div
          v-if="!contextMenuMode"
          class="S1"
          :class="labelClass ? labelClass : 'tw-text-gray-500'"
        >
          Tags
        </div>

        <UiIconButton
          v-if="!contextMenuMode"
          dense
          icon-color="primary"
          :huge-icon="Add01Icon"
          icon-variant="solid"
        >
          <AssignTagsMenu
            ref="assignMenuRef"
            v-model="showAssignMenu"
            v-model:modelSelectedOptions="selectedOptions"
            api-endpoint="central/tags-list/simple-list"
            title="Tags"
            list-label="Tags"
            btn-label="Add New Tag"
            :query="{
              model_type: modelType,
              model_id: (props.modelId as string) || (route.params.id as string),
            }"
            @add="showForm = true"
            @add-option="handleAddOption"
            @remove-option="handleRemoveOption"
          />
        </UiIconButton>

        <AssignTagsMenu
          v-else
          ref="assignMenuRef"
          v-model="showAssignMenu"
          v-model:modelSelectedOptions="selectedOptions"
          :offset="[60, 0]"
          api-endpoint="central/tags-list/simple-list"
          title="Tags"
          list-label="Tags"
          btn-label="Add New Tag"
          :query="{
            model_type: modelType,
            model_id: (props.modelId as string) || (route.params.id as string),
          }"
          @add="showForm = true"
          @add-option="handleAddOption"
          @remove-option="handleRemoveOption"
        />
      </div>

      <div class="tw-flex tw-gap-2 tw-flex-wrap" v-if="!contextMenuMode">
        <AssignChip
          v-for="(d, index) in selectedOptions"
          :key="index"
          :data="d"
          remove-btn
          @remove="removeAssign(index)"
        />
      </div>
    </div>

    <UiDialog
      v-model:show="showForm"
      title="Add New Tag"
      persistent
      maximized
      position="right"
      :width="'calc(2 / 3 * 100vw)'"
      :max-width="'calc(2 / 3 * 100vw)'"
    >
      <template #body>
        <q-form ref="formRef" @submit.prevent="submitForm">
          <div class="tw-grid tw-grid-cols-12 tw-gap-4">
            <div class="tw-flex tw-flex-col tw-gap-2 tw-col-span-12">
              <AssignChip :data="form" :remove-btn="false" />
            </div>
            <div class="tw-flex tw-flex-col tw-gap-2 tw-col-span-12">
              <UiFormLabel label="Name" required />

              <InputField
                class="tw-bg-white"
                v-model="form.name"
                :data="{ label: 'Name', type: 'text' }"
              />
            </div>

            <div class="tw-flex tw-flex-col tw-gap-2 tw-col-span-12">
              <UiFormLabel label="Type" required />

              <InputField
                class="tw-bg-white"
                disable
                v-model="form.type"
                :data="{ label: 'Type', type: 'text' }"
              />
            </div>
            <div class="tw-flex tw-flex-col tw-gap-2 tw-col-span-12">
              <UiFormLabel label="Type" required />

              <q-input
                v-model="form.color"
                outlined
                placeholder="Pick Color"
                label="Pick Color"
                type="text"
              >
                <template v-slot:append>
                  <q-icon name="colorize" class="cursor-pointer">
                    <q-popup-proxy
                      ref="colorPicker"
                      cover
                      transition-show="scale"
                      transition-hide="scale"
                    >
                      <q-color v-model="form.color" />
                    </q-popup-proxy>
                  </q-icon>
                </template>
              </q-input>
            </div>
            <div class="tw-flex tw-col-span-12 tw-justify-end tw-mt-5">
              <UiButton :loading="isLoading" label="Save" type="submit" />
            </div>
          </div>
        </q-form>
      </template>
    </UiDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useQuasar } from 'quasar'

import { Add01Icon } from '@hugeicons-pro/core-stroke-standard'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import InputField from 'sociair-quasar-crud/src/templates/InputField.vue'
import UiFormLabel from 'sociair-quasar-crud/src/templates/UiFormLabel.vue'
import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import AssignTagsMenu from 'src/components/common/AssignTagsMenu.vue'
import AssignChip from 'src/components/common/AssignChip.vue'

import { useGlobalStore } from 'src/stores/globalStore'

import type { AssignTags, TagForm } from 'src/interfaces/global/tags.interface'

interface Option {
  [key: string]: any
}

interface Props {
  addBtn?: boolean
  modelType: string
  modelId?: string | string[] | undefined | number
  labelClass?: string
  contextMenuMode?: boolean
  modelValue?: boolean
  initialFetch?: boolean
}

const globalStore = useGlobalStore()
const route = useRoute()
const $q = useQuasar()
const colorPicker = ref(null)
const props = withDefaults(defineProps<Props>(), {
  addBtn: false,
  modelId: '',
  contextMenuMode: false,
  modelValue: false,
  initialFetch: true,
})
// const emit = defineEmits(['update:modelValue'])
const emit = defineEmits(['updated'])

const assignMenuRef = ref<InstanceType<typeof AssignTagsMenu> | null>(null)
const showAssignMenu = ref(false)
const showForm = ref(false)
const isLoading = ref(false)
const selectedOptions = ref<Option[]>([])
const form = ref<TagForm>({
  name: '',
  type: '',
  color: '',
})

watch(
  () => props.modelValue,
  (newVal) => {
    if (props.contextMenuMode) {
      showAssignMenu.value = newVal
    }
  },
)

// watch(
//   () => showAssignMenu.value,
//   (newVal) => {
//     if (props.contextMenuMode) {
//       emit('update:modelValue', newVal)
//     }
//   },
// )

const getAssignedTags = async () => {
  try {
    const response = await globalStore.fetchAssignedTags(
      props.modelType,
      (props.modelId as string) || (route.params.id as string),
    )
    if (response?.data?.data) {
      selectedOptions.value = response?.data?.data
    }
  } catch (error) {
    console.log(error)
  }
}

watch(
  [() => props.modelId, () => props.modelType],
  () => {
    form.value.type = props.modelType

    if (
      ((props.modelId as string) || (route.params.id as string)) &&
      props.modelType &&
      props.initialFetch
    ) {
      getAssignedTags()
    }
  },
  { immediate: true },
)

const handleAddOption = async (option: Option) => {
  const _assignTags: AssignTags = {
    model_type: props.modelType,
    model_id: (props.modelId as string) || (route.params.id as string),
    tags: [option.tag_id],
  }

  try {
    await globalStore.assignTags(_assignTags)
    emit('updated', selectedOptions.value)
  } catch (error) {
    console.error(error)
    selectedOptions.value = selectedOptions.value.filter((item) => item.tag_id !== option.tag_id)
  }
}

const handleRemoveOption = async (option: Option) => {
  const _assignTags: AssignTags = {
    model_type: props.modelType,
    model_id: (props.modelId as string) || (route.params.id as string),
    tags: [option.tag_id],
  }

  try {
    await globalStore.removeTags(_assignTags)
    emit('updated', selectedOptions.value)
  } catch (error) {
    console.log(error)
  }
}

const submitForm = async () => {
  isLoading.value = true

  try {
    const response = await globalStore.postTag(form.value)

    const newTag = response?.data

    if (newTag) {
      const tagOption = {
        tag_id: newTag.tag_id,
        name: newTag.name,
        slug: null,
      }

      await handleAddOption(tagOption)
      assignMenuRef.value?.refresh()
      showForm.value = false
      selectedOptions.value.push(tagOption)
      form.value.name = ''
      emit('updated', selectedOptions.value)
    }
  } catch (error) {
    console.error('Error creating or assigning tag:', error)
  } finally {
    isLoading.value = false
  }
}

const removeAssign = (index: number) => {
  const removedOption = selectedOptions.value[index] as Option

  console.log('removedOption', removedOption)

  $q.dialog({
    title: 'Confirm',
    message: `Are you sure you want to remove tag ${removedOption.name}?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await handleRemoveOption(removedOption)
      selectedOptions.value = selectedOptions.value.filter((_, i) => i !== index)
      emit('updated', selectedOptions.value)
    } catch (error) {
      console.error('Error removing tag:', error)
    }
  })
}
</script>
