<template>
  <div class="otp-container">
    <input
      type="text"
      ref="hiddenInput"
      v-model="inputValue"
      class="hidden-input"
      @input="handleHiddenInput"
      :maxlength="otpLength"
      inputmode="numeric"
      pattern="[0-9]*"
    />
    
    <div
      v-for="(digit, index) in displayOtp"
      :key="index"
      class="otp-box"
      :class="{ 'focused': isBoxFocused && currentIndex === index }"
      @click="handleBoxClick(index)"
    >
      {{ digit }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';

interface Props {
  length?: number;
  modelValue?: string;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:modelValue']);

const otpLength = props.length ?? 6;
const displayOtp = ref<string[]>(Array(otpLength).fill(''));
const hiddenInput = ref<HTMLInputElement | null>(null);
const inputValue = ref('');
const currentIndex = ref(0);
const isBoxFocused = ref(false);

const handleHiddenInput = () => {
  const numericValue = inputValue.value.replace(/\D/g, '');
  inputValue.value = numericValue;

  displayOtp.value = Array(otpLength).fill('');
  numericValue.split('').forEach((digit, index) => {
    if (index < otpLength) {
      displayOtp.value[index] = digit;
    }
  });
    
  currentIndex.value = Math.min(numericValue.length, otpLength - 1);
  emit('update:modelValue', displayOtp.value.join(''));
};

const handleBoxClick = (index: number) => {
  currentIndex.value = index;
  hiddenInput.value?.focus();
  isBoxFocused.value = true;
};

const handleBlur = () => {
  isBoxFocused.value = false;
};

watch(() => props.modelValue, (newValue) => {
  if (!newValue) {
    displayOtp.value = Array(otpLength).fill('');
    inputValue.value = '';
    currentIndex.value = 0;
    isBoxFocused.value = false;
  }
});

onMounted(() => {
  if (hiddenInput.value) {
    hiddenInput.value.addEventListener('blur', handleBlur);
    hiddenInput.value.focus(); 
    isBoxFocused.value = true;
  }
});
</script>

<style scoped>
.otp-container {
  display: flex;
  gap: 24px;
  position: relative;
}

.hidden-input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}

.otp-box {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  border: 1px solid #DEEAFB;
  border-radius: 4px;
  background: white;
  color:#2374E1;
  cursor: text;
}

.otp-box.focused {
  border-color: #2374E1;
}
</style>