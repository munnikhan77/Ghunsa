<template>
  <div ref="rootRef" class="relative" @mouseleave="open = false">
    <button
      type="button"
      class="flex items-center gap-1.5 cursor-pointer shrink-0 text-gray-500 hover:text-gray-700 transition-colors"
      :aria-label="triggerAria"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click.stop="open = !open"
    >
      <svg
        class="w-5 h-5 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <span class="P2-SB whitespace-nowrap hidden sm:inline">{{ currentLabel }}</span>
      <svg
        width="10"
        height="10"
        viewBox="0 0 12 12"
        fill="none"
        aria-hidden="true"
        class="transition-transform duration-150"
        :class="open ? 'rotate-180' : ''"
      >
        <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="lang-dropdown">
      <div
        v-if="open"
        class="absolute right-0 z-[100] top-full pt-1.5"
        role="listbox"
        :aria-label="triggerAria"
      >
        <ul class="min-w-[160px] bg-white border border-gray-200 rounded-lg shadow-[0_8px_24px_rgba(17,24,39,0.10)] py-1.5 px-1">
          <li v-for="option in options" :key="option.code">
            <button
              type="button"
              class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md cursor-pointer transition-colors duration-150"
              :class="currentLang === option.code ? 'bg-gray-50' : 'hover:bg-gray-100'"
              role="option"
              :aria-selected="currentLang === option.code"
              @click.stop="select(option.code)"
            >
              <span class="flex-1 text-left P2-SB text-gray-700">{{ option.label }}</span>
              <svg
                v-if="currentLang === option.code"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                class="shrink-0 text-primary-500"
                aria-hidden="true"
              >
                <path d="M5 12.5L10 17.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useLanguageStore } from "~/stores/language";
import { useHeaderStore } from "~/stores/header";
import type { Language } from "~/interfaces/languageInterface";

const languageStore = useLanguageStore();
const headerStore = useHeaderStore();

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);

const currentLang = computed(() => languageStore.selectedLanguage);
const copy = computed(() => headerStore.content.languageSwitch);

const options = computed(() => [
  { code: "en" as Language, label: copy.value.english },
  { code: "ne" as Language, label: copy.value.nepali },
]);

const currentLabel = computed(() =>
  currentLang.value === "ne" ? copy.value.nepali : copy.value.english
);

const triggerAria = computed(() =>
  currentLang.value === "en"
    ? copy.value.ariaSwitchToNepali
    : copy.value.ariaSwitchToEnglish
);

const select = (lang: Language) => {
  languageStore.setLanguage(lang);
  open.value = false;
};

const onDocumentClick = (event: MouseEvent) => {
  if (!open.value) return;
  if (rootRef.value && !rootRef.value.contains(event.target as Node)) {
    open.value = false;
  }
};

onMounted(() => document.addEventListener("click", onDocumentClick));
onBeforeUnmount(() => document.removeEventListener("click", onDocumentClick));
</script>

<style scoped>
.lang-dropdown-enter-active,
.lang-dropdown-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}
.lang-dropdown-enter-from,
.lang-dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
