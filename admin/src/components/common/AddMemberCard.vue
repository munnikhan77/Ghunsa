<template>
  <div class="tw-flex tw-flex-col tw-gap-2 tw-py-3">
    <div class="tw-flex tw-items-center tw-justify-between">
      <div v-if="!contextMenuMode && (type === 'member' || type === 'both')" :class="titleClass">
        {{ title ? title : 'Members' }}
      </div>

      <UiIconButton
        v-if="!contextMenuMode && (type === 'member' || type === 'both')"
        dense
        icon-color="primary"
        :huge-icon="Add01Icon"
        icon-variant="solid"
      >
        <AssignMemberMenu
          ref="assignMemberRef"
          v-model="showAssignMenu"
          v-model:modelSelectedOptions="selectedOptions"
          v-model:modelSelectedDepartmentOptions="selectedDepartmentOptions"
          api-endpoint="central/users-list/simple-list"
          department-api-endpoint="central/department"
          title="Members"
          list-label="Members"
          btn-label="Add New Member"
          :query="query"
          @add="showForm = true"
          @add-department="showDepartmentForm = true"
          @add-option="handleAddUser"
          @remove-option="handleRemoveUser"
          :type="type"
        />
      </UiIconButton>

      <AssignMemberMenu
        v-else
        ref="assignMemberRef"
        v-model="showAssignMenu"
        v-model:modelSelectedOptions="selectedOptions"
        v-model:modelSelectedDepartmentOptions="selectedDepartmentOptions"
        :offset="[18, 0]"
        api-endpoint="central/users-list/simple-list"
        title="Members"
        list-label="Members"
        btn-label="Add New Member"
        :query="query"
        @add="showForm = true"
        @add-department="showDepartmentForm = true"
        @add-option="handleAddUser"
        @remove-option="handleRemoveUser"
        :type="type"
      />
    </div>

    <div class="tw-flex tw-mx-[5px] tw-flex-wrap" v-if="!contextMenuMode">
      <MemberPreview
        v-if="!contextMenuMode"
        :data="selectedOptions"
        :previewLength="previewLength"
      />
    </div>

    <!-- <div
      v-if="
        !contextMenuMode &&
        (type === 'department' || type === 'both') &&
        checkIfHasPermissions(['view-mst-departments']) &&
        checkIfModuleEnabled('DEPARTMENT')
      "
      class="tw-flex tw-flex-col tw-gap-2"
    >
      <div class="tw-flex tw-items-center tw-justify-between">
        <p class="S1 tw-text-gray-500">Departments</p>

        <UiIconButton
          v-if="!contextMenuMode && (type === 'department' || type === 'both')"
          dense
          icon-color="primary"
          :huge-icon="Add01Icon"
          icon-variant="solid"
        >
          <AssignMemberMenu
            ref="assignMemberRef"
            v-model="showAssignMenuDepartment"
            v-model:modelSelectedOptions="selectedOptions"
            v-model:modelSelectedDepartmentOptions="selectedDepartmentOptions"
            api-endpoint="central/users-list/simple-list"
            department-api-endpoint="central/department"
            title="Members"
            list-label="Members"
            btn-label="Add New Member"
            :query="query"
            @add="showForm = true"
            @add-department="showDepartmentForm = true"
            @add-option="handleAddUser"
            @remove-option="handleRemoveUser"
            :type="type"
            tab="department"
          />
        </UiIconButton>
      </div>
      <div class="tw-flex tw-flex-wrap tw-gap-2">


        <AssignChip
          v-for="(d, index) in selectedDepartmentOptions"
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
          @remove="handleRemoveFromPreview(d)"
          @click="handleRedirectToDepartment(d.id)"
        />
      </div>
    </div> -->

    <UiDialog
      v-model:show="showForm"
      title="Add New User"
      persistent
      maximized
      position="right"
      :width="'calc(2 / 3 * 100vw)'"
      :max-width="'calc(2 / 3 * 100vw)'"
    >
      <template #body>
        <CreateForm
          :route-path="routePath"
          :dynamic-store-name="storeName"
          form-type="add"
          :api-url="apiUrlPath"
          @saved="onSaved"
        />
      </template>
    </UiDialog>

    <UiDialog
      v-model:show="showDepartmentForm"
      title="Add New Department"
      persistent
      maximized
      position="right"
      :width="'calc(2 / 3 * 100vw)'"
      :max-width="'calc(2 / 3 * 100vw)'"
    >
      <template #body>
        <CreateForm
          :route-path="routePathDepartment"
          :dynamic-store-name="storeNameDepartment"
          form-type="add"
          :api-url="apiUrlPathDepartment"
        />
      </template>
    </UiDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import { Add01Icon } from '@hugeicons-pro/core-stroke-standard'

import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import AssignMemberMenu from 'src/components/common/AssignMemberMenu.vue'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'

import { useGlobalStore } from 'src/stores/globalStore'

import type { AssignUsers } from 'src/interfaces/global/users.interface'
import MemberPreview from 'src/components/common/MemberPreview.vue'
// import type { AssignDepartments } from 'src/interfaces/global/departments.interface'
// import AssignChip from './AssignChip.vue'
// import { openLinkInNewTab } from 'src/utils/browserUtils'
// import { checkIfHasPermissions, checkIfModuleEnabled } from 'src/utils/moduleUtils'

interface Option {
  [key: string]: any
}

interface Props {
  addBtn?: boolean
  modelType: string
  contextMenuMode?: boolean
  modelValue?: boolean
  modelId?: string | undefined
  title?: string
  titleClass?: string
  previewLength?: number
  type?: 'member' | 'department' | 'both'
  query?: Record<string, unknown>
}

const globalStore = useGlobalStore()
const route = useRoute()
// const router = useRouter()

const routePath = 'setup/user'
const apiUrlPath = 'central/users'
const storeName = 'user'

const routePathDepartment = 'setup/department'
const apiUrlPathDepartment = 'central/department'
const storeNameDepartment = 'department'

const props = withDefaults(defineProps<Props>(), {
  addBtn: false,
  modelId: '',
  contextMenuMode: false,
  modelValue: false,
  titleClass: 'S1 tw-text-gray-500',
  previewLength: 3,
  type: 'member',
  query: () => ({}),
})

// const emit = defineEmits(['update:modelValue'])
const emit = defineEmits(['updated', 'updatedDepartment'])

const assignMemberRef = ref<InstanceType<typeof AssignMemberMenu> | null>(null)
const showAssignMenu = ref(false)
// const showAssignMenuDepartment = ref(false)
const showForm = ref(false)
const showDepartmentForm = ref(false)
const selectedOptions = ref<Option[]>([])
const selectedDepartmentOptions = ref<Option[]>([])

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

// const getAssignedUsers = async () => {
//   if (props.type === 'member' || props.type === 'both') {
//     try {
//       const response = await globalStore.fetchAssignedUsers(
//         props.modelType,
//         props.modelId || (route.params.id as string),
//       )
//       if (response?.data?.data) {
//         selectedOptions.value = response?.data?.data
//       }
//     } catch (error) {
//       console.log(error)
//     }
//   }
// }

// const getAssignedDepartments = async () => {
//   if (props.type === 'department' || props.type === 'both') {
//     try {
//       const response = await globalStore.fetchAssignedDepartments(
//         props.modelType,
//         props.modelId || (route.params.id as string),
//       )
//       if (response?.data?.data) {
//         selectedDepartmentOptions.value = response?.data?.data
//       }
//     } catch (error) {
//       console.log(error)
//     }
//   }
// }

// watch(
//   [() => props.modelId, () => props.modelType],
//   () => {
//     if (props.modelId || props.modelType) {
//       getAssignedUsers()
//       if (checkIfHasPermissions(['view-mst-departments']) && checkIfModuleEnabled('DEPARTMENT')) {
//         getAssignedDepartments()
//       }
//     }
//   },
//   { immediate: true },
// )

const handleAddUser = async (user: Option) => {
  const _assignUsers: AssignUsers = {
    model_type: props.modelType,
    model_id: props.modelId || (route.params.id as string),
    users: [user.id],
  }

  try {
    await globalStore.assignUsers(_assignUsers)
    emit('updated', selectedOptions.value)
  } catch (error) {
    console.error(error)
    selectedOptions.value = selectedOptions.value.filter((item) => item.id !== user.id)
  }
}

// const handleAddDepartment = async (department: Option) => {
//   const _assignDepartments: AssignDepartments = {
//     model_type: props.modelType,
//     model_id: props.modelId || (route.params.id as string),
//     departments: [department.id],
//   }

//   try {
//     await globalStore.assignDepartment(_assignDepartments)
//     emit('updatedDepartment', selectedDepartmentOptions.value)
//   } catch (error) {
//     console.error(error)
//     selectedDepartmentOptions.value = selectedDepartmentOptions.value.filter(
//       (item) => item.id !== department.id,
//     )
//   }
// }

const handleRemoveUser = async (user: Option) => {
  const _assignUsers: AssignUsers = {
    model_type: props.modelType,
    model_id: props.modelId || (route.params.id as string),
    users: [user.id],
  }

  try {
    await globalStore.removeUsers(_assignUsers)
    emit('updated', selectedOptions.value)
  } catch (error) {
    console.log(error)
  }
}

// const handleRemoveFromPreview = async (department: Option) => {
//   selectedDepartmentOptions.value = selectedDepartmentOptions.value.filter(
//     (item) => item.id !== department.id,
//   )
//   handleRemoveDepartment(department)
// }

// const handleRedirectToDepartment = (departmentId: string) => {
//   const url = router.resolve({ name: 'DepartmentDetail', params: { id: departmentId } }).href

//   openLinkInNewTab(url)
// }

const onSaved = async (val: any) => {
  const option = {
    id: val.id,
    name: val.name,
  }
  await handleAddUser(option)
  // assignMemberRef.value?.refresh()

  selectedOptions.value = [...selectedOptions.value, option]
  showForm.value = false
  emit('updated', selectedOptions.value)
}
</script>
