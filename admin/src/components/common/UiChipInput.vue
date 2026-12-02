<template>
  <q-select
    :label="label"
    :borderless="borderless"
    :dense="dense"
    :readonly="readonly"
    :filled="filled"
    v-model="model"
    use-input
    :outlined="outlined"
    use-chips
    multiple
    hide-dropdown-icon
    :disable="disabled"
    :new-value-mode="type"
    :style="inputStyle"
    ref="qselectRef"
    @blur="handleBlur"
    @input-value="inputVal = $event"
  >
    <template #append v-if="addButton">
      <q-btn icon="add" @click="add" flat dense></q-btn>
    </template>
  </q-select>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  type?: 'add' | 'add-unique' | 'toggle'
  inputStyle?: string
  label?: string
  addButton?: boolean
  modelValue: string[]
  borderless?: boolean
  dense?: boolean
  readonly?: boolean
  filled?: boolean
  outlined?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'add-unique',
  label: 'Enter a value',
  inputStyle: 'width: 100%',
  addButton: true,
  borderless: false,
  dense: false,
  readonly: false,
  filled: false,
  outlined: true,
  disabled: false,
})

const emit = defineEmits(['update:modelValue'])

const qselectRef = ref<any>(null)
const inputVal = ref<string>('')

const model = computed({
  get: () => props.modelValue,
  set: (value: string[]) => {
    emit('update:modelValue', value)
  },
})

const add = () => {
  if (inputVal.value && inputVal.value.trim() !== '') {
    if (props.type === 'add-unique' && !model.value.includes(inputVal.value)) {
      model.value = [...model.value, inputVal.value]
    } else if (props.type === 'toggle') {
      if (model.value.includes(inputVal.value)) {
        model.value = model.value.filter((item) => item !== inputVal.value)
      } else {
        model.value = [...model.value, inputVal.value]
      }
    } else if (props.type === 'add') {
      model.value = [...model.value, inputVal.value]
    }

    qselectRef.value?.updateInputValue(null)
  }
}

const handleBlur = () => {
  const value = inputVal.value?.trim()
  if (!value) return

  const current = Array.isArray(model.value) ? model.value : []

  if (props.type === 'add-unique' && !current.includes(value)) {
    model.value = [...current, value]
  } else if (props.type === 'toggle') {
    model.value = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value]
  } else if (props.type === 'add') {
    model.value = [...current, value]
  }

  qselectRef.value?.updateInputValue(null)
}

const focus = () => {
  qselectRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<style scoped></style>
