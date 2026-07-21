<template>
  <div class="tw-flex tw-flex-col tw-gap-2 tw-py-3">
    <div class="tw-flex tw-items-center tw-justify-between">
      <div
        :class="boldHeading ? 'P2-M tw-text-primary-700' : 'S1 tw-text-gray-500'"
        v-if="!hideTitle"
      >
        {{ title ?? 'Description' }}
      </div>
    </div>
    <div>
      <UiTipTapEditor
        v-model:modelValue="description"
        :isDescriptionBox="true"
        ref="editorRef"
        :disable-edit="props.disableEdit || !isEditable"
        @on-focus="toggleEdit"
      />
    </div>
    <div class="tw-flex tw-gap-2 tw-justify-end" v-if="isEditable">
      <UiButton label="Cancel" variant="error" @click="handleCancel" />
      <UiButton label="Save" @click="handleSave" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { api } from 'boot/axios'
import { nextTick, onMounted, ref, watch } from 'vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiTipTapEditor from './UiTipTapEditor.vue'
import { Notify } from 'quasar'
interface Detail {
  id: number | null
  key: string | null
  description: string
}

interface Props {
  detail?: Detail
  apiUrlPath: string
  editorType?: string
  disableEdit?: boolean
  boldHeading?: boolean
  hideTitle?: boolean
  title?: string
}

const props = withDefaults(defineProps<Props>(), {
  detail: () => ({
    id: null,
    key: null,
    description: '',
  }),
  apiUrlPath: '',
  editorType: 'tiptap',
})

defineEmits<{
  (e: 'refresh'): void
}>()

const descriptionRef = ref<HTMLElement | null>(null)
const isLoading = ref(false)
const description = ref('')
const showFullText = ref(false)
const isOverflowing = ref(false)
const showModal = ref(false)
const showButtons = ref(false)
const editorRef = ref()
const isEditable = ref(true)

watch(
  () => props.detail,
  () => {
    description.value = props.detail.description
  },
  { immediate: true },
)

watch([description, showFullText], () => {
  nextTick(checkOverflow)
})

const updateDescription = async (id: number, key: string | null, descriptionValue: string) => {
  try {
    await api.post(`${props.apiUrlPath}`, {
      [key]: descriptionValue,
    })
  } catch (error) {
    console.log('Error while updating description', error)
    description.value = props.detail?.description ?? ''
  }
}

const handleSave = async () => {
  if (description.value === props.detail.description) {
    return
  }

  isLoading.value = true

  try {
    await updateDescription(
      props.detail.id as number,
      props.detail.key as string | null,
      description.value,
    )
    Notify.create({
      message: 'Data updated successfully',
      color: 'positive',
      position: 'bottom',
    })
    if (editorRef.value?.showIcons) {
      editorRef.value.showIcons = false
    }
    showButtons.value = false
  } catch (error) {
    description.value = props.detail?.description ?? ''
    console.log(error)
  } finally {
    isLoading.value = false
    showModal.value = false
  }
}

const checkOverflow = () => {
  const el = descriptionRef.value
  if (!el) return
  isOverflowing.value = el.scrollHeight > el.clientHeight
}

const handleCancel = () => {
  if (editorRef.value?.showIcons) {
    editorRef.value.showIcons = false
  }
  showButtons.value = false
  isEditable.value = false
  description.value = props.detail?.description ?? ''
}

const toggleEdit = () => {
  if (props.disableEdit) return
  showButtons.value = !showButtons.value
}

window.addEventListener('resize', () => {
  nextTick(checkOverflow)
})

onMounted(() => {
  if (props.disableEdit) {
    isEditable.value = false
  }
  nextTick(checkOverflow)
})
</script>
