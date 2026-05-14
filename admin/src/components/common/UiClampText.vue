<template>
  <div class="tw-relative" :style="computedStyle">
    <div
      ref="textEl"
      class="tw-line-clamp-1"
      :class="{ 'tw-underline': row?.product?.id && redirect_path }"
      @mouseenter="checkOverflow"
      @click="handleRediect"
      :style="{ width: 'fit-content', maxWidth: '100%' }"
    >
      {{ content }}
    </div>
    <q-tooltip v-if="showTooltip">{{ content }}</q-tooltip>
  </div>
</template>

<script setup lang="ts">
import { openLinkInNewTab } from 'src/utils/browserUtils'
import { ref, onMounted, computed, watch, nextTick } from 'vue'
interface Props {
  content: string
  width?: string
  tooltip?: boolean
  tooltipOnOverflow?: boolean
  redirect_path?: string
  row?: any
}

const props = withDefaults(defineProps<Props>(), {
  content: '',
  width: '100px',
  tooltip: false,
  tooltipOnOverflow: false,
})

const textEl = ref<any>(null)
const showTooltip = ref(false)

const computedStyle = computed(() => {
  return {
    'max-width': props.width,
  }
})

const checkOverflow = () => {
  const clientWidth = parseFloat(textEl.value.getBoundingClientRect().width)
  const containerWidth = parseFloat(props.width.replace('px', ''))

  if (props.tooltipOnOverflow && !props.tooltip) {
    if (!textEl.value) return
    showTooltip.value = clientWidth >= containerWidth
  } else if (props.tooltipOnOverflow && props.tooltip) {
    if (!textEl.value) return
    showTooltip.value = clientWidth >= containerWidth
  } else if (!props.tooltipOnOverflow && props.tooltip) {
    showTooltip.value = true
  } else {
    showTooltip.value = false
  }
}

const handleRediect = () => {
  if (!props?.redirect_path && !props?.row?.product) return
  openLinkInNewTab(`${props?.redirect_path}/${props?.row?.product?.id}`)
}

watch(
  () => props.content,
  async () => {
    await nextTick()
    checkOverflow()
  },
)

onMounted(() => {
  checkOverflow()
})
</script>

<style scoped></style>
