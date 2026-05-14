<template>
  <q-card flat bordered style="min-width: 40vw">
    <q-card-section>
      <div class="text-h6">
        Edit your image

        <div class="text-caption">{{ caption }}</div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-2" v-if="!aspectRatio">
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
                    :class="{
                      'bg-blue-1 border': selectedAspectRatio === templater.aspectRatio,
                    }"
                  >
                    <q-card-section class="q-pa-xs">
                      <div
                        class="template-size-preview flex flex-center"
                        :style="{
                          width: templater.aspectRatio * 40 + 'px',
                          height: '40px',
                        }"
                      >
                        <div class="template-size-label text-blue-9">{{ templater.label }}</div>
                      </div>
                    </q-card-section>
                  </q-card>
                </div>
              </div>
            </div>
          </q-scroll-area>
        </div>
        <div :class="aspectRatio ? 'col-12' : 'col-10'">
          <cropper
            :stencil-props="{
              handlers: {},
              movable: movable,
              resizable: resizable,
              aspectRatio: selectedAspectRatio,
            }"
            :resize-image="{ adjustStencil: adjustStencil }"
            :image-restriction="imageRestriction"
            class="cropper"
            ref="cropperRef"
            :src="image"
          />
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="right">
      <q-btn
        :disable="finishing"
        flat
        label="Cancel"
        color="primary"
        v-close-popup
        @click="cancel()"
      />
      <q-btn :loading="finishing" @click="finish()" label="Save" color="primary" />
    </q-card-actions>
  </q-card>
</template>

<script setup lang="ts">
import { ref, defineProps, defineEmits } from 'vue'
import { Cropper } from 'vue-advanced-cropper'
import 'vue-advanced-cropper/dist/style.css'

const props = defineProps({
  image: {
    type: String,
    default: '',
  },
  aspectRatio: {
    type: Number,
    default: null,
  },
  resizable: {
    type: Boolean,
    default: false,
  },
  movable: {
    type: Boolean,
    default: false,
  },
  adjustStencil: {
    type: Boolean,
    default: false,
  },
  caption: {
    type: String,
    default: 'Edit your image',
  },
  imageRestriction: {
    type: String,
    default: 'stencil',
  },
})

const emit = defineEmits(['closeCropper', 'cancelCropper'])

interface CropperInstance {
  getResult: () => { canvas: HTMLCanvasElement }
  refresh: () => void
}

const cropperRef = ref<CropperInstance | null>(null)
const finishing = ref(false)

const selectedAspectRatio = ref(props.aspectRatio || 1 / 1)

const sizeTemplateLists = ref([
  {
    templateLabel: 'Post',
    label: '1:1',
    aspectRatio: 1 / 1,
  },
  {
    templateLabel: 'Carousel',
    label: '2.5:1',
    aspectRatio: 2.5 / 1,
  },
])

const finish = () => {
  if (cropperRef.value) {
    const { canvas } = cropperRef.value.getResult()
    if (canvas) {
      // detect if original was PNG
      console.log(props.image)
      const isPng = props.image.toLowerCase().endsWith('.png')

      const mimeType = 'image/png'
      const fileName = 'cropped.png'
      console.log('is png', isPng)
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], fileName, { type: mimeType })
          emit('closeCropper', file)
        }
      }, mimeType)
    }
  }
}

const cancel = () => {
  emit('cancelCropper')
}

const changeAspectRatio = (template: { aspectRatio: number }) => {
  selectedAspectRatio.value = template.aspectRatio
  if (cropperRef.value) {
    cropperRef.value.refresh()
  }
}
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
