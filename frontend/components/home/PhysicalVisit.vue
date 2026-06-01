<template>
  <section class="web-container py-12 lg:py-20">
        <div
      class="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#bbdef3] to-transparent blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="D2 text-neutral-900 tracking-tight mb-3">
        Schedule a physical visit
      </h2>
      <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Through sustainable programs and community partnership, we're building a brighter future for the next generation
      </p>
    </div>

    <!-- Main Content -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
      <!-- Left: Illustration Image -->
      <div class="relative rounded-[32px] overflow-hidden shadow-lg border border-gray-100 min-h-[300px] lg:min-h-full">
        <img 
          :src="visitIllustration" 
          alt="Schedule a physical visit to Ghunsa Foundations"
          class="w-full h-full object-cover pointer-events-none"
        />
      </div>

      <!-- Right: Form Card -->
      <div class="bg-[#F1F6FC] rounded-[32px] p-8 sm:p-10 shadow-sm border border-white flex flex-col justify-center min-h-[500px]">
        
        <!-- Form View -->
        <div v-if="!submitted" class="flex flex-col h-full">
          <h3 class="text-2xl font-bold text-[#1F2937] relative mb-1.5">
            Application Information
          </h3>
          <!-- Underline accent -->
          <div class="w-16 h-1 bg-secondary-500 rounded mb-4"></div>
      

          <form @submit.prevent="handleSubmit" class="flex flex-col gap-5 flex-grow">
            <!-- Row 1: Name and Phone -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">Name of a Person</label>
                <input 
                  v-model="form.name"
                  type="text" 
                  placeholder="eg. John Doe"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">Contact Number</label>
                <input 
                  v-model="form.phone"
                  type="tel" 
                  placeholder="98XXXXXXXX"
                  required
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit phone number"
                 class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
            </div>

            <!-- Row 2: Position/Organization -->
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-semibold text-gray-700">Position/Organization</label>
              <input 
                v-model="form.organization"
                type="text" 
                placeholder="eg. Manager"
                required
                 class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
              />
            </div>

            <!-- Row 3: District and Municipality -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">District</label>
                <input 
                  v-model="form.district"
                  type="text" 
                  placeholder="eg. Kathmandu"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">Municipality</label>
                <input 
                  v-model="form.municipality"
                  type="text" 
                  placeholder="eg. Kathmandu Municipality"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
            </div>

            <!-- Row 4: Visit Date -->
            <div class="flex flex-col gap-1.5 relative">
              <label class="text-sm font-semibold text-gray-700">Visit Date</label>
              <div class="relative w-full">
                <input
                  v-model="form.date"
                  type="datetime-local"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
            </div>

            <!-- Row 5: Description -->
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-semibold text-gray-700">Description <span class="text-gray-400 font-normal">(optional)</span></label>
              <textarea
                v-model="form.description"
                placeholder="Message..."
                rows="3"
                class="w-full bg-white border-none rounded-[20px] px-5 py-6 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all resize-none"
              />
            </div>

            <!-- Submit Button -->
            <button 
            v-if="!submittedForm"
              type="submit"
              :disabled="!form.name.trim() || !form.phone.trim() || !form.organization.trim() || !form.district.trim() || !form.municipality.trim() || !form.date"
              class="mt-4 w-full text-white font-bold py-3.5 sm:py-4 rounded-full transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
              :class="!form.name.trim() ||  !form.municipality.trim() || !form.date  ? 'bg-[#2C91C766] text-gray-500 cursor-not-allowed'
             : 'bg-primary hover:bg-[#258ab8] text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer' "
            >
              <span v-if="submitting" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span v-else>Request visit</span>
            </button>
          </form>
        </div>

        <!-- Success Screen View -->
        <div v-else class="flex flex-col items-center justify-center text-center py-10 h-full animate-fadeIn">
          <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6 shadow-sm border-2 border-white animate-scaleUp">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-2xl font-extrabold text-[#1F2937] mb-2">Request Submitted!</h3>
          <p class="text-gray-500 max-w-sm mb-8 leading-relaxed text-sm sm:text-base">
            Thank you, <strong class="text-gray-800">{{ form.name }}</strong>. Your request to visit has been successfully registered. We will contact you soon.
          </p>
          <button 
            @click="resetForm"
            class="px-8 py-3 bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 text-sm sm:text-base"
          >
            Submit Another Request
          </button>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import visitIllustration from "@/assets/img/visit_illustration.png";

const form = reactive({
  name: '',
  phone: '',
  organization: '',
  district: '',
  municipality: '',
  date: '',
  description: ''
});

const submitting = ref(false);
const submitted = ref(false);

const handleSubmit = () => {
  submitting.value = true;
  
  // Simulate API post call with 1.2s delay
  setTimeout(() => {
    submitting.value = false;
    submitted.value = true;
  }, 1200);
};

const submittedForm = ref(false)

const resetForm = () => {
  form.name = '';
  form.phone = '';
  form.organization = '';
  form.district = '';
  form.municipality = '';
  form.date = '';
  form.description = '';
  submitted.value = false;
};
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scaleUp {
  from { transform: scale(0.8); }
  to { transform: scale(1); }
}

.animate-fadeIn {
  animation: fadeIn 0.4s ease-out forwards;
}

.animate-scaleUp {
  animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Custom override for datetime calendar icon */
input[type="datetime-local"]::-webkit-calendar-picker-indicator {
  background-color: transparent;
  color: #2FA4D9;
  cursor: pointer;
  padding: 4px;
}
</style>
