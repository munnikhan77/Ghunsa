<template>
  <q-card flat bordered style="min-width: 75vw">
    <q-card-section>
      <div class="text-h6">
        Edit your image
        <div class="text-caption">Crop, resize, or select a smm media ratio for your image.</div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-3">
          <q-scroll-area style="height: 500px; width: 100%">
            <div class="crop-template-list scroll" style="height: 100%">
              <div class="row q-col-gutter-md">
                <div
                  class="col-12 flex flex-center"
                  v-for="(templater, i) in sizeTemplateLists"
                  :key="i"
                  @click="changeAspectRatio(templater)"
                >
                  <q-card
                    flat
                    bordered
                    class="template text-blue-9 flex flex-center cursor-pointer"
                  >
                    <q-card-section class="q-pa-xs">
                      <div>
                        <div
                          class="template-size-preview flex flex-center"
                          :style="{
                            width: (templater.widthr / templater.heightr) * 50 + 'px',
                            height: 48 + 'px',
                          }"
                        >
                          <div class="template-size-label text-blue-9">
                            {{ templater.widthr }}:{{ templater.heightr }}
                          </div>
                        </div>
                      </div>
                    </q-card-section>
                    <q-card-section class="q-pa-xs">
                      <div class="template-label text-blue-9 flex flex-center">
                        <DynamicHugeIcon :icon-name="templater.icon" color="#2374E1" :size="32" />{{
                          templater.templateLabel
                        }}
                      </div>
                    </q-card-section>
                  </q-card>
                </div>
              </div>
            </div>
          </q-scroll-area>
        </div>
        <div class="col-9">
          <cropper ref="cropperRef" class="cropper" :src="img" :stencil-props="cropperOptions" />
          <div class="column items-center no-scroll">
            <div class="column items-center no-wrap">
              <div class="container"></div>
            </div>
          </div>
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="right">
      <q-btn :disable="finishing" flat label="Cancel" color="primary" v-close-popup />
      <q-btn :loading="finishing" @click="finish()" label="Save" color="primary" />
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'
import DynamicHugeIcon from 'src/components/common/DynamicHugeIcon.vue'
import { Facebook01Icon, InstagramIcon } from '@hugeicons-pro/core-stroke-standard'
import { api } from 'boot/axios'

const props = defineProps({
  image: {
    type: String || null,
    default: '',
  },
})
const emit = defineEmits(['finishCropper'])

const img = ref('')

interface CropperInstance {
  getResult: () => { canvas: HTMLCanvasElement }
  refresh: () => void
}

const cropperRef = ref<CropperInstance | null>(null)
const finishing = ref(false)

const finish = () => {
  finishing.value = true
  if (cropperRef.value != null) {
    const { canvas } = cropperRef.value.getResult()
    if (canvas) {
      canvas.toBlob((blob: any) => {
        const formData = new FormData()
        formData.append('croppedImage', blob /*, 'example.png' */)
        formData.set('upload_for', 'image')
        formData.set('uploaded_file', blob)
        api
          .post('master/medias/upload', formData)
          .then((r) => {
            emit('finishCropper', r.data.data)
          })
          .catch(() => {})
      }, 'image/jpeg')
    }
  }
}

const cropperOptions = {
  aspectRatio: 1 / 1,
}

const changeAspectRatio = (template: any) => {
  cropperOptions.aspectRatio = template.widthr / template.heightr
  if (cropperRef.value) {
    cropperRef.value.refresh()
  }
}
const sizeTemplateLists = ref([
  {
    templateLabel: 'Post',
    widthr: 1.91,
    heightr: 1,
    icon: Facebook01Icon,
  },
  {
    templateLabel: 'Highlighted',
    widthr: 1.67,
    heightr: 1,
    icon: Facebook01Icon,
  },
  {
    templateLabel: 'Carousel',
    widthr: 1,
    heightr: 1,
    icon: Facebook01Icon,
  },
  {
    templateLabel: 'Landscape',
    widthr: 1.91,
    heightr: 1,
    icon: Facebook01Icon,
  },
  {
    templateLabel: 'Portrait',
    widthr: 4,
    heightr: 5,
    icon: InstagramIcon,
  },
  {
    templateLabel: 'Square',
    widthr: 1,
    heightr: 1,
    icon: InstagramIcon,
  },
])

onMounted(() => {
  img.value = props.image
})
</script>

<style>
.container {
  width: 93%;
  margin: 3px;
}

.container img {
  display: block;
  max-width: 100%;
  max-height: 400px;
}

.template {
  width: 110px;
  height: 120px;
  background: #fff;
  padding: 5px;
}

.template-label {
  text-align: center;
}

.template-size-preview {
  background: rgba(49, 124, 227, 0.24);
}

.cropper {
  height: 500px;
  width: 100%;
  background: #ddd;
}
</style>
