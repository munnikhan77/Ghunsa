<template>
  <q-scroll-area
    :visible="visible"
    :class="[scrollClass, scrollClassHorizontal]"
    :vertical-thumb-style="thumbStyle"
    :vertical-bar-style="barStyle"
    :horizontal-bar-style="barStyle"
    :horizontal-thumb-style="thumbStyle"
    class="scroll-container"
    ref="scrollArea"
  >
    <div class="tw-relative" ref="contentArea">
      <slot></slot>
    </div>
  </q-scroll-area>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick, watch, useSlots } from 'vue'

withDefaults(
  defineProps<{
    visible?: boolean
  }>(),
  {
    visible: true,
  },
)

const emit = defineEmits<{
  (e: 'overflowing'): void
  (e: 'overflowing-horizontal'): void
}>()

const slots = useSlots()
const isOverflowing = ref(false)
const isOverflowingHorizontal = ref(false)
const scrollArea = ref<any>(null)
const contentArea = ref<any>(null)

const checkOverflow = () => {
  nextTick(() => {
    if (!scrollArea.value || !contentArea.value) {
      isOverflowing.value = false
      return
    }

    const container = scrollArea.value.$el as HTMLElement
    const content = contentArea.value as HTMLElement

    isOverflowing.value = content.scrollHeight > container.clientHeight - 15

    if (isOverflowing.value) {
      emit('overflowing')
    }
  })
}

const checkOverflowHorizontal = () => {
  nextTick(() => {
    if (!scrollArea.value || !contentArea.value) {
      isOverflowingHorizontal.value = false
      return
    }

    const container = scrollArea.value.$el as HTMLElement
    const content = contentArea.value as HTMLElement

    isOverflowingHorizontal.value = content.scrollWidth >= container.clientWidth

    if (isOverflowingHorizontal.value) {
      emit('overflowing-horizontal')
    }
  })
}

const scrollClass = computed(() => (isOverflowing.value ? 'tw-pr-[18px] ' : ''))
const scrollClassHorizontal = computed(() => (isOverflowingHorizontal.value ? 'tw-pb-[18px]' : ''))

onMounted(() => {
  checkOverflow()
  checkOverflowHorizontal()
})

watch(
  () => contentArea.value?.scrollHeight,
  () => checkOverflow(),
)

watch(
  () => contentArea.value?.scrollWidth,
  () => checkOverflowHorizontal(),
)

watch(
  () => slots.default,
  () => {
    checkOverflow()
    checkOverflowHorizontal()
  },
  { deep: true },
)

const resizeObserver2 = new ResizeObserver(() => {
  checkOverflow()
  checkOverflowHorizontal()
})

onMounted(() => {
  if (contentArea.value) {
    resizeObserver2.observe(contentArea.value)
  }
})

onUnmounted(() => {
  resizeObserver2.disconnect()
})

const resizeObserver = new ResizeObserver(() => {
  checkOverflow()
  checkOverflowHorizontal()
})

onMounted(() => {
  if (scrollArea.value.$el) {
    resizeObserver.observe(scrollArea.value.$el)
  }
})

onUnmounted(() => {
  resizeObserver.disconnect()
})

const scrollToTop = () => {
  if (scrollArea.value) {
    scrollArea.value.setScrollPosition('vertical', 0, 0)
  }
}

const scrollToBottom = () => {
  if (scrollArea.value) {
    scrollArea.value.setScrollPosition(
      'vertical',
      (contentArea.value as HTMLElement).scrollHeight,
      0,
    )
  }
}

const scrollToLeft = () => {
  if (scrollArea.value) {
    scrollArea.value.setScrollPosition('horizontal', 0, 0)
  }
}

const scrollToRight = () => {
  if (scrollArea.value) {
    scrollArea.value.setScrollPosition(
      'horizontal',
      (contentArea.value as HTMLElement).scrollWidth,
      0,
    )
  }
}

defineExpose({
  scrollToTop,
  scrollToBottom,
  scrollToLeft,
  scrollToRight,
})

const thumbStyle = {
  right: '2px !important',
  borderRadius: '50px',
  backgroundColor: '#BDD5F6',
  width: '6px',
  opacity: '1',
}

const barStyle = {
  right: '0px',
  borderRadius: '50px',
  backgroundColor: '#F0F8FE',
  width: '10px',
  opacity: '1',
}
</script>

<style scoped>
:deep(.q-scrollarea__thumb) {
  right: 2px !important;
}

:deep(.q-scrollarea__bar--h) {
  width: 100% !important;
}

:deep(.q-scrollarea__thumb--h) {
  height: 6px !important;
  margin-bottom: 2px !important;
}
</style>
