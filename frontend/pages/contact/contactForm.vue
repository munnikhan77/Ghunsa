<template>
  <div class="bg-[#F5F7FA] rounded-[32px] p-6 sm:p-10 h-fit">
    <h2 class="text-2xl font-bold text-black tracking-wide">{{ heading }}</h2>
    <div class="w-12 h-0.5 bg-[#BA3572] mt-3 mb-8" />

    <form @submit.prevent="handleSubmit" class="flex flex-col gap-5">
      <div v-for="field in fields" :key="field.name" class="flex flex-col gap-2">
        <label class="text-[13px] font-semibold text-gray-700">{{ field.label }}</label>

        <textarea
          v-if="field.type === 'textarea'"
          v-model="formData[field.name]"
          :placeholder="field.placeholder"
          :rows="field.rows"
          class="w-full bg-white border-none rounded-[20px] px-5 py-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm resize-none"
        />
        <input
          v-else
          v-model="formData[field.name]"
          :type="field.type"
          :placeholder="field.placeholder"
          class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm"
        />
      </div>

      <button
        type="submit"
        class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-semibold rounded-full py-3.5 mt-3 transition-all shadow-sm hover:shadow-md"
      >
        {{ submitLabel }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue'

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

// Build reactive formData keys from fields
const formData = reactive<Record<string, string>>(
  Object.fromEntries(props.fields.map((f) => [f.name, '']))
)

function handleSubmit() {
  emit('submit', { ...formData })
}
</script>