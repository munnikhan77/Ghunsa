<template>
  <UiDialog
    v-model:show="lightBoxModel"
    :persistent="true"
    position="standard"
    width="66vw"
    @back="closeDialog"
  >
    <template #title>
      <div class="tw-flex tw-gap-2">
        <UiIconButton
          v-if="enableRotate"
          :dense="true"
          :button-size="32"
          :huge-icon="RefreshIcon"
          :icon-size="20"
          iconVariant="stroke"
          iconType="rounded"
          icon-color="blue-8"
          tooltip="Rotate Image"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="rotationHandler"
          class="tw-z-20"
        />
        <UiIconButton
          :dense="true"
          :button-size="32"
          :huge-icon="PlayIcon"
          :icon-size="20"
          iconVariant="stroke"
          iconType="rounded"
          icon-color="blue-8"
          tooltip="Preview"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="handleOpenInNewTab()"
          class="tw-z-20"
        />
      </div>
    </template>
    <template #body>
      <div class="tw-relative flex tw-gap-4 tw-items-center tw-justify-center tw-w-full">
        <UiIconButton
          :disable="activeSlideIndex === 0"
          :dense="true"
          :button-size="40"
          :huge-icon="ArrowLeft01Icon"
          :icon-size="20"
          iconVariant="stroke"
          iconType="rounded"
          icon-color="blue-8"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="prevSlide"
          class="tw-z-10 tw-absolute tw-left-5 tw-pointer-events-auto"
          :class="activeSlideIndex === 0 ? 'tw-opacity-40' : ''"
          v-if="medias.length > 1"
        />

        <div class="tw-w-full">
          <swiper
            :spaceBetween="20"
            :pagination="true"
            :modules="modules"
            @swiper="onSwiper"
            @slideChange="onSlideChange"
            :initialSlide="props.index"
            :touchStartPreventDefault="false"
            :zoom="{ maxRatio: 2, panOnMouseMove: true }"
          >
            <swiper-slide
              v-for="(media, index) in props.medias"
              :key="index"
              class="tw-flex tw-items-center tw-justify-center"
            >
              <div
                v-if="media.aggregate_type === 'image'"
                class="tw-relative tw-h-full tw-w-full tw-flex tw-flex-col tw-items-center tw-justify-center tw-rounded"
              >
                <div class="swiper-zoom-container tw-z-10 tw-transition-transform tw-duration-300">
                  <div
                    :style="rotationStyle(index)"
                    class="tw-transition-transform tw-duration-300"
                  >
                    <img :src="media.path" class="tw-h-[600px]" />
                  </div>
                </div>
              </div>

              <div
                v-else-if="media.aggregate_type === 'video'"
                class="swiper-no-zoom tw-h-full tw-w-full tw-flex tw-items-center tw-justify-center"
              >
                <video :src="media.path" class="tw-max-h-full tw-max-w-full" controls autoplay />
              </div>
            </swiper-slide>
          </swiper>
        </div>
        <UiIconButton
          :disable="activeSlideIndex === props.medias.length - 1"
          :dense="true"
          :button-size="40"
          :huge-icon="ArrowRight01Icon"
          :icon-size="20"
          iconVariant="stroke"
          iconType="rounded"
          icon-color="blue-8"
          border-color="#DEEAFB"
          background-color="#F0F8FE"
          @click="nextSlide"
          class="tw-z-10 tw-absolute tw-right-5 tw-pointer-events-auto"
          :class="activeSlideIndex === props.medias.length - 1 ? 'tw-opacity-40' : ''"
          v-if="medias.length > 1"
        />
      </div>
      <slot name="footer" />
    </template>
  </UiDialog>
</template>

<script setup lang="ts">
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  PlayIcon,
  RefreshIcon,
} from '@hugeicons-pro/core-stroke-standard'
import UiDialog from 'sociair-quasar-crud/src/templates/UiDialog.vue'
import UiIconButton from 'sociair-quasar-crud/src/templates/UiIconButton.vue'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination, Zoom } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { computed, ref, watch } from 'vue'

interface MediaItem {
  id?: number
  path: string
  caption?: string | null
  size?: number
  mime_type?: string
  extension?: string
  aggregate_type?: string
  filename?: string
  alt?: string
  tag?: string | null
  reference_name?: string | null
  created_at?: string
}

const modules = [Pagination, Navigation, Zoom]

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    medias: MediaItem[]
    index?: number
    enableRotate?: boolean
    rotateStep?: number
  }>(),
  {
    index: 0,
    enableRotate: true,
    rotateStep: 90,
  },
)

const emit = defineEmits(['update:modelValue'])

const swiperInstance = ref<SwiperType>()
const activeSlideIndex = ref(0)

const lightBoxModel = computed<boolean>({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:modelValue', value),
})

const closeDialog = () => {
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  () => {
    currentRotation.value = {}
    console.log('swiperInstance.value', swiperInstance.value)
  },
)
const onSwiper = (swiper: SwiperType) => {
  swiperInstance.value = swiper
  activeSlideIndex.value = swiper.activeIndex
  resetTransforms()
}

const onSlideChange = () => {
  activeSlideIndex.value = swiperInstance.value?.activeIndex ?? 0
  resetTransforms()

  // Pause all videos
  const videos = document.querySelectorAll<HTMLVideoElement>('.swiper-slide video')
  videos.forEach((video) => video.pause())

  // Play only the active slide's video
  const activeSlide =
    document.querySelectorAll<HTMLVideoElement>('.swiper-slide')[activeSlideIndex.value]
  const video = activeSlide?.querySelector?.('video')
  if (video) {
    video.muted = true // mute to ensure autoplay works
    video.play().catch((err) => console.warn('Video autoplay failed', err))
  }
}

const nextSlide = () => {
  swiperInstance.value?.slideNext()
}

const prevSlide = () => {
  swiperInstance.value?.slidePrev()
}

const currentRotation = ref<{ [key: number]: number }>({})

const resetTransforms = () => {
  Object.keys(currentRotation.value).forEach((key) => {
    currentRotation.value[parseInt(key)] = 0
  })
}

const rotationHandler = () => {
  if (!props.enableRotate) return
  const step = props.rotateStep ?? 90
  const currentIndex = activeSlideIndex.value
  currentRotation.value[currentIndex] = (currentRotation.value[currentIndex] || 0) + step
}

const rotationStyle = (index: number) => ({
  transform: `rotate(${currentRotation.value[index] || 0}deg)`,
  transition: 'transform 0.3s ease',
})

const handleOpenInNewTab = () => {
  const currentMedia = props.medias[activeSlideIndex.value]
  if (currentMedia?.path) {
    window.open(currentMedia.path, '_blank')
  }
}
</script>

<style scoped lang="scss">
.swiper {
  width: auto;
  height: 600px;
}

.swiper-slide {
  text-align: center;
  font-size: 24px;
  background: transparent;
  display: flex;
  justify-content: center;
  align-items: center;
}

.swiper-slide img,
video {
  display: block;
  height: 600px;
  width: auto;
  object-fit: contain;
}

.swiper-button-next {
  display: none;
}

.swiper-button-prev {
  display: none;
}
</style>
