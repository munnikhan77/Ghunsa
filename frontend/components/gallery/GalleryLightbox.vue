<template>
  <Teleport to="body">
    <Transition name="lightbox-fade">
      <div
        v-if="modelValue !== null"
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        @click="close"
      >
        <button class="lightbox-close" :aria-label="closeLabel" @click.stop="close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <div class="lightbox-container" @click.stop>
          <button
            v-if="images.length > 1"
            class="lightbox-nav lightbox-nav--prev"
            :aria-label="prevLabel"
            @click="prev"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div class="lightbox-image-wrap">
            <img :src="images[modelValue]" :alt="alt" class="lightbox-image" />
            <p v-if="images.length > 1" class="lightbox-caption-count">
              {{ modelValue + 1 }} / {{ images.length }}
            </p>
          </div>

          <button
            v-if="images.length > 1"
            class="lightbox-nav lightbox-nav--next"
            :aria-label="nextLabel"
            @click="next"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: number | null;
    images: string[];
    alt?: string;
    closeLabel?: string;
    prevLabel?: string;
    nextLabel?: string;
  }>(),
  {
    alt: "Gallery photo",
    closeLabel: "Close",
    prevLabel: "Previous photo",
    nextLabel: "Next photo",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: number | null): void;
}>();

const close = () => emit("update:modelValue", null);

const step = (delta: number) => {
  if (props.modelValue === null || !props.images.length) return;
  const total = props.images.length;
  emit("update:modelValue", (props.modelValue + delta + total) % total);
};

const prev = () => step(-1);
const next = () => step(1);

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") close();
  else if (event.key === "ArrowLeft") prev();
  else if (event.key === "ArrowRight") next();
};

watch(
  () => props.modelValue,
  (value) => {
    if (!import.meta.client) return;
    if (value !== null) {
      window.addEventListener("keydown", onKeydown);
      document.body.style.overflow = "hidden";
    } else {
      window.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = "";
    }
  }
);

onBeforeUnmount(() => {
  if (!import.meta.client) return;
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<style scoped>
.lightbox-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(15, 20, 40, 0.85);
  backdrop-filter: blur(8px);
}

.lightbox-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  transition: background-color 0.2s ease;
}

.lightbox-close svg {
  width: 18px;
  height: 18px;
}

.lightbox-close:hover,
.lightbox-nav:hover {
  background-color: rgba(255, 255, 255, 0.25);
}

.lightbox-container {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  max-width: 1100px;
}

.lightbox-nav {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background-color: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  transition: background-color 0.2s ease;
}

.lightbox-nav svg {
  width: 24px;
  height: 24px;
}

.lightbox-image-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox-image {
  max-width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 16px;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.35);
}

.lightbox-caption-count {
  margin-top: 16px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.2s ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

@media (max-width: 640px) {
  .lightbox-nav {
    width: 40px;
    height: 40px;
  }
  .lightbox-container {
    gap: 8px;
  }
}
</style>
