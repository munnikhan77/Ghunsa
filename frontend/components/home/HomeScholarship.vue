<template>
  <section class="relative overflow-hidden  select-none bg-white">
    <!-- Floating Background Decorative Elements -->
    
    <!-- Top Left Dot Grid -->
    <div class="absolute top-12 left-12 text-gray-200/50 w-28 h-28 pointer-events-none hidden md:block">
      <svg class="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="10" cy="10" r="2" />
        <circle cx="30" cy="10" r="2" />
        <circle cx="50" cy="10" r="2" />
        <circle cx="70" cy="10" r="2" />
        <circle cx="90" cy="10" r="2" />
        <circle cx="10" cy="30" r="2" />
        <circle cx="30" cy="30" r="2" />
        <circle cx="50" cy="30" r="2" />
        <circle cx="70" cy="30" r="2" />
        <circle cx="90" cy="30" r="2" />
        <circle cx="10" cy="50" r="2" />
        <circle cx="30" cy="50" r="2" />
        <circle cx="50" cy="50" r="2" />
        <circle cx="70" cy="50" r="2" />
        <circle cx="90" cy="50" r="2" />
        <circle cx="10" cy="70" r="2" />
        <circle cx="30" cy="70" r="2" />
        <circle cx="50" cy="70" r="2" />
        <circle cx="70" cy="70" r="2" />
        <circle cx="90" cy="70" r="2" />
        <circle cx="10" cy="90" r="2" />
        <circle cx="30" cy="90" r="2" />
        <circle cx="50" cy="90" r="2" />
        <circle cx="70" cy="90" r="2" />
        <circle cx="90" cy="90" r="2" />
      </svg>
    </div>

    <!-- Top Right Floating Book Outline -->
    <div class="absolute top-8 right-16 text-[#2FA4D9]/10 w-28 h-28 pointer-events-none hidden lg:block transform rotate-[25deg] hover:scale-110 hover:rotate-[30deg] transition-all duration-700">
      <svg class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    </div>

    <!-- Bottom Left Floating Pen Outline -->
    <div class="absolute bottom-12 left-16 text-pink-500/10 w-24 h-24 pointer-events-none hidden lg:block transform -rotate-[35deg] hover:scale-115 hover:-rotate-[40deg] transition-all duration-700">
      <svg class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    </div>

    <div class="web-container relative z-10 mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-10 lg:mb-14">
        <h2 class="D2 text-neutral-900 mb-3">
          Apply for Scholarship
        </h2>
        <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
          Supporting students through educational opportunities and financial assistance for a brighter future.
        </p>
      </div>

      <!-- Main Layout Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        
        <!-- Left: Image Banner with overlay details -->
        <div class="relative rounded-[32px] overflow-hidden shadow-lg border border-gray-100 min-h-[320px] lg:min-h-full group">
          <img 
            :src="scholarshipBanner" 
            alt="Apply for Ghunsa Scholarship Program"
            class="w-full h-full object-cover pointer-events-none transition-transform duration-700 group-hover:scale-105"
          >
          <!-- Dark overlay gradient -->
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-95" />
          
          <!-- Bottom content badge -->
          <div class="absolute bottom-8 left-8 right-8">
            <span class="inline-block bg-[#2FA4D9] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 shadow-md">
              Education First
            </span>
            <h3 class="text-white text-xl sm:text-2xl font-bold leading-snug">
              Unlocking the potential of young children through learning resources.
            </h3>
          </div>
        </div>

        <!-- Right: Form/Success Card Container -->
        <div class="bg-gray-50 rounded-[32px] p-8 sm:p-10  border border-white flex flex-col justify-center min-h-[500px]">
          
          <!-- Application Form -->
          <div v-if="!submitted" class="flex flex-col h-full animate-fadeIn">
            <h3 class="H1 text-neutral-800 relative mb-1.5">
              Scholarship Application
            </h3>
            <!-- Custom pink/violet underline accent -->
            <div class="w-16 h-1 bg-secondary-500 rounded mb-8" />

            <form class="flex flex-col gap-5 flex-grow" @submit.prevent="handleSubmit">

              <!-- Full Name + Contact Number (side by side) -->
              <div class="flex flex-col sm:flex-row gap-4">
                <!-- Full Name -->
                <div class="flex flex-col gap-1.5 flex-1">
                  <label class="P3-M text-gray-700">Full Name</label>
                  <input
                    v-model="form.name"
                    type="text"
                    placeholder="eg. John Doe"
                    required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                  >
                </div>

                <!-- Contact Number -->
                <div class="flex flex-col gap-1.5 flex-1">
                  <label class="text-sm font-semibold text-gray-700">Contact Number</label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    placeholder="98XXXXXXXX"
                    required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                  >
                </div>
              </div>

              <!-- Scholarship Program Select Dropdown -->
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">Select a program</label>
                <div class="relative w-full">
                  <select 
                    v-model="form.program"
                    required
                    class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all  resize-none"
                  >
                    <option value="" disabled selected class="text-gray-400">Choose scholarship program</option>
                    <option 
                      v-for="(program, i) in scholarshipStore.programs" 
                      :key="i" 
                      :value="program"
                    >
                      {{ program }}
                    </option>
                  </select>
                  <!-- Custom Dropdown Arrow -->
                  <div class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-400">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <!-- Program Description (shows when a program is selected) -->
              <transition name="fade-down">
                <div
                  v-if="form.program && programDescriptions[form.program]"
                  class="bg-[#E8F6FD] border border-[#2FA4D9]/20 rounded-[16px] px-5 py-4 flex gap-3 items-start"
                >
                  <svg class="w-4 h-4 text-[#2FA4D9] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p class="text-[#1A6F99] text-[13px] leading-relaxed">
                    {{ programDescriptions[form.program] }}
                  </p>
                </div>
              </transition>

              <!-- Description -->
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">Description <span class="text-gray-400 font-normal">(optional)</span></label>
                <textarea
                  v-model="form.description"
                  placeholder="Message..."
                  rows="3"
                  class="w-full bg-white border-none rounded-[20px] px-5 py-7 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all resize-none"
                />
              </div>

              <!-- Submit Button -->
             <button
  type="submit"
  :disabled="
    scholarshipStore.loading ||
    !form.name.trim() ||
    !form.phone.trim() ||
    !form.program
  "
  class="mt-6 w-full font-bold py-3.5 sm:py-4 rounded-full transition-all shadow-md flex items-center justify-center gap-2"
  :class="
    scholarshipStore.loading ||
    !form.name.trim() ||
    !form.phone.trim() ||
    !form.program
      ? 'bg-[#2C91C766] text-gray-500 cursor-not-allowed'
      : 'bg-primary hover:bg-[#258ab8] text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
  "
>
  <span
    v-if="scholarshipStore.loading"
    class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
  />

  <span v-else class="text-gray-50">Submit Application</span>
</button>
            </form>
          </div>

          <!-- Dynamic Success Screen -->
          <div v-else class="flex flex-col items-center justify-center text-center py-10 h-full animate-fadeIn">
            <!-- Animated Success Icon Wrapper -->
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6 shadow-sm border-2 border-white animate-scaleUp">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h3 class="text-2xl font-extrabold text-[#1F2937] mb-2">Application Submitted!</h3>
            <p class="text-gray-500 max-w-sm mb-8 leading-relaxed text-sm sm:text-base">
              Thank you, <strong class="text-gray-800">{{ form.name }}</strong>. The application for <span class="text-gray-800 font-semibold">{{ form.program }}</span> has been successfully received. We will get in touch soon.
            </p>
            
            <!-- Reset Button -->
            <button 
              class="px-8 py-3 bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 text-sm sm:text-base"
              @click="resetForm"
            >
              Apply for Another Student
            </button>
          </div>

        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useScholarshipStore } from '~/stores/scholarship';
import { useCustomToast } from '~/composables/useCustomToast';
import scholarshipBanner from '@/assets/img/scholarship_banner.png';

const scholarshipStore = useScholarshipStore();
const { Toast } = useCustomToast();

const form = reactive({
  name: '',
  phone: '',
  program: '',
  description: ''
});

const programDescriptions: Record<string, string> = {
  'Primary School Scholarship': 'Provides financial support and learning materials to primary school students from low-income families to ensure uninterrupted education.',
  'Higher Secondary Support': 'Assists students transitioning to +2 level by covering tuition fees, stationery, and other educational expenses.',
  'Girls Empowerment Program': 'A dedicated scholarship encouraging girls to pursue education by removing financial barriers and providing mentorship support.',
  'Technical & Vocational Education Grant': 'Skill-based grants for students pursuing vocational and technical education to build practical careers.',
  'Mountain Community Literacy Scheme': 'A special initiative focused on bringing quality education to remote mountain communities across Nepal.',
};

const submitted = ref(false);

const validateInputs = (): boolean => {
  if (!form.name.trim()) {
    Toast.error('Please enter the student\'s full name.');
    return false;
  }
  if (!form.phone.trim()) {
    Toast.error('Please enter a contact number.');
    return false;
  }
  // Allow normal phone lengths between 7 and 15 digits
  if (!/^\d{7,15}$/.test(form.phone.trim())) {
    Toast.error('Please enter a valid phone number (7-15 digits).');
    return false;
  }
  if (!form.program) {
    Toast.error('Please select a scholarship program from the options.');
    return false;
  }
  return true;
};

const handleSubmit = async () => {
  if (!validateInputs()) return;

  try {
    const response = await scholarshipStore.submitApplication({
      name: form.name.trim(),
      phone: form.phone.trim(),
      program: form.program,
      description: form.description.trim()
    });

    if (response) {
      Toast.success('Scholarship application submitted successfully!');
      submitted.value = true;
    }
  } catch (error) {
    console.error('Error submitting scholarship application:', error);
    Toast.error('An error occurred. Please try again later.');
  }
};

const resetForm = () => {
  form.name = '';
  form.phone = '';
  form.program = '';
  form.description = '';
  submitted.value = false;
};
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scaleUp {
  from { transform: scale(0.85); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-scaleUp {
  animation: scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Fade-down transition for program description */
.fade-down-enter-active,
.fade-down-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-down-enter-from,
.fade-down-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* Dropdown styling adjustments for Safari and browser compliance */
select {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
select::-ms-expand {
  display: none;
}
</style>
