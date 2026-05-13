<template>
  <div class="tw-flex tw-gap-4">
    <q-tooltip v-if="tooltip"> {{ profile?.name }} ({{ profile?.raw_id }}) </q-tooltip>
    <div
      :class="[
        'tw-flex tw-gap-4 tw-items-center tw-pl-2 tw-pr-2 tw-pb-[6px] tw-pt-[8px] tw-border tw-border-solid tw-rounded tw-w-full tw-transition-all',
        {
          'hover:tw-bg-primary-50 ': !profile.is_expired && !isActive,
          'hover:tw-bg-error-50 ': profile.is_expired && !isActive,
        },
        {
          'tw-bg-primary-100 tw-border-primary-200 tw-text-gray-700':
            isActive && !profile.is_expired,
          'tw-bg-error-100 tw-border-error-200 tw-text-gray-700': isActive && profile.is_expired,
          'tw-bg-white tw-border-primary-100 tw-text-gray-500': !isActive,
          'tw-bg-white !tw-border-error-100 tw-text-gray-500': !isActive && profile.is_expired,
        },
        dense ? 'tw-h-[32px]' : 'tw-h-[40px]',
      ]"
    >
      <SocialMediaIcon :image="profile.photo" :profileType="profile?.profile_type" />

      <p :class="labelClass" v-if="!miniMode">{{ profile?.name }} ({{ profile?.raw_id }})</p>

      <DynamicHugeIcon
        v-if="profile.is_expired && !miniMode"
        :icon-name="AlertCircleIcon"
        :size="18"
        color="#D92D20"
        class="tw-min-w-[18px]"
      />

      <UiIconButton
        v-if="link && link.length"
        :dense="true"
        :huge-icon="MoreVerticalCircle01Icon"
        icon-color="#659EEA"
        :icon-size="20"
        :button-size="30"
        variant="round"
        class="tw-mb-1"
        borderColor="transparent"
        iconVariant="solid"
      >
        <q-menu
          style="box-shadow: 2px 2px 10px 0px rgba(35, 116, 225, 0.1); width: 200px"
          :offset="[0, 0]"
          class="P3 tw-text-gray-500 tw-rounded-lg"
        >
          <q-list>
            <q-item @click="handleViewOnPlatform(link)" clickable class="hover:tw-bg-primary-50">
              <q-item-section>View on platform</q-item-section>
            </q-item>
            <!-- <q-item clickable class="hover:tw-bg-primary-50">
              <q-item-section>Mark as Follow up</q-item-section>
            </q-item>

            <q-item clickable class="hover:tw-bg-primary-50">
              <q-item-section>Assign</q-item-section>
            </q-item> -->
          </q-list>
        </q-menu>
      </UiIconButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { AlertCircleIcon, MoreVerticalCircle01Icon } from '@hugeicons-pro/core-stroke-standard'

import { openLinkInNewTab } from 'src/utils/browserUtils'

import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'
// import SocialMediaIcon from 'src/pages/social-media/profiles/common/SocialMediaIcon.vue'

defineProps({
  profile: {
    type: Object,
    required: true,
  },
  isActive: Boolean,
  link: {
    type: String,
    required: false,
  },
  labelClass: {
    type: String,
    default: '',
  },
  tooltip: {
    type: Boolean,
    default: false,
  },
  miniMode: {
    type: Boolean,
    default: false,
  },
  dense: {
    type: Boolean,
    default: false,
  },
})

const handleViewOnPlatform = (link: string) => {
  if (!link) return
  openLinkInNewTab(link)
}
</script>
