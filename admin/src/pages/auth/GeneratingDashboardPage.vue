<template>
  <div class="tw-my-[60px] tw-h-full tw-mx-auto tw-flex tw-flex-col tw-w-full tw-max-w-[1047px] tw-gap-[41px]">
    <div class="tw-flex tw-items-center tw-gap-4">
      <div class="tw-flex tw-flex-col tw-gap-2 tw-w-full tw-max-w-[967px]">
        <UiTitle label="Generating Your Dashboard" />
        <UiDescription
          data="We're currently working on generating your pages to provide you with the best experience possible. Hang tight!"
        />
      </div>

      <CircularProgress />

    </div>

    <img :src="dashboard" class="tw-h-[585px] tw-w-full tw-max-w-[1047px] tw-object-cover" />

    <UiDialog width="tw-w-full tw-max-w-[600px]" v-model:show="openWelcomeDialog" title="" position="standard">
      <template #body>
        <div class="tw-flex tw-flex-col tw-gap-10 tw-items-center">
          <img :src="welcomeImage" alt="welcome-image" />
          <div class="tw-flex tw-flex-col tw-items-center tw-gap-3 tw-w-full tw-max-w-[552px]">
            <div class="tw-flex tw-gap-2 tw-items-center">
              <UiTitle label="Welcome to" />
              <img :src="sociair" alt="sociair" class="tw-w-[79.2px] tw-h-[20px]"/>
            </div>
            <UiDescription
              class="tw-text-center"
              data="Simplify your workflow, strengthen relationships, and grow with ease. Explore features and manage contacts effortlessly. We're here to help!"
            />
          </div>
          <UiButton
            label="Get started"
            :paddingX="16"
            :paddingY="2"
            :radius="4"
            class="B2 tw-max-h-10 tw-w-[117px]"
            @click="getStarted"
          />
        </div>
      </template>
    </UiDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import UiButton from 'sociair-quasar-crud/src/templates/UiButton.vue'
import UiTitle from 'src/pages/auth/common/UiTitle.vue'
import UiDescription from 'src/pages/auth/common/UiDescription.vue'
import CircularProgress from 'src/pages/auth/common/CircularProgress.vue'
import dashboard from 'src/assets/svgs/dashboard-image.svg'
import welcomeImage from 'src/assets/svgs/welcome-image.svg'
import sociair from 'src/assets/svgs/sociair.svg'


const openWelcomeDialog = ref<boolean>(false)
const getStarted = () => {
  openWelcomeDialog.value = false

}

onMounted(() => {
  setTimeout(() => {
    openWelcomeDialog.value = true
  }, 3000)
})
</script>

<style lang="scss" scoped>
.gradient-progress .q-circular-progress__svg circle {
  stroke: url(#gradient-progress);
}

.gradient-progress .q-circular-progress__head {
  background: linear-gradient(180deg, #2374e1 0%, #e234b1 100%);
}

</style>
