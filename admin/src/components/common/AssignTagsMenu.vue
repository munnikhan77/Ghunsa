<template>
  <q-menu
    fit
    class="assigned-members tw-rounded-lg tw-max-h-[400px]"
    :model-value="modelValue"
    :offset="offset"
    self="center start"
    anchor="center end"
    @update:model-value="$emit('update:modelValue', $event)"
    @show="onShow"
    style="box-shadow: 2 2 10 0px #2374e1"
  >
    <div class="tw-p-3 tw-pb-0 tw-min-w-[250px] tw-flex tw-flex-col tw-gap-3 tw-max-w-72">
      <div class="tw-text-primary-700 H4">{{ title }}</div>

      <q-input
        v-model="searchText"
        outlined
        debounce="500"
        dense
        use-chips
        :placeholder="`Search ${title}`"
        clearable
      >
        <template v-slot:append>
          <q-icon name="search" />
        </template>
      </q-input>

      <div v-if="modelSelectedOptions?.length">
        <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
          <div class="P3-M tw-text-primary-700">Assigned {{ listLabel }}:</div>
        </div>

        <div class="tw-flex tw-gap-2 tw-flex-wrap">
          <AssignChip
            v-for="(d, index) in modelSelectedOptions.slice(0, 3)"
            :key="index"
            :data="d"
            remove-btn
            @remove="removeSelected(index)"
          />

          <AssignChip
            v-if="modelSelectedOptions.length > 3"
            :data="{ name: `+${modelSelectedOptions.length - 3} More` }"
          />
        </div>
      </div>

      <div>
        <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
          <div class="P3-M tw-text-primary-700">{{ listLabel }}:</div>
          <DynamicHugeIcon
            :iconName="PreferenceHorizontalIcon"
            variant="stroke"
            :size="24"
            color="#2374E1"
            class="tw-cursor-pointer"
          />
        </div>

        <div class="members-list tw-h-[200px]">
          <div
            v-for="(option, index) in options"
            :key="index"
            class="member-item tw-flex tw-justify-between tw-items-center tw-h-[40px]"
          >
            <div class="tw-flex tw-gap-2 tw-flex-wrap">
              <AssignChip :data="option" />
            </div>

            <div @click="toggleSelected(option)">
              <DynamicHugeIcon
                v-if="isOptionSelected(option)"
                :iconName="Tick02Icon"
                variant="stroke"
                :size="24"
                color="#00A12D"
                class="tw-cursor-pointer"
              />

              <DynamicHugeIcon
                v-else
                :iconName="Add01Icon"
                variant="stroke"
                :size="24"
                color="#2374E1"
                class="tw-cursor-pointer"
              />
            </div>
          </div>

          <q-btn
            flat
            no-caps
            class="full-width tw-h-[48px]"
            color="primary"
            :label="btnLabel"
            @click="addNew"
          />
        </div>
      </div>
    </div>
  </q-menu>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { api } from 'src/boot/axios'

import {
  Add01Icon,
  PreferenceHorizontalIcon,
  Tick02Icon,
} from '@hugeicons-pro/core-stroke-standard'

import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import AssignChip from 'src/components/common/AssignChip.vue'

interface Option {
  [key: string]: any
}

interface Props {
  modelValue: boolean
  modelSelectedOptions: Option[]
  apiEndpoint: string
  addRoute?: string
  query?: Record<string, unknown>
  title: string
  listLabel: string
  btnLabel?: string
  offset?: number[]
}

const props = withDefaults(defineProps<Props>(), {
  query: () => ({}),
  btnLabel: 'Add',
  modelSelectedOptions: () => [],
  offset: () => [18, 0],
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'update:modelSelectedOptions', options: Option[]): void
  (e: 'add'): void
  (e: 'addOption', option: Option): void
  (e: 'removeOption', option: Option): void
}>()

const searchText = ref<string>('')
const options = ref<Option[]>([])

const isOptionSelected = (option: Option): boolean => {
  return props.modelSelectedOptions.some((selected) =>
    Object.keys(option).every((key) => selected[key] === option[key]),
  )
}

const toggleSelected = (option: Option) => {
  const isSelected = isOptionSelected(option)
  const newSelectedOptions = isSelected
    ? props.modelSelectedOptions.filter(
        (item) => !Object.keys(option).every((key) => item[key] === option[key]),
      )
    : [...props.modelSelectedOptions, option]

  emit('update:modelSelectedOptions', newSelectedOptions)

  if (isSelected) {
    emit('removeOption', option)
  } else {
    emit('addOption', option)
  }
}

const removeSelected = (index: number) => {
  const removedOption = props.modelSelectedOptions[index]
  const newSelectedOptions = [...props.modelSelectedOptions]
  newSelectedOptions.splice(index, 1)
  emit('update:modelSelectedOptions', newSelectedOptions)
  if (removedOption) {
    emit('removeOption', removedOption)
  }
}

watch(
  () => searchText.value,
  async (newVal) => {
    await getData(newVal)
  },
)

const addNew = () => {
  emit('add')
}

const onShow = async () => {
  if (!options.value.length) {
    await getData()
  }
}

const refresh = async () => {
  await getData()
}

defineExpose({
  refresh,
})

const getData = async (val: string = '') => {
  try {
    const response = await api.get(
      `${props.apiEndpoint}?rowsPerPage=${50}&query=${val}&filters=${JSON.stringify({
        model: props?.query?.model_type,
        query: val,
      })}`,
    )

    const apiData = response.data?.data?.data ?? response.data?.data
    options.value = apiData ?? []
  } catch (error) {
    console.error('Error fetching data:', error)
    options.value = []
  }
}
</script>
