<template>
  <div class="tw-flex tw-flex-col tw-py-3">
    <div class="tw-flex tw-items-center tw-justify-between">
      <div class="S1 tw-text-gray-500">Profiles</div>
      <UiIconButton dense icon-color="primary" :huge-icon="Add01Icon" icon-variant="solid">
        <q-menu
          fit
          class="assigned-members tw-rounded-lg tw-max-h-[400px]"
          v-model="profileMenu"
          self="center start"
          anchor="center end"
          @update:model-value="$emit('update:modelValue', $event)"
          style="box-shadow: 2 2 10 0px #2374e1"
          :offset="offset"
        >
          <div class="tw-p-3 tw-min-w-[500px] tw-flex tw-flex-col tw-gap-3 tw-max-w-72">
            <div class="tw-text-primary-700 H4">Profiles</div>

            <div class="tw-flex tw-items-center tw-gap-2">
              <q-input
                v-model="searchText"
                outlined
                debounce="500"
                dense
                :placeholder="`Search profiles`"
                clearable
                class="tw-flex-grow"
              >
                <template v-slot:append>
                  <q-icon name="search" />
                </template>
              </q-input>
              <UiButton
                v-if="profileGroups.length"
                :radius="4"
                :label="showProfileGroups ? 'Hide Groups' : 'View Groups'"
                @click="handleToggleProfileGroups"
              />
            </div>

            <div v-if="!showProfileGroups">
              <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
                <div class="P3-M tw-text-primary-700">Assigned profiles:</div>
              </div>

              <div class="tw-flex tw-flex-wrap tw-gap-2">
                <div v-for="profile in selectedProfiles" :key="profile.raw_id" class="tw-relative">
                  <SocialMediaNewCard
                    miniMode
                    :profile="profile"
                    :isActive="selectedProfiles?.some((p) => p.raw_id === profile.raw_id)"
                    class="tw-cursor-pointer"
                    label-class="P3 tw-line-clamp-1 tw-text-gray-700"
                    tooltip
                  />

                  <DynamicHugeIcon
                    :iconName="MultiplicationSignIcon"
                    variant="stroke"
                    :size="20"
                    color="red"
                    class="tw-cursor-pointer tw-absolute tw--top-2 tw--right-2 tw-z-50 tw-bg-primary-50 tw-rounded-full tw-p-1 tw-w-5 tw-h-5"
                    @click.stop="handleRemoveProfile(profile)"
                  >
                    <q-tooltip>Remove</q-tooltip>
                  </DynamicHugeIcon>
                </div>
              </div>
            </div>

            <div class="tw-flex tw-gap-2" v-if="!showProfileGroups">
              <div>
                <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
                  <div class="P3-M tw-text-primary-700">Profiles:</div>
                </div>

                <div class="tw-grid tw-grid-cols-2 tw-gap-2">
                  <SocialMediaNewCard
                    v-for="profile in profiles"
                    :key="profile.raw_id"
                    :profile="profile"
                    :isActive="selectedProfiles?.some((p) => p.raw_id === profile.raw_id)"
                    class="tw-cursor-pointer"
                    label-class="P3 tw-line-clamp-1 tw-text-gray-700"
                    tooltip
                    @click="handleSelectProfile(profile)"
                    dense
                  />
                </div>
              </div>
            </div>

            <div v-if="showProfileGroups && profileGroups.length">
              <div class="tw-flex tw-items-center tw-justify-between tw-mb-2">
                <div class="P3-M tw-text-primary-700">Profile Groups:</div>
              </div>
              <div class="tw-grid tw-grid-cols-2 tw-gap-2">
                <div
                  v-for="group in profileGroups"
                  :key="group.id"
                  class="tw-border tw-border-solid tw-rounded tw-bg-white tw-border-primary-200 tw-flex tw-items-center !tw-h-[40px] tw-pl-2 tw-pr-2 tw-pb-[6px] tw-pt-[8px] tw-cursor-pointer hover:tw-bg-primary-50"
                  @click="handleSelectProfileGroup(group)"
                >
                  <p class="P3-M tw-line-clamp-1 tw-text-gray-700">
                    {{ group.name }}
                  </p>
                </div>
              </div>
            </div>

            <UiButton
              :label="showProfileGroups ? 'Add New Group' : 'Add New Profile'"
              :icon="PlusSignIcon"
              labelClass="B2 tw-text-primary-50"
              @click="handleAddNew"
            />
          </div>
        </q-menu>
      </UiIconButton>
    </div>
    <div class="tw-flex tw-flex-col tw-gap-2">
      <SocialMediaNewCard
        :profile="profile"
        :isActive="true"
        class="tw-cursor-pointer"
        v-for="profile in paginatedSelectedProfiles"
        :key="profile.raw_id"
        label-class="S2 tw-line-clamp-1 tw-text-gray-700"
        tooltip
        dense
        @click="handleViewProfile(profile)"
      />

      <div
        class="tw-flex tw-items-center tw-justify-center tw-text-primary-500 tw-cursor-pointer hover:tw-underline"
        v-if="selectedProfiles.length > paginatedSelectedProfiles.length"
        @click="handleViewMore"
      >
        <p>View More</p>
      </div>
    </div>
  </div>

  <UiDialog
    v-model:show="showAddDialog"
    maximized
    position="right"
    :title="`Add New ${module_infos?.alias}`"
    :width="'calc(2 / 3 * 100vw)'"
    :max-width="'calc(2 / 3 * 100vw)'"
    :backgroundColor="`#FF0000 tw-p-0`"
    @close="handleToggleDialog"
    @back="handleToggleDialog"
  >
    <template #title>
      <span class="q-ml-lg">{{ `Add New ${module_infos?.alias}` }}</span>
    </template>
    <template #body>
      <CustomComponent
        v-if="module_infos?.component_path"
        :component-path="module_infos?.component_path"
        :back-button="false"
        @cancel="handleToggleDialog"
      />

      <CreateForm
        v-else-if="module_infos"
        form-type="add"
        close-mode="modal"
        :route-path="module_infos?.routePath"
        :dynamic-store-name="module_infos?.storeName"
        :api-url="module_infos?.apiUrlPath"
        @saved="handleOnSave"
        @cancel="handleToggleDialog"
      />
    </template>
  </UiDialog>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar'
import { api } from 'src/boot/axios'
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

import { storeToRefs } from 'pinia'
import { useSocialMediaStore } from 'src/stores/social-media/socialMediaStore'

import CreateForm from 'sociair-quasar-crud/src/templates/CreateForm.vue'
import CustomComponent from 'sociair-quasar-crud/src/templates/CustomComponent.vue'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import SocialMediaNewCard from 'src/pages/common/SocialMediaNewCard.vue'

import {
  Add01Icon,
  MultiplicationSignIcon,
  PlusSignIcon,
} from '@hugeicons-pro/core-stroke-standard'

import type { Profile } from 'src/interfaces/chat/conversation.interface'
import { findModuleMetaData } from 'src/utils/moduleUtils'
import type { Ref } from 'vue'
import { computed } from 'vue'

interface ModuleMetaData {
  apiUrlPath?: string
  eloquentModel?: string
  routePath?: string
  storeName?: string
  alias?: string
  component_path?: string
}

const { profiles } = storeToRefs(useSocialMediaStore())
const { profileTypeToIcon } = useSocialMediaStore()

const page = ref(1)
const pagination = ref(5)
const router = useRouter()
const q = useQuasar()
const showProfileGroups = ref(false)
const profileMenu = ref()
const searchText = ref<string>(null)

const selectedProfiles = ref<any[]>([])

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  modelId: {
    type: String,
    default: null,
  },
  offset: {
    type: Array,
    default: () => [18, 0],
  },
  size: {
    type: String as () => 'sm' | 'md' | 'lg',
    default: 'md',
  },
})

const showAddDialog = ref(false)

const paginatedSelectedProfiles = computed(() => {
  return selectedProfiles.value.slice(0, page.value * pagination.value)
})

const handleViewMore = () => {
  page.value += 1
}

const handleToggleDialog = () => {
  showAddDialog.value = !showAddDialog.value
}

const module_infos: Ref<ModuleMetaData> = computed(() => {
  return findModuleMetaData('PROFILE_GROUP') as ModuleMetaData
})

const handleAddNewGroup = () => {
  showAddDialog.value = true
}

const handleOnSave = () => {
  handleFetchProfileGroups()
  showAddDialog.value = false
}

const handleSelectProfile = (profile: any) => {
  const index = selectedProfiles.value.findIndex((p) => p.raw_id === profile.raw_id)

  if (index === -1) {
    selectedProfiles.value.unshift(profile)
  } else {
    selectedProfiles.value.splice(index, 1)
  }
}

const handleRemoveProfile = (profile: any) => {
  q.dialog({
    title: 'Remove Profile',
    message: `Are you sure you want to remove the profile "${profile.name}" for this user?`,
    cancel: true,
    persistent: true,
  }).onOk(() => {
    const index = selectedProfiles.value.findIndex((p) => p.raw_id === profile.raw_id)
    if (index !== -1) {
      selectedProfiles.value.splice(index, 1)
    }
  })
}

const initialFetched = ref(false)
const profileGroups = ref<any[]>([])

const handleFetchAssignedProfiles = () => {
  api
    .get(`/smm/user-profiles/${props.modelId}?rowsPerPage=1000`)
    .then((response) => {
      selectedProfiles.value = response.data.data.map((profile: Profile) => ({
        ...profile,
        categoryIcon: profileTypeToIcon(profile.profile_type),
      }))
    })
    .catch((error) => {
      console.error('Error fetching assigned profiles:', error)
    })
    .finally(() => {
      initialFetched.value = true
    })
}

const handleUpdateAssignedProfiles = () => {
  if (props.modelId) {
    api
      .post(`/smm/user-profiles/${props.modelId}`, {
        profiles: selectedProfiles.value.map((profile) => profile.id),
      })
      .then(() => {
        useSocialMediaStore().fetchProfiles()
      })
      .catch((error) => {
        console.error('Error updating assigned profiles:', error)
      })
  }
}

const handleFetchProfileGroups = () => {
  api
    .get('/smm/profile-groups')
    .then((response) => {
      profileGroups.value = response.data.data
    })
    .catch((error) => {
      console.error('Error fetching profile groups:', error)
    })
}

const handleFetchProfiles = () => {
  const query = searchText.value?.trim() || ''
  useSocialMediaStore().fetchProfiles(false, query)
}

const handleToggleProfileGroups = () => {
  showProfileGroups.value = !showProfileGroups.value
}

const handleSelectProfileGroup = (group: { id: number; name: string }) => {
  const groupProfiles = profiles.value.filter((profile) => profile.group?.id === group.id)

  groupProfiles.forEach((profile) => {
    const exists = selectedProfiles.value.some((p) => p.id === profile.id)
    if (!exists) {
      selectedProfiles.value.push(profile)
    }
  })

  showProfileGroups.value = false
}

const handleAddNew = () => {
  if (showProfileGroups.value) {
    handleAddNewGroup()
  } else {
    router.push({
      name: 'Connect',
    })
  }
}

const handleViewProfile = (profile) => {
  const url = router.resolve({
    name: 'ProfileSetting',
    query: {
      raw_id: profile?.raw_id,
    },
  }).href

  window.open(url, '_blank')
}

watch(
  () => selectedProfiles.value,
  () => {
    page.value = 1
    if (!initialFetched.value) return
    handleUpdateAssignedProfiles()
  },
  { deep: true },
)

watch(searchText, () => {
  handleFetchProfiles()
})

watch(
  () => props.modelId,
  () => {
    if (props.modelId) {
      handleFetchAssignedProfiles()
    }
  },
  { immediate: true },
)

onMounted(() => {
  useSocialMediaStore().fetchProfiles()
  handleFetchProfileGroups()
})
</script>

<style scoped></style>
