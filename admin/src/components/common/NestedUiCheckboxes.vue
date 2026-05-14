<template>
  <div class="tw-flex tw-flex-col tw-gap-2">
    <div
      v-for="module in modules"
      :key="module.id"
      class="tw-border tw-border-primary-100 tw-rounded-md tw-overflow-hidden"
    >
      <!-- Parent Module -->
      <div
        class="tw-flex tw-items-center tw-gap-2 tw-p-3 hover:tw-bg-primary-50 tw-cursor-pointer"
        @click="toggleAccordion(module.id)"
      >
        <!-- Expand/Collapse Icon -->
        <DynamicHugeIcon v-if="module.children && module.children.length > 0"
          :icon-name="expandedModules.includes(module.id) ? ArrowDown01Icon : ArrowRight01Icon" :size="20"
          color="#6B7280" class="tw-transition-transform" />
        <div v-else class="tw-w-5"></div>

        <!-- Parent Checkbox -->
        <q-checkbox :model-value="isParentChecked(module)" :indeterminate="isParentIndeterminate(module)"
          @update:model-value="toggleParent(module, $event)" @click.stop color="primary" />

        <!-- Module Label -->
        <span class="tw-font-medium tw-text-gray-700">{{ module.name }}</span>

        <!-- Child Count Badge -->
        <span v-if="module.children && module.children.length > 0"
          class="tw-ml-auto tw-px-2 tw-py-1 tw-text-xs tw-bg-primary-100 tw-text-primary-700 tw-rounded-full">
          {{ module.children.length }}
        </span>
      </div>

      <!-- Child Modules (Accordion Content) -->
      <transition enter-active-class="tw-transition-all tw-duration-300 tw-ease-out"
        leave-active-class="tw-transition-all tw-duration-300 tw-ease-in" enter-from-class="tw-max-h-0 tw-opacity-0"
        enter-to-class="tw-max-h-screen tw-opacity-100" leave-from-class="tw-max-h-screen tw-opacity-100"
        leave-to-class="tw-max-h-0 tw-opacity-0">
        <div v-if="expandedModules.includes(module.id) && module.children && module.children.length > 0"
          class="tw-bg-white tw-border-t tw-border-primary-100">
          <div class="tw-grid md:tw-grid-cols-2 lg:tw-grid-cols-2 tw-pl-12 tw-my-4">
            <div v-for="child in module.children" :key="child.id"
              class="tw-flex tw-items-center tw-gap-2 hover:tw-bg-gray-50">
              <!-- Child Checkbox -->
              <q-checkbox :model-value="selectedModules.includes(child.id)"
                @update:model-value="toggleChild(child, $event)" color="primary" />

              <!-- Child Module Label -->
              <span class="tw-text-gray-600">{{ child.alias }} ({{ child.name }})</span>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import DynamicHugeIcon from './DynamicHugeIcon.vue'
import { ArrowDown01Icon, ArrowRight01Icon } from '@hugeicons-pro/core-stroke-standard'

interface Module {
  id: number | string
  name: string
  alias?: string
  children?: Module[]
}

interface Props {
  modules: Module[]
  open: boolean
  modelValue?: (number | string)[]
}

const props = withDefaults(defineProps<Props>(), {
  modules: () => [],
  modelValue: () => [],
  open: () => false,
})

const emit = defineEmits<{
  'update:modelValue': [value: (number | string)[]]
}>()

const selectedModules = ref<(number | string)[]>([...props.modelValue])
const expandedModules = ref<(number | string)[]>(props.open ? props.modules.map((m) => m.id) : [])

// Watch for external changes to modelValue
watch(
  () => props.modelValue,
  (newValue) => {
    selectedModules.value = [...newValue]
  },
  { deep: true },
)

watch(
  () => props.modules,
  (newModules) => {
    if (props.open) {
      expandedModules.value = newModules.map((m) => m.id)
    }
  },
  { immediate: true },
)

watch(
  () => selectedModules.value,
  (newValue) => {
    // Auto-collapse if no children are selected
    props.modules.forEach((module) => {
      if (module.children && module.children.length > 0) {
        const hasSelection = module.children.some((child) => newValue.includes(child.id))
        if (!hasSelection) {
          const index = expandedModules.value.indexOf(module.id)
          if (index > -1) {
            expandedModules.value.splice(index, 1)
          }
        }
      }
    })
  },
  { deep: true },
)

// Toggle accordion expand/collapse
const toggleAccordion = (moduleId: number | string) => {
  const index = expandedModules.value.indexOf(moduleId)
  if (index > -1) expandedModules.value.splice(index, 1)
  else expandedModules.value.push(moduleId)
}

// Check if parent is fully checked
const isParentChecked = (module: Module) => {
  if (!module.children || module.children.length === 0) {
    return selectedModules.value.includes(module.id)
  }
  return module.children.every((child) => selectedModules.value.includes(child.id))
}

const isParentIndeterminate = (module: Module) => {
  if (!module.children || module.children.length === 0) return false

  const someSelected = module.children.some((child) => selectedModules.value.includes(child.id))
  const allSelected = module.children.every((child) => selectedModules.value.includes(child.id))
  return someSelected && !allSelected
}

// Toggle parent and all children
const toggleParent = (module: Module, checked: boolean) => {
  if (!module.children || module.children.length === 0) {
    const index = selectedModules.value.indexOf(module.id)
    if (checked && index === -1) selectedModules.value.push(module.id)
    else if (!checked && index > -1) selectedModules.value.splice(index, 1)
  } else {
    module.children.forEach((child) => {
      const index = selectedModules.value.indexOf(child.id)
      if (checked && index === -1) selectedModules.value.push(child.id)
      else if (!checked && index > -1) selectedModules.value.splice(index, 1)
    })
  }

  emit('update:modelValue', [...selectedModules.value])
}

// Toggle individual child
const toggleChild = (child: Module, checked: boolean) => {
  const index = selectedModules.value.indexOf(child.id)
  if (checked && index === -1) selectedModules.value.push(child.id)
  else if (!checked && index > -1) selectedModules.value.splice(index, 1)

  emit('update:modelValue', [...selectedModules.value])
}
</script>

<style scoped>
/* Custom transition for smooth accordion animation */
.tw-max-h-0 {
  max-height: 0;
  overflow: hidden;
}

.tw-max-h-screen {
  max-height: 100vh;
  overflow: hidden;
}
</style>
