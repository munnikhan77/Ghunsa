<template>
  <div class="tw-flex tw-flex-col tw-border tw-border-[#DEEAFB] tw-rounded-md">
    <div class="tw-flex tw-border-b tw-border-b-[#DEEAFB]" v-if="showIcons">
      <UiIconButton
        dense
        :icon-color="isFormatActive('bold') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextBoldIcon"
        tooltip="Bold"
        :disable="!editor?.can().chain().focus().toggleBold().run()"
        @click="toggleFormat('Bold')"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('italic') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextItalicIcon"
        tooltip="Italic"
        :disable="!editor?.can().chain().focus().toggleItalic().run()"
        @click="editor?.chain().focus().toggleItalic().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('underline') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextUnderlineIcon"
        tooltip="Underline"
        :disable="!editor?.can().chain().focus().toggleUnderline().run()"
        @click="editor?.chain().focus().toggleUnderline().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('strike') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextStrikethroughIcon"
        tooltip="StrikeThrough"
        :disable="!editor?.can().chain().focus().toggleStrike().run()"
        @click="editor?.chain().focus().toggleStrike().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('code') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="SourceCodeIcon"
        tooltip="Code"
        :disable="!editor?.can().chain().focus().toggleCode().run()"
        @click="editor?.chain().focus().toggleCode().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        :icon-color="isFormatActive('highlight') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="PencilIcon"
        tooltip="Highlight"
        :disable="!editor?.can().chain().focus().toggleHighlight().run()"
        @click="editor?.chain().focus().toggleHighlight().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        :icon-color="editor?.isActive('heading', { level: 1 }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="Heading01Icon"
        tooltip="Heading 1"
        :disable="!editor?.can().chain().focus().toggleHeading({ level: 1 }).run()"
        @click="editor?.chain().focus().toggleHeading({ level: 1 }).run()"
      />

      <UiIconButton
        dense
        :icon-color="editor?.isActive('heading', { level: 2 }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="Heading02Icon"
        tooltip="Heading 2"
        :disable="!editor?.can().chain().focus().toggleHeading({ level: 2 }).run()"
        @click="editor?.chain().focus().toggleHeading({ level: 2 }).run()"
      />

      <UiIconButton
        dense
        :icon-color="editor?.isActive('heading', { level: 3 }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="Heading03Icon"
        tooltip="Heading 3"
        :disable="!editor?.can().chain().focus().toggleHeading({ level: 3 }).run()"
        @click="editor?.chain().focus().toggleHeading({ level: 3 }).run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('paragraph') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="ParagraphIcon"
        tooltip="Paragraph"
        @click="editor?.chain().focus().setParagraph().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('orderedList') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="LeftToRightListNumberIcon"
        tooltip="Ordered List"
        :disable="!editor?.can().chain().focus().toggleOrderedList().run()"
        @click="editor?.chain().focus().toggleOrderedList().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('bulletList') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="LeftToRightListBulletIcon"
        tooltip="Bullet List"
        :disable="!editor?.can().chain().focus().toggleBulletList().run()"
        @click="editor?.chain().focus().toggleBulletList().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('codeBlock') ? 'primary' : 'black'"
        :icon-size="16"
        :huge-icon="SourceCodeSquareIcon"
        tooltip="Code Block"
        :disable="!editor?.can().chain().focus().toggleCodeBlock().run()"
        @click="editor?.chain().focus().toggleCodeBlock().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="KeyframeAlignHorizontalIcon"
        tooltip="Horizontal Rule"
        @click="editor?.chain().focus().setHorizontalRule().run()"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive('blockquote') ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="QuoteUpIcon"
        tooltip="Blockquote"
        @click="editor?.chain().focus().toggleBlockquote().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextWrapIcon"
        tooltip="Hard Break"
        @click="editor?.chain().focus().setHardBreak().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="ArrowTurnBackwardIcon"
        tooltip="Undo"
        @click="editor?.chain().focus().undo().run()"
      />

      <UiIconButton
        dense
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="ArrowTurnForwardIcon"
        tooltip="Redo"
        @click="editor?.chain().focus().redo().run()"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        :icon-color="isFormatActive({ textAlign: 'left' }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextAlignLeftIcon"
        tooltip="Left"
        :disable="!editor?.can().chain().focus().setTextAlign('left')"
        @click="setTextAlign('left')"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive({ textAlign: 'center' }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextAlignCenterIcon"
        tooltip="Center"
        :disable="!editor?.can().chain().focus().setTextAlign('center')"
        @click="setTextAlign('center')"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive({ textAlign: 'right' }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextAlignRightIcon"
        tooltip="Right"
        :disable="!editor?.can().chain().focus().setTextAlign('right')"
        @click="setTextAlign('right')"
      />

      <UiIconButton
        dense
        :icon-color="isFormatActive({ textAlign: 'justify' }) ? 'primary' : 'black'"
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="TextAlignJustifyCenterIcon"
        tooltip="Justify"
        :disable="!editor?.can().chain().focus().setTextAlign('justify')"
        @click="setTextAlign('justify')"
      />

      <q-separator vertical inset />

      <UiIconButton
        dense
        icon-variant="solid"
        :icon-size="16"
        :huge-icon="Image02Icon"
        tooltip="Add Image"
        @click="addImage"
      />
    </div>

    <editor-content
      v-if="editor"
      :editor="editor"
      class="tw-p-2"
      :onfocus="handleFocus"
      :spellcheck="showIcons"
      @paste="handlePaste"
    />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import ListItem from '@tiptap/extension-list-item'
import TextStyle from '@tiptap/extension-text-style'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import { Color } from '@tiptap/extension-color'
import Placeholder from '@tiptap/extension-placeholder'
import ImageResize from 'tiptap-extension-resize-image'
// import Image from '@tiptap/extension-image'

import {
  LeftToRightListBulletIcon,
  LeftToRightListNumberIcon,
  SourceCodeIcon,
  TextAlignCenterIcon,
  TextAlignJustifyCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBoldIcon,
  TextItalicIcon,
  TextStrikethroughIcon,
  PencilIcon,
  Heading01Icon,
  Heading02Icon,
  Heading03Icon,
  ParagraphIcon,
  KeyframeAlignHorizontalIcon,
  QuoteUpIcon,
  TextWrapIcon,
  SourceCodeSquareIcon,
  ArrowTurnBackwardIcon,
  ArrowTurnForwardIcon,
  TextUnderlineIcon,
  Image02Icon,
} from '@hugeicons-pro/core-stroke-standard'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    isDescriptionBox?: boolean
    disableEdit?: boolean
  }>(),
  { isDescriptionBox: false, disableEdit: false },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'onFocus'): void
}>()

const editor = useEditor({
  extensions: [
    StarterKit,
    Underline,
    Highlight,
    Color.configure({ types: [TextStyle.name, ListItem.name] }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Placeholder.configure({
      placeholder: props.isDescriptionBox ? 'Click to add description' : 'Start typing...',
      showOnlyWhenEditable: true,
      showOnlyCurrent: false,
    }),
    // Image.configure({
    //   inline: false,
    //   allowBase64: true,
    // }),
    ImageResize.configure({
      inline: false,
      allowBase64: true,
    }),
  ],
  editable: !props.disableEdit,
  onUpdate: ({ editor }) => {
    // When content changes, emit the new HTML to update the v-model
    emit('update:modelValue', editor.getHTML())
  },
})

const showIcons = ref(true)

watch(
  () => props.modelValue,
  (newValue) => {
    // Only update if editor exists and content is different
    const editorContent = editor.value?.getHTML()
    if (editor.value && newValue !== editorContent) {
      editor.value.commands.setContent(newValue, false)
    }
  },
)

const toggleFormat = (format: string): void => {
  if (!editor.value) return

  // Type assertion to handle dynamic method access
  const chain = editor.value.chain().focus() as any
  if (typeof chain[`toggle${format}`] === 'function') {
    chain[`toggle${format}`]().run()
  }
}

const isFormatActive = (format: string | object): boolean => {
  return editor.value?.isActive(format) || false
}

const setTextAlign = (alignment: 'left' | 'center' | 'right' | 'justify'): void => {
  editor.value?.chain().focus().setTextAlign(alignment).run()
}

const handleFocus = () => {
  showIcons.value = true
  emit('onFocus')
}

// Enhanced image handling with base64 support
const addImage = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.multiple = false

  input.onchange = (event) => {
    const file = (event.target as HTMLInputElement).files?.[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        // 10MB limit
        alert('Image size should be less than 10MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const base64String = e.target?.result as string
        if (base64String && editor.value) {
          editor.value.chain().focus().setImage({ src: base64String }).run()
        }
      }
      reader.onerror = () => {
        alert('Error reading file')
      }
      reader.readAsDataURL(file)
    }
  }

  input.click()
}

// Add image from base64 string directly
const addImageFromBase64 = (base64String: string) => {
  if (base64String && editor.value) {
    const dataUrl = base64String.startsWith('data:')
      ? base64String
      : `data:image/png;base64,${base64String}`

    editor.value.chain().focus().setImage({ src: dataUrl }).run()
  }
}

// Handle paste events for images
const handlePaste = (event: ClipboardEvent) => {
  const items = event.clipboardData?.items
  if (items) {
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile()
        if (file) {
          if (file.size > 5 * 1024 * 1024) {
            // 5MB limit
            alert('Image size should be less than 5MB')
            return
          }

          const reader = new FileReader()
          reader.onload = (e) => {
            const base64String = e.target?.result as string
            if (base64String && editor.value) {
              editor.value.chain().focus().setImage({ src: base64String }).run()
            }
          }
          reader.readAsDataURL(file)
        }
        event.preventDefault()
        break
      }
    }
  }
}

// Handle drag and drop
const handleDrop = (e: DragEvent) => {
  e.preventDefault()
  e.stopPropagation()

  const files = e.dataTransfer?.files
  if (files && files.length > 0) {
    handleImageFiles([...files])
  }
}

const handleImageFiles = (files: File[]) => {
  files.forEach((file) => {
    if (file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        // 5MB limit
        alert(`Image ${file.name} is too large. Size should be less than 5MB`)
        return
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        const base64String = e.target?.result as string
        if (base64String && editor.value) {
          editor.value.chain().focus().setImage({ src: base64String }).run()
        }
      }
      reader.readAsDataURL(file)
    }
  })
}

const preventDefaults = (e: Event) => {
  e.preventDefault()
  e.stopPropagation()
}

defineExpose({
  showIcons,
  addImageFromBase64,
})

onBeforeUnmount(() => {
  editor.value?.destroy()
})

onMounted(() => {
  const editorContent = editor.value?.getHTML()

  showIcons.value = !props.isDescriptionBox
  if (props.disableEdit) {
    showIcons.value = false
  }

  if (editor.value) {
    editor.value.on('focus', handleFocus)

    // Add drag and drop support
    const editorElement = editor.value.options.element

    if (editorElement) {
      // Prevent default drag behaviors
      ;['dragenter', 'dragover', 'dragleave', 'drop'].forEach((eventName) => {
        editorElement.addEventListener(eventName, preventDefaults, false)
      })

      // Handle drop
      editorElement.addEventListener('drop', handleDrop, false)

      // Add visual feedback for drag over
      editorElement.addEventListener('dragover', (e) => {
        e.preventDefault()
        editorElement.classList.add('drag-over')
      })

      editorElement.addEventListener('dragleave', () => {
        editorElement.classList.remove('drag-over')
      })

      editorElement.addEventListener('drop', () => {
        editorElement.classList.remove('drag-over')
      })
    }
  }

  if (
    editor.value &&
    props.modelValue !== editorContent &&
    props.modelValue &&
    props.modelValue?.length
  ) {
    editor.value.commands.setContent(props.modelValue, false)
  }
  console.log(showIcons.value)
})
</script>

<style lang="scss">
.tiptap {
  outline: none;
  min-height: 50px;

  :first-child {
    margin-top: 0;
  }

  /* List styles */
  ul,
  ol {
    padding: 0 1rem;
    margin: 1.25rem 1rem 1.25rem 0.4rem;

    li p {
      margin-top: 0.25em;
      margin-bottom: 0.25em;
    }
  }

  /* Heading styles */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    line-height: 1.1;
    margin-top: 2.5rem;
    text-wrap: pretty;
  }

  h1,
  h2 {
    margin-top: 3.5rem;
    margin-bottom: 1.5rem;
  }

  h1 {
    font-size: 1.4rem;
  }

  h2 {
    font-size: 1.2rem;
  }

  h3 {
    font-size: 1.1rem;
  }

  h4,
  h5,
  h6 {
    font-size: 1rem;
  }

  /* Code and preformatted text styles */
  code {
    background-color: #5805ff0d;
    border-radius: 0.4rem;
    color: #2e2b29;
    font-size: 0.85rem;
    padding: 0.25em 0.3em;
  }

  pre {
    background: #000000;
    border-radius: 0.5rem;
    color: #ffffff;
    font-family: 'JetBrainsMono', monospace;
    margin: 1.5rem 0;
    padding: 0.75rem 1rem;

    code {
      background: none;
      color: inherit;
      font-size: 0.8rem;
      padding: 0;
    }
  }

  blockquote {
    border-left: 3px solid lightgray;
    margin: 1.5rem 0;
    padding-left: 1rem;
  }

  hr {
    border: none;
    border-top: 1px solid lightgray;
    margin: 2rem 0;
  }

  /* Image styles */
  img {
    max-width: 100%;
    height: auto;
    border-radius: 0.375rem;
    margin: 1rem 0;
    box-shadow:
      0 1px 3px 0 rgba(0, 0, 0, 0.1),
      0 1px 2px 0 rgba(0, 0, 0, 0.06);
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      box-shadow:
        0 4px 6px -1px rgba(0, 0, 0, 0.1),
        0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }

    &.ProseMirror-selectednode {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }
  }

  /* Drag and drop visual feedback */
  &.drag-over {
    background-color: #f0f9ff;
    border: 2px dashed #3b82f6;
  }

  /* Placeholder styles */
  p.is-editor-empty:first-child::before {
    content: attr(data-placeholder);
    float: left;
    color: #adb5bd;
    pointer-events: none;
    height: 0;
  }

  /* Loading indicator for images */
  img[src^='data:']:not([src*='base64']) {
    opacity: 0.5;
  }

  /* Ensure base64 images display properly */
  img[src^='data:image'] {
    display: block;
    max-height: 400px;
    object-fit: contain;
  }
}

/* Additional styles for better image handling */
.ProseMirror {
  position: relative;

  /* Style for image resize handles (if you add a resize extension later) */
  .image-resizer {
    position: absolute;
    border: 1px solid #3b82f6;

    &__handle {
      width: 8px;
      height: 8px;
      background: #3b82f6;
      border: 1px solid #ffffff;
      border-radius: 50%;
      position: absolute;
      cursor: nw-resize;

      &--nw {
        top: -4px;
        left: -4px;
      }
      &--ne {
        top: -4px;
        right: -4px;
        cursor: ne-resize;
      }
      &--sw {
        bottom: -4px;
        left: -4px;
        cursor: sw-resize;
      }
      &--se {
        bottom: -4px;
        right: -4px;
        cursor: se-resize;
      }
    }
  }
}
</style>
