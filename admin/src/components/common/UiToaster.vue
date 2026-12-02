<!-- UiToaster.vue -->
<template>
  <div>
    <div v-for="(position, positionKey) in toastStacks" :key="positionKey">
      <div
        v-for="(toast, index) in position"
        :key="toast.id"
        :class="['toast-container', getPositionClass(toast.position)]"
        :style="getToastStyle(index, toast.position)"
        @mouseenter="pauseTimer(toast.id, positionKey)"
        @mouseleave="resumeTimer(toast.id, positionKey)"
      >
        <div class="tw-relative">
          <transition name="toast-animation" appear>
            <div
              v-if="toast"
              :class="[
                'toast-content',
                'tw-p-4 tw-rounded-lg tw-flex tw-items-center tw-space-x-4 tw-relative',
                getStyleClass(toast),
                !toast.type && 'tw-bg-footer tw-text-footer',
              ]"
            >
              <div class="tw-flex tw-items-center tw-justify-center tw-gap-3">
                <div v-if="getToastIcon(toast)">
                  <DynamicHugeIcon
                    :iconName="getToastIcon(toast)"
                    variant="stroke"
                    type="standard"
                    :size="24"
                    color=""
                    class="tw-cursor-pointer"
                  />
                </div>

                <div>
                  <p v-html="sanitizeHtml(toast.message)"></p>
                  <p class="S2" v-html="sanitizeHtml(toast.caption)"></p>
                </div>

                <div class="hover:tw-opacity-50 tw-transition-opacity">
                  <DynamicHugeIcon
                    :iconName="Cancel01Icon"
                    variant="stroke"
                    type="standard"
                    :size="20"
                    color="#9DA9B9"
                    @click="closeToast(toast.id, positionKey)"
                    class="tw-cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </transition>
          <span
            v-if="toast.count && toast.count > 1"
            :key="toast.count"
            class="toast-count-badge tw-absolute -tw-top-1 -tw-right-1 tw-bg-red-600 tw-text-white S2-M tw-rounded tw-px-[6px] tw-py-[2px] tw-z-[2147483647]"
            aria-hidden="true"
          >
            {{ toast.count }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToast } from 'src/composable/useToast'
import DynamicHugeIcon from 'sociair-quasar-crud/src/templates/DynamicHugeIcon.vue'
import {
  Cancel01Icon,
  CheckmarkCircle02Icon,
  CancelCircleIcon,
  InformationCircleIcon,
  AlertCircleIcon,
} from '@hugeicons-pro/core-stroke-standard'

const { toastStacks, pauseTimer, resumeTimer, closeToast } = useToast()

import DOMPurify from 'dompurify'

const sanitizeHtml = (html: string) => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br', 'a', 'span'],
  })
}

const getStyleClass = (toast) => {
  if (toast?.customClass) {
    return toast?.customClass
  }

  const textClasses = {
    default: 'P3 tw-bg-gray-100 tw-text-gray-700 tw-border tw-border-gray-200',
    success: 'P3 tw-bg-success-50 tw-text-success-500 tw-border tw-border-success-100',
    error: 'P3 tw-bg-error-50 tw-text-error-500 tw-border tw-border-error-100',
    info: 'P3 tw-bg-primary-50 tw-text-primary-500 tw-border tw-border-primary-100',
    warn: 'P3 tw-bg-tertiary-50 tw-text-tertiary-500 tw-border tw-border-tertiary-100',
  }
  return textClasses[toast?.type] || textClasses.default
}

const getToastIcon = (toast) => {
  if (toast?.icon) return toast.icon

  const icons = {
    success: CheckmarkCircle02Icon,
    error: CancelCircleIcon,
    info: InformationCircleIcon,
    warn: AlertCircleIcon,
  }
  return icons[toast?.type] || null
}

const getPositionClass = (position) => {
  const positionClasses = {
    'top-left': 'tw-fixed tw-top-4 tw-left-4',
    'top-center': 'tw-fixed tw-top-4 tw-left-1/2 tw-transform tw--translate-x-1/2',
    'top-right': 'tw-fixed tw-top-4 tw-right-4',
    'center-left': 'tw-fixed tw-top-1/2 tw-left-4 tw-transform tw--translate-y-1/2',
    center: 'tw-fixed tw-top-1/2 tw-left-1/2 tw-transform tw--translate-x-1/2 tw--translate-y-1/2',
    'center-right': 'tw-fixed tw-top-1/2 tw-right-4 tw-transform tw--translate-y-1/2',
    'bottom-left': 'tw-fixed tw-bottom-4 tw-left-4',
    'bottom-center': 'tw-fixed tw-bottom-4 tw-left-1/2 tw-transform tw--translate-x-1/2',
    'bottom-right': 'tw-fixed tw-bottom-4 tw-right-4',
  }
  return positionClasses[position] || positionClasses['top-right']
}

const getToastStyle = (index, position) => {
  const gap = 12
  const toastHeight = 60
  const step = gap + toastHeight

  if (typeof position === 'string' && position.startsWith('top')) {
    const offset = index * step
    return { marginTop: `${offset}px` }
  } else if (typeof position === 'string' && position.startsWith('center')) {
    const offset = (index - Math.floor(toastStacks.value[position].length / 2)) * step
    return { marginTop: `${offset}px` }
  } else {
    const reverseIndex = toastStacks.value[position].length - 1 - index
    const offset = reverseIndex * step
    return { marginBottom: `${offset}px` }
  }
}
</script>

<style scoped>
.toast-container {
  z-index: 15000;
  pointer-events: auto;
}

.toast-content {
  display: flex;
  align-items: flex-start; /* instead of center */
  animation: bounce 0.6s ease-out;
  max-width: 33.333vw;
  max-height: 96vh; /* limit to viewport height */
  overflow-y: auto;
  word-break: break-all;
}

.toast-animation-enter-active,
.toast-animation-leave-active {
  transition:
    opacity 0.5s ease,
    transform 0.6s cubic-bezier(0.68, -1.55, 0.27, 1.55);
}

.toast-animation-enter-from {
  opacity: 0;
  transform: translateY(-80px);
}

.toast-animation-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.toast-animation-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.toast-animation-leave-to {
  opacity: 0;
  transform: translateY(40px);
}

@keyframes bounce {
  0% {
    transform: translateY(0);
  }
  20% {
    transform: translateY(-15px);
  }
  40% {
    transform: translateY(8px);
  }
  60% {
    transform: translateY(-4px);
  }
  80% {
    transform: translateY(2px);
  }
  100% {
    transform: translateY(0);
  }
}

.toast-content p {
  margin: 0;
  color: inherit;
}

.toast-content button {
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
}

button {
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
}

.toast-count-badge {
  animation: shake-buff 0.3s ease-in-out;
}

@keyframes shake-buff {
  0% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-2px);
  }
  40% {
    transform: translateX(2px);
  }
  60% {
    transform: translateX(-1px);
  }
  80% {
    transform: translateX(1px);
  }
  100% {
    transform: translateX(0);
  }
}
</style>
