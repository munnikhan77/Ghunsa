<template>
  <q-img
    :fit="fit"
    :src="computedSrc"
    :class="computedClass"
    @click="allowClick ? (showDialog = true) : null"
  >
    <template v-slot:error>
      <slot name="error"></slot>
    </template>
  </q-img>

  <UiLightBox v-model="showDialog" :medias="[{ path: computedSrc, aggregate_type: 'image' }]" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PropType } from 'vue'
import UiLightBox from 'src/components/common/UiLightBox.vue'

const props = defineProps({
  src: {
    type: String,
    default: null as string | null,
  },
  fit: {
    type: String as PropType<'cover' | 'fill' | 'contain' | 'none' | 'scale-down'>,
    default: 'cover',
  },
  placeholder: {
    type: String,
    default: '600x400',
  },
  label: {
    type: String,
    default: '',
  },
  allowClick: {
    type: Boolean,
    default: false,
  },
  class: {
    type: String,
    required: false,
  },
})

const showDialog = ref(false)

const computedSrc = computed(() => {
  return props.src ?? `https://placehold.co/${props.placeholder}?text=${props.label}`
})

const computedClass = computed(() => {
  return [props.class, 'tw-cursor-pointer']
})
</script>

<style lang="scss" scoped>
.image-dialog {
  min-width: 300px;
}
</style>
