<template>
  <main
    class="tw-flex tw-flex-col tw-items-center tw-justify-center tw-w-full tw-mx-auto  tw-bg-white tw-mt-2"
    style="height: calc(100vh - 85px);"
  >
    <div>
      <img :src="NoPermissonImage" class="tw-w-full tw-max-w-[360px] tw-h-[394.93px]" />
    </div>

    <div class="tw-flex tw-items-center tw-flex-col tw-text-center">
      <p class="H3 !tw-text-[26px] tw-text-primary-700 tw-mt-6">Permission Not Granted</p>
      <p class="tw-text-gray-700 tw-mt-3 tw-text-xl tw-w-full tw-max-w-[672px] tw-h-[84px]">
        You do not have the required permissions to access this page or perform this action.
      </p>
    </div>
  </main>
</template>
<script setup lang="ts">
import NoPermissonImage from 'assets/images/permission-not-granted.png'
</script>
