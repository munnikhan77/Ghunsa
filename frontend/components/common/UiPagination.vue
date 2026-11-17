<template>
  <div class="flex items-center justify-center gap-4 sm:gap-6 my-8 flex-wrap">
    <!-- Previous Button -->
    <button
      class="flex items-center gap-1.5 text-sm sm:text-base font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed"
      :class="currentPage === 1 ? 'text-[#D1D5DB]' : 'text-[#9CA3AF] hover:text-[#111827]'"
      :disabled="currentPage === 1"
      @click="previousPage"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4">
        <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      {{ copy.previous }}
    </button>

    <!-- Page Numbers -->
    <div class="flex items-center gap-2 sm:gap-4">
      <template v-for="(page, index) in paginationArray" :key="index">
        <button
          v-if="page !== '...'"
          :class="[
            'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-medium transition-colors duration-200 cursor-pointer',
            currentPage === page
              ? 'bg-[#318be7] text-white'
              : 'text-[#6B7280] hover:bg-gray-100 hover:text-[#111827]',
          ]"
          @click="goToPage(page)"
        >
          {{ digits(page) }}
        </button>
        <span v-else class="text-[#6B7280] font-medium px-1">...</span>
      </template>
    </div>

    <!-- Next Button -->
    <button
      :disabled="currentPage === totalPages"
      class="flex items-center gap-1.5 text-sm sm:text-base font-medium transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed"
      :class="currentPage === totalPages ? 'text-[#D1D5DB]' : 'text-[#9CA3AF] hover:text-[#111827]'"
      @click="nextPage"
    >
      {{ copy.next }}
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4">
        <path d="M6 12L10 8L6 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useCommonContentStore } from "~/stores/commonContent";
import { useLocalized } from "~/composables/useLocalized";

const commonContentStore = useCommonContentStore();
const { digits } = useLocalized();

const copy = computed(() => commonContentStore.content.pagination);

const props = defineProps({
  totalItems: {
    type: Number,
    required: true,
  },
  itemsPerPage: {
    type: Number,
    default: 10,
  },
  modelValue: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(["update:modelValue"]);

const currentPage = computed({
  get: () => props.modelValue,
  set: (value) => emit("update:modelValue", value),
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(props.totalItems / props.itemsPerPage))
);

const paginationArray = computed(() => {
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 6) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  if (current <= 3) {
    return [1, 2, 3, 4, '...', total];
  }

  if (current >= total - 2) {
    return [1, '...', total - 3, total - 2, total - 1, total];
  }

  return [1, '...', current - 1, current, current + 1, '...', total];
});

const previousPage = () => {
  if (currentPage.value > 1) {
    emit("update:modelValue", currentPage.value - 1);
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    emit("update:modelValue", currentPage.value + 1);
  }
};

const goToPage = (page) => {
  emit("update:modelValue", page);
};
</script>
