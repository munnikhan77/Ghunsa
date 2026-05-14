<template>
  <q-menu
    fit
    :class="['assigned-members tw-rounded-lg']"
    :model-value="modelValue"
    :offset="bottomCenter ? [18, -40] : offset"
    :self="bottomCenter ? 'bottom middle' : 'center start'"
    :anchor="bottomCenter ? 'bottom start' : 'center end'"
    @update:model-value="$emit('update:modelValue', $event)"
    @show="onShow"
    style="box-shadow: 2 2 10 0px #2374e1"
  >
    <div class="tw-p-3 tw-w-[250px] tw-flex tw-flex-col tw-gap-3">
      <UiTabs
        v-model="tab"
        :tabs="tabs.filter((tab) => tab.show)"
        :dense="true"
        align="justify"
        v-if="tabs.filter((tab) => tab.show).length > 1"
      />
      <q-tab-panels animated v-model="tab">
        <q-tab-panel name="member">
          <UiScrollableContainer :visible="true" :style="{ height: '350px', width: '100%' }">
            <div class="tw-flex tw-flex-col tw-gap-3">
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

                <div class="tw-flex tw-mx-[5px]">
                  <UiAvatar
                    v-for="(d, index) in modelSelectedOptions.slice(0, 3)"
                    :key="index"
                    :name="d.name"
                    :image="d.photo"
                    :size="40"
                    tooltip
                    class="-tw-mx-[5px]"
                  />
                  <q-avatar
                    v-if="modelSelectedOptions.length > 3"
                    size="40px"
                    class="tw-items-center tw-justify-center tw-cursor-pointer tw-bg-gray-100 tw-text-gray-600 -tw-mx-[5px]"
                  >
                    <span class="tw-tracking-wide tw-font-medium tw-text-sm">
                      +{{ modelSelectedOptions.length - 3 }}
                    </span>
                  </q-avatar>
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

                <div>
                  <div
                    v-for="(option, index) in options"
                    :key="index"
                    class="tw-flex tw-justify-between tw-items-center tw-h-[40px]"
                  >
                    <AssignAvatar :user="option" />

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
          </UiScrollableContainer>
        </q-tab-panel>

        <q-tab-panel name="department" class="tw-flex tw-flex-col tw-gap-3">
          <UiScrollableContainer :visible="true" :style="{ height: '350px', width: '100%' }">
            <div class="tw-flex tw-flex-col tw-gap-3">
              <div class="tw-text-primary-700 H4">Departments</div>

              <q-input
                v-model="searchTextDepartment"
                outlined
                debounce="500"
                dense
                use-chips
                :placeholder="`Search Departments`"
                clearable
              >
                <template v-slot:append>
                  <q-icon name="search" />
                </template>
              </q-input>

              <div v-if="modelSelectedDepartmentOptions?.length">
                <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
                  <div class="P3-M tw-text-primary-700">Assigned Departments:</div>
                </div>

                <div class="tw-flex tw-mx-[5px] tw-gap-2 tw-flex-wrap">
                  <!-- <UiAvatar
                v-for="(d, index) in modelSelectedDepartmentOptions.slice(0, 3)"
                :key="index"
                :name="d.name"
                :size="40"
                tooltip
                class="-tw-mx-[5px]"
              />
              <q-avatar
                v-if="modelSelectedDepartmentOptions.length > 3"
                size="40px"
                class="tw-items-center tw-justify-center tw-cursor-pointer tw-bg-gray-100 tw-text-gray-600 -tw-mx-[5px]"
              >
                <span class="tw-tracking-wide tw-font-medium tw-text-sm">
                  +{{ modelSelectedDepartmentOptions.length - 3 }}
                </span>
              </q-avatar> -->

                  <AssignChip
                    v-for="(d, index) in modelSelectedDepartmentOptions"
                    :key="index"
                    :data="{
                      ...d,
                      color: '#DEEAFB',
                      text_color: 'tw-text-primary-500',
                      icon_color: '#2374E1',
                    }"
                    tooltip-on-overflow
                    tooltip
                    remove-btn
                    @click="handleClickDepartment(d.id)"
                    @remove="toggleDepartmentSelected(d)"
                  />
                </div>
              </div>

              <div>
                <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
                  <div class="P3-M tw-text-primary-700">Departments:</div>
                  <DynamicHugeIcon
                    :iconName="PreferenceHorizontalIcon"
                    variant="stroke"
                    :size="24"
                    color="#2374E1"
                    class="tw-cursor-pointer"
                  />
                </div>
                <div>
                  <div
                    v-for="(option, index) in departmentOptions"
                    :key="index"
                    class="member-item tw-flex tw-justify-between tw-items-center tw-h-[40px]"
                  >
                    <AssignAvatar :user="option" />

                    <div @click="toggleDepartmentSelected(option)">
                      <DynamicHugeIcon
                        v-if="isDepartmentOptionSelected(option)"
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
                    label="Add New Department"
                    @click="addNewDepartment"
                  />
                </div>
              </div>
            </div>
          </UiScrollableContainer>
        </q-tab-panel>
      </q-tab-panels>
    </div>
  </q-menu>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { api } from 'src/boot/axios'
import { useRouter } from 'vue-router'

import {
  Add01Icon,
  PreferenceHorizontalIcon,
  Tick02Icon,
} from '@hugeicons-pro/core-stroke-standard'

import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import AssignAvatar from 'src/components/common/AssignAvatar.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import AssignChip from './AssignChip.vue'
import UiScrollableContainer from './UiScrollableContainer.vue'
import { openLinkInNewTab } from 'src/utils/browserUtils'
import { checkIfModuleEnabled } from 'src/utils/moduleUtils'

interface Option {
  [key: string]: any
}

interface Props {
  modelValue: boolean
  modelSelectedOptions: Option[]
  modelSelectedDepartmentOptions?: Option[]
  apiEndpoint: string
  departmentApiEndpoint?: string
  addRoute?: string
  query?: Record<string, unknown>
  title: string
  listLabel: string
  btnLabel?: string
  bottomCenter?: boolean
  offset?: number[]
  type?: 'member' | 'department' | 'both'
  tab?: 'member' | 'department'
}

const props = withDefaults(defineProps<Props>(), {
  query: () => ({}),
  btnLabel: 'Add',
  modelSelectedOptions: () => [],
  modelSelectedDepartmentOptions: () => [],
  offset: () => [18, 0],
  type: 'member',
  tab: 'member',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'update:modelSelectedOptions', options: Option[]): void
  (e: 'update:modelSelectedDepartmentOptions', options: Option[]): void
  (e: 'add'): void
  (e: 'addDepartment'): void
  (e: 'addOption', option: Option): void
  (e: 'addDepartmentOption', option: Option): void
  (e: 'removeOption', option: Option): void
  (e: 'removeDepartmentOption', option: Option): void
}>()

const tab = ref(
  props.type === 'both' ? props.tab : props.type === 'department' ? 'department' : 'member',
)

const router = useRouter()

const tabs = [
  {
    value: 'member',
    label: 'Members',
    to: { name: 'UserMembers' },
    show: props.type === 'member' || props.type === 'both',
  },
  {
    value: 'department',
    label: 'Departments',
    to: { name: 'UserDepartments' },
    show:
      (props.type === 'department' || props.type === 'both') &&
      // checkIfHasPermissions(['view-mst-departments']) &&
      checkIfModuleEnabled('DEPARTMENT'),
  },
]

const handleClickDepartment = (id: number) => {
  const url = router.resolve({ name: 'DepartmentDetail', params: { id: id } }).href

  openLinkInNewTab(url)
}

const searchText = ref<string>('')
const options = ref<Option[]>([])
const departmentOptions = ref<Option[]>([])

const searchTextDepartment = ref<string>('')

const isOptionSelected = (option: Option): boolean => {
  return props.modelSelectedOptions.some((selected) => selected.id === option.id)
}

const isDepartmentOptionSelected = (option: Option): boolean => {
  return props.modelSelectedDepartmentOptions.some((selected) => selected.id === option.id)
}

const toggleSelected = (option: Option) => {
  const isSelected = isOptionSelected(option)
  const newSelectedOptions = isSelected
    ? props.modelSelectedOptions.filter((item) => item.id !== option.id)
    : [...props.modelSelectedOptions, option]

  emit('update:modelSelectedOptions', newSelectedOptions)

  if (isSelected) {
    emit('removeOption', option)
  } else {
    emit('addOption', option)
  }
}

const toggleDepartmentSelected = (option: Option) => {
  const isSelected = isDepartmentOptionSelected(option)
  const newSelectedOptions = isSelected
    ? props.modelSelectedDepartmentOptions.filter((item) => item.id !== option.id)
    : [...props.modelSelectedDepartmentOptions, option]

  emit('update:modelSelectedDepartmentOptions', newSelectedOptions)

  if (isSelected) {
    emit('removeDepartmentOption', option)
  } else {
    emit('addDepartmentOption', option)
  }
}

watch(
  () => searchText.value,
  async (newVal) => {
    await getData({
      ...props.query,
      query: newVal,
    })
  },
)

// watch(
//   () => searchTextDepartment.value,
//   async (newVal) => {
//     if (checkIfHasPermissions(['view-mst-departments']) && checkIfModuleEnabled('DEPARTMENT')) {
//       await getDataDepartment(newVal)
//     }
//   },
// )

const addNew = () => {
  emit('add')
}

const addNewDepartment = () => {
  emit('addDepartment')
}

const onShow = async () => {
  if (!options.value.length && (props.type === 'member' || props.type === 'both')) {
    await getData()
  }
  if (
    !departmentOptions.value.length &&
    (props.type === 'department' || props.type === 'both') &&
    // checkIfHasPermissions(['view-mst-departments']) &&
    checkIfModuleEnabled('DEPARTMENT')
  ) {
    await getDataDepartment()
  }
}

// const refresh = async () => {
//   await getData()
//   if (checkIfHasPermissions(['view-mst-departments']) && checkIfModuleEnabled('DEPARTMENT')) {
//     await getDataDepartment()
//   }
// }

// defineExpose({
//   refresh,
// })

const getData = async (query: Record<string, unknown> = null) => {
  if (props.type === 'member' || props.type === 'both') {
    try {
      const response = await api.get(
        `${props.apiEndpoint}?rowsPerPage=${50}&filters=${JSON.stringify(query || props.query)}`,
      )

      const apiData = response.data?.data?.data ?? response.data?.data
      options.value = apiData ?? []
    } catch (error) {
      console.error('Error fetching data:', error)
      options.value = []
    }
  }
}

const getDataDepartment = async (val: string = '') => {
  if (props.type === 'department' || props.type === 'both') {
    try {
      const response = await api.get(
        `${props.departmentApiEndpoint}?rowsPerPage=${20}&filters=${JSON.stringify({
          query: val,
        })}`,
      )

      const apiData = response.data?.data?.data ?? response.data?.data
      departmentOptions.value = apiData ?? []
    } catch (error) {
      console.error('Error fetching departments:', error)
      departmentOptions.value = []
    }
  }
}
</script>

<style scoped lang="scss">
.q-tab-panel {
  padding: 0;
}
</style>
