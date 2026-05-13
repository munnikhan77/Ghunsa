<template>
  <q-btn-dropdown
    color="base-white"
    :icon="`img:${googleAuth}`"
    no-caps
    label="Google Authenticator"
    class="tw-h-[60px] tw-flex-1 P3-M"
    flat
    :dropdown-icon="`img:${arrow_done_blue}`"
  >
    <q-list>
      <q-item
        clickable
        v-close-popup
        @click="
          redirectTo(
            'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2',
          )
        "
      >
        <q-item-section>
          <q-item-label class="tw-flex tw-items-center tw-gap-2">
            <DynamicHugeIcon :icon-name="AndroidIcon" />
            <UiFormLabel label="Android" class="tw-px-4" />
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item
        clickable
        v-close-popup
        @click="redirectTo('https://apps.apple.com/fr/app/google-authenticator/id388497605')"
      >
        <q-item-section>
          <q-item-label class="tw-flex tw-items-center tw-gap-2">
            <q-avatar :icon="`img:${ios}`" size="24px" />
            <UiFormLabel label="iOS" class="tw-px-4" />
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>

  <q-btn-dropdown
    color="base-white"
    no-caps
    :icon="`img:${microsoftAuth}`"
    class="tw-h-[60px] tw-flex-1 P3-M"
    label="Microsoft Authenticator"
    flat
    :dropdown-icon="`img:${arrow_done_blue}`"
  >
    <q-list>
      <q-item
        clickable
        v-close-popup
        @click="redirectTo('https://play.google.com/store/apps/details?id=com.azure.authenticator')"
      >
        <q-item-section>
          <q-item-label class="tw-flex tw-items-center tw-gap-2">
            <DynamicHugeIcon :icon-name="AndroidIcon" />
            <UiFormLabel label="Android" class="tw-px-4" />
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item
        clickable
        v-close-popup
        @click="redirectTo('https://apps.apple.com/us/app/microsoft-authenticator/id983156458')"
      >
        <q-item-section>
          <q-item-label class="tw-flex tw-items-center tw-gap-2">
            <q-avatar :icon="`img:${ios}`" size="24px" />
            <UiFormLabel label="iOS" class="tw-px-4" />
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>
</template>
<script setup lang="ts">
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'

import { AndroidIcon } from '@hugeicons-pro/core-stroke-standard'

import googleAuth from 'src/assets/svgs/google-authenticator.svg'
import microsoftAuth from 'src/assets/svgs/microsoft-authenticator.svg'
import ios from 'src/assets/svgs/ios.svg'
import arrow_done_blue from 'src/assets/svgs/arrow-done-blue.svg'
import UiFormLabel from 'src/components/common/UiFormLabel.vue'

const redirectTo = (url: string) => {
  window.open(url, '_blank')
}
</script>
