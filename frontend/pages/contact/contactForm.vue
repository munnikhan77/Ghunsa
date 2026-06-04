<template>
  <div class="bg-gray-50 rounded-[32px] p-6 sm:p-10 h-fit shadow-md">
    <!-- Form State -->
    <div v-if="!isSubmitted">
      <div class="H1 text-natural-800 tracking-wide uppercase">{{ heading }}</div>
      <div class="w-[100px] h-1 rounded bg-secondary-500 mt-3 mb-8" />

      <form @submit.prevent="handleSubmit" class="flex flex-col gap-5">
        <div v-for="field in fields" :key="field.name" class="flex flex-col gap-2">
          <label class="P3-M text-neutral-800">{{ field.label }}</label>

          <textarea
            v-if="field.type === 'textarea'"
            v-model="formData[field.name]"
            :placeholder="field.placeholder"
            :rows="field.rows"
            class="w-full bg-white border-none rounded-[20px] px-5 py-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all resize-none"
          />
          <input
            v-else
            v-model="formData[field.name]"
            :type="field.type"
            :placeholder="field.placeholder"
            class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
          />
        </div>

        <button
          type="submit"
          :disabled="!isFormValid"
          class="w-full text-white font-semibold rounded-full py-3.5 mt-3 transition-all shadow-sm"
          :class="isFormValid
            ? 'bg-primary hover:bg-[#258ab8] hover:shadow-md cursor-pointer'
            : 'bg-[#2C91C766] cursor-not-allowed opacity-60'"
        >
          {{ submitLabel }}
        </button>
      </form>
    </div>

    <!-- Success State -->
    <div v-else class="flex flex-col items-center text-center py-6">
      <div class="w-[100px] h-[100px] rounded-full bg-[#c9eedb] flex items-center justify-center mb-6">
        <div class="w-[60px] h-[60px] rounded-full bg-[#1bc578] flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h2 class="text-[28px] font-bold text-[#2C91C7] mb-4 tracking-tight leading-tight">
        Message sent<br/>successfully!
      </h2>

      <p class="text-gray-600 text-[15px] max-w-[280px] mb-8 leading-relaxed">
        Thank you for contacting us. We appreciate your interest and will respond soon.
      </p>

      <button
        @click="resetForm"
        class="w-full bg-[#2C91C7] hover:bg-[#258ab8] text-white font-semibold rounded-full py-3.5 transition-all shadow-sm hover:shadow-md mb-6"
      >
        Send Another Message
      </button>

      <button
        @click="$router.back()"
        class="flex items-center justify-center gap-2 text-[#D63D6C] text-[15px] font-medium hover:opacity-80 transition-opacity"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Go Back
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

interface Field {
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'textarea'
  placeholder?: string
  rows?: number
}

interface Props {
  heading?: string
  submitLabel?: string
  fields: Field[]
}

const props = withDefaults(defineProps<Props>(), {
  heading: 'Send A Message',
  submitLabel: 'Send Message',
})

const emit = defineEmits<{
  submit: [data: Record<string, string>]
}>()

const isSubmitted = ref(false)

const formData = reactive<Record<string, string>>(
  Object.fromEntries(props.fields.map((f) => [f.name, '']))
)

const isFormValid = computed(() =>
  props.fields.every((f) => formData[f.name].trim() !== '')
)

function handleSubmit() {
  if (!isFormValid.value) return
  emit('submit', { ...formData })
  isSubmitted.value = true
}

function resetForm() {
  isSubmitted.value = false
  for (const key in formData) {
    formData[key] = ''
  }
}
</script>