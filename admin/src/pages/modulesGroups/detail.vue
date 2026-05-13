<template>
  <div class="tw-p-4 tw-bg-white tw-rounded tw-shadow">
    <UiAccountPageNavbar backRoute="ModulesGroupsList" :tablePermission="{
      refresh_button: true,
      edit_button: true,
      delete_button: true,
      back_button: true,
    }" @edit="editItem" @delete="removeItem" @refresh="refresh" :title="detail?.name || 'Module Group'" />

    <div v-if="isLoading" class="tw-p-6 tw-text-sm tw-text-gray-500">Loading...</div>
    <div v-else-if="!detail" class="tw-p-6 tw-text-sm tw-text-gray-500">No data found.</div>
    <UiDetailLayout v-else>
      <template #left>
        <div class="tw-flex tw-flex-col tw-gap-3">
          <div v-if="detail?.created_by">
            <div class="tw-text-gray-500">Created By</div>
            <div class="tw-flex tw-gap-2 q-mt-xs tw-items-center">
              <UiAvatar :name="detail?.created_by?.name" :image="detail?.created_by?.photo" :size="20" />
              <UserLabel :user="detail?.created_by" />
            </div>
          </div>
          <UiLabelValueCard label="Created At" :value="detail?.created_at || '-'" />
        </div>
      </template>
      <template #right>
        <div class="tw-flex tw-flex-col tw-gap-6 tw-mt-2">
          <UiTabs v-model="tab" :tabs="tabs" />
          <q-tab-panels animated v-model="tab">
            <q-tab-panel name="overview">
              <div class="tw-grid tw-grid-cols-4 tw-gap-4 tw-mt-4">

                <UiLabelValueCard label="Name" :value="detail?.name" />
                <UiLabelValueCard label="Slug" :value="detail?.slug || '-'" />
                <UiLabelValueCard label="Rank" :value="String(detail?.rank ?? '-')" />
                <div>
                  <div class="tw-text-gray-500">Status</div>
                  <q-chip :color="detail?.status === 1 ? 'positive' : 'negative'" text-color="white" size="sm">
                    {{ detail?.status === 1 ? 'Active' : 'Inactive' }}
                  </q-chip>
                </div>
                <UiLabelValueCard label="Updated At" :value="detail?.updated_at || '-'" />
                <UiLabelValueCard label="Icon" :value="detail?.icon || '-'" />


                <div class="tw-col-span-3">
                  <div class="tw-text-gray-500">Description</div>
                  <div class="tw-text-sm">{{ detail?.description || '-' }}</div>
                </div>


              </div>
            </q-tab-panel>
            <q-tab-panel name="modules">
              <div class="">
                <div class="tw-flex tw-items-center tw-justify-between tw-mb-2 tw-p-3 tw-bg-gray-50 tw-rounded-md">
                  <div class="tw-flex tw-items-center tw-gap-2">
                    <q-btn label="Select All" dense color="primary" @click="selectAllModules" class="tw-text-sm" />
                    <q-btn label="Clear All" dense color="primary" @click="clearAllModules" class="tw-text-sm" />
                  </div>
                  <div class="tw-text-sm tw-text-gray-600">
                    <span class="tw-font-medium">{{ selectedModulesCount }}</span> of
                    <span class="tw-font-medium">{{ totalModulesCount }}</span> modules selected
                  </div>
                </div>

                <NestedUiCheckboxes v-model="selectedModulesRaw" :modules="modulesList" :open="true" />
                <div class="tw-flex tw-justify-end tw-mt-6">
                  <UiButton label="Save Modules" variant="primary" :loading="savingModules"
                    :disabled="isModulesSaveDisabled" @click="saveModules" class="tw-p-2 tw-w-36" />
                </div>
              </div>
            </q-tab-panel>
          </q-tab-panels>
        </div>
      </template>
    </UiDetailLayout>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, computed, watch, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import UiLabelValueCard from 'sociair-quasar-crud/src/templates/UiLabelValueCard.vue'
import UiAccountPageNavbar from 'sociair-quasar-crud/src/templates/UiAccountPageNavbar.vue'
import UiDetailLayout from 'sociair-quasar-crud/src/templates/UiDetailLayout.vue'
import UiAvatar from 'sociair-quasar-crud/src/templates/UiAvatar.vue'
import UserLabel from 'src/components/common/UserLabel.vue'
import UiTabs from 'sociair-quasar-crud/src/templates/UiTabs.vue'
import NestedUiCheckboxes from 'src/components/common/NestedUiCheckboxes.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'
import { useGroupModulesStore } from 'src/stores/groupModules/groupModulesStore'

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const store = useGroupModulesStore()

const detail = computed(() => store.groupDetail)
const isLoading = computed(() => store.isDetailLoading)
const tab = ref('overview')
const tabs = [
  {
    label: 'Overview',
    value: 'overview',
  },
  {
    label: 'Modules',
    value: 'modules',
  },
]

const selectedModulesRaw = ref<(number | string)[]>([])
const initialSelectedModules = ref<(number | string)[]>([])
const modulesList = ref<any[]>([])
const savingModules = ref(false)

const getAllChildIds = computed(() => {
  const childIds: (number | string)[] = []
  modulesList.value.forEach((module) => {
    if (module.children && Array.isArray(module.children)) {
      module.children.forEach((child: any) => {
        if (child.id && !childIds.includes(child.id)) {
          childIds.push(child.id)
        }
      })
    }
  })
  return childIds
})

const getAllParentIds = computed(() => {
  return modulesList.value.map((m) => m.id).filter(Boolean)
})

const totalModulesCount = computed(() => {
  return getAllChildIds.value.length
})

const selectedModulesCount = computed(() => {
  return selectedModules.value.length
})

const selectedModules = computed({
  get: () => {
    const childIds = getAllChildIds.value
    const parentIds = getAllParentIds.value
    return selectedModulesRaw.value.filter((id) => {
      if (childIds.includes(id)) return true
      if (parentIds.includes(id) && !childIds.includes(id)) return false
      return false
    })
  },
  set: (value: (number | string)[]) => {
    const childIds = getAllChildIds.value
    const parentIds = getAllParentIds.value
    const filtered = value.filter((id) => {
      if (childIds.includes(id)) return true
      if (parentIds.includes(id) && !childIds.includes(id)) return false
      return false
    })
    selectedModulesRaw.value = [...new Set(filtered)]
  }
})

const selectAllModules = () => {
  const allChildIds = getAllChildIds.value
  const allParentIds = getAllParentIds.value
  const newSelection: (number | string)[] = [...allChildIds]

  allParentIds.forEach((parentId) => {
    if (allChildIds.includes(parentId) && !newSelection.includes(parentId)) {
      newSelection.push(parentId)
    }
  })

  selectedModulesRaw.value = [...new Set(newSelection)]
}

const clearAllModules = () => {
  selectedModulesRaw.value = []
}

watch(
  () => selectedModulesRaw.value,
  (newValue) => {
    if (!modulesList.value.length) return

    const childIds = getAllChildIds.value
    const selection = [...newValue]
    let needsUpdate = false
    const updatedSelection: (number | string)[] = [...selection]

    modulesList.value.forEach((module) => {
      if (module.children && module.children.length > 0 && childIds.includes(module.id)) {
        const parentId = module.id
        const allChildrenSelected = module.children.every((child: any) =>
          selection.includes(child.id)
        )
        const parentIdInSelection = selection.includes(parentId)

        if (allChildrenSelected && !parentIdInSelection) {
          updatedSelection.push(parentId)
          needsUpdate = true
        }
      }
    })

    if (needsUpdate) {
      selectedModulesRaw.value = [...new Set(updatedSelection)]
    }
  },
  { deep: true, flush: 'post' }
)

const isModulesSaveDisabled = computed(() => {
  if (savingModules.value) return true
  const allEmpty = selectedModules.value.length === 0
  const noChange =
    selectedModules.value.length === initialSelectedModules.value.length &&
    selectedModules.value.every(id => initialSelectedModules.value.includes(id)) &&
    initialSelectedModules.value.every(id => selectedModules.value.includes(id))
  return allEmpty || noChange
})

const fetchModules = async () => {
  try {
    const response = await api.get('/central/modules-informations/formatted-list')
    const data = response.data?.data || {}

    modulesList.value = Object.keys(data).map((moduleKey) => {
      const moduleGroup = data[moduleKey]
      const parent = moduleGroup.find((m: any) => m.module_type === 'DEFAULT')

      const children = moduleGroup.map((child: any) => ({
        id: child.id || child.module_id,
        name: child.name,
        alias: child.alias || child.name,
        module_id: child.module_id,
        module_type: child.module_type,
        status: child.status,
      }))

      const parentId = parent?.id || parent?.module_id || moduleKey

      return {
        id: parentId,
        name: parent?.alias || parent?.name || moduleKey,
        module_id: parent?.module_id || moduleKey,
        module_type: parent?.module_type,
        status: parent?.status,
        children,
      }
    })

    await fetchSelectedModules()
  } catch (error: any) {
    console.error('Error fetching modules:', error)
    $q.notify({
      type: 'negative',
      message: error?.response?.data?.message || 'Failed to load modules list',
    })
  }
}

const saveModules = async () => {
  try {
    savingModules.value = true
    const moduleIds: (number | string)[] = []

    modulesList.value.forEach((parentModule: any) => {
      if (parentModule.children && parentModule.children.length > 0) {
        parentModule.children.forEach((child: any) => {
          if (selectedModules.value.includes(child.id)) {
            const moduleId = child.module_id || child.id
            if (!moduleIds.includes(moduleId)) {
              moduleIds.push(moduleId)
            }
          }
        })
      }
    })

    await api.post(`/central/module-groups/${route.params.id}/sync-modules`, {
      modules: moduleIds.map((m) => String(m)),
    })

    $q.notify({ type: 'positive', message: 'Modules saved' })
    await refresh()
    initialSelectedModules.value = [...selectedModules.value]
  } catch (error: any) {
    $q.notify({ type: 'negative', message: error?.response?.data?.message || 'Failed to save modules' })
  } finally {
    savingModules.value = false
  }
}

const refresh = async () => {
  await store.fetchGroupModuleDetail(String(route.params.id))
}

const fetchSelectedModules = async () => {
  try {
    const { data } = await api.get(`/central/module-groups/${route.params.id}/modules`)
    const list = data?.data || data || []
    const moduleIds = Array.isArray(list) ? list.map((m: any) => m.module_id || m.id) : []
    const selectedIds: (number | string)[] = []

    modulesList.value.forEach((parentModule: any) => {
      if (parentModule.children && parentModule.children.length > 0) {
        parentModule.children.forEach((child: any) => {
          if (moduleIds.includes(child.module_id) || moduleIds.includes(child.id)) {
            selectedIds.push(child.id)
          }
        })
      }
    })

    selectedModulesRaw.value = selectedIds
    initialSelectedModules.value = [...selectedModules.value]
  } catch (error: any) {
    selectedModulesRaw.value = []
    initialSelectedModules.value = []
    console.error('Error fetching selected modules:', error)
  }
}

onMounted(async () => {
  if (route.params.id) {
    await refresh()
    await fetchModules()
  }
})

watch(
  () => route.params.id,
  async (newId) => {
    if (newId) {
      await refresh()
      await fetchSelectedModules()
    }
  },
  { immediate: false }
)

// Edit/Delete actions
const editItem = () => {
  router.push({ name: 'ModulesGroupsEdit', params: { id: route.params.id } })
}

const removeItem = () => {
  $q.dialog({ title: 'Confirm', message: 'Are you sure?', cancel: true, persistent: true }).onOk(async () => {
    try {
      await api.post('/central/module-groups/delete', { delete_rows: [route.params.id] })
      $q.notify({ type: 'positive', message: 'Deleted successfully' })
      router.push({ name: 'ModulesGroupsList' })
    } catch (error: any) {
      $q.notify({ type: 'negative', message: error?.response?.data?.message || 'Failed to delete' })
    }
  })
}
</script>
