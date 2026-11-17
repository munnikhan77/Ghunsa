<template>
  <div class="bg-gradient-to-b from-[#FAFAFA] via-[#F2F7FA] to-[#FAFAFA] min-h-screen">
    
    <!-- Hero / Donation Form Section -->
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1200px] pt-16 lg:pt-24 pb-20">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        <!-- Left: Text content -->
        <div class="flex flex-col gap-6">
          <h1 class="text-[36px] sm:text-[44px] lg:text-[52px] font-bold text-gray-900 leading-[1.15]">
            {{ copy.hero.headlineLine1 }} <br/> {{ copy.hero.headlineLine2 }} <br/>
            <span class="text-[#2FA4D9]">{{ copy.hero.headlineAccent }}</span>
          </h1>
          <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[480px]">
            {{ copy.hero.intro }}
          </p>
          
          <div class="flex flex-col gap-4 mt-2">
            <div class="bg-white/60 backdrop-blur-sm border border-gray-100 rounded-full py-3 px-5 flex items-center gap-4 shadow-sm w-fit pr-10">
              <div class="w-8 h-8 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#BA3572] shrink-0">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z"/></svg>
              </div>
              <div class="flex flex-col">
                <span class="text-[13px] font-bold text-gray-900 leading-tight">{{ copy.hero.educationFund }}</span>
                <span class="text-[12px] text-gray-500">{{ copy.hero.educationFundNote }}</span>
              </div>
            </div>
            
            <div class="bg-white/60 backdrop-blur-sm border border-gray-100 rounded-full py-3 px-5 flex items-center gap-4 shadow-sm w-fit pr-10">
              <div class="w-8 h-8 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#BA3572] shrink-0">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
              <div class="flex flex-col">
                <span class="text-[13px] font-bold text-gray-900 leading-tight">{{ copy.hero.healthcareAccess }}</span>
                <span class="text-[12px] text-gray-500">{{ copy.hero.healthcareAccessNote }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Donation Form Card -->
        <div class="bg-white rounded-[32px] p-8 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-gray-50 max-w-[500px] w-full ml-auto">
          <h3 class="text-[22px] font-bold text-gray-900 mb-8 flex items-center gap-2">
            {{ copy.form.headingLead }} <span class="  text-gray-900">{{ copy.form.headingAccent }}</span>
          </h3>
          
          <form @submit.prevent="showDialog = true" class="flex flex-col gap-6">
            <!-- Preset Amounts -->
            <div class="grid grid-cols-3 gap-3 sm:gap-4">
              <button 
                v-for="amount in presetAmounts" 
                :key="amount"
                type="button"
                @click="selectAmount(amount)"
                class="py-2.5 rounded-full text-[13px] font-semibold transition-all duration-300 border bg-white flex items-center justify-center gap-1"
                :class="selectedAmount === amount 
                  ? 'border-[#2FA4D9] text-[#2FA4D9] shadow-sm bg-[#F5FBFF]' 
                  : 'border-gray-200 text-gray-600 hover:border-[#2FA4D9]/50 hover:text-[#2FA4D9]'"
              >
                <span class="text-[10px]">{{ copy.form.currency }}</span> {{ digits(amount) }}
              </button>
            </div>

            <!-- Custom Amount Input -->
            <div class="flex flex-col gap-2 mt-2">
              <label class="text-[11px] font-bold text-gray-500 tracking-wider uppercase">{{ copy.form.amountLabel }}</label>
              <div class="relative flex items-center">
                <span class="absolute left-4 text-gray-500 text-[14px] font-medium">{{ copy.form.currency }}</span>
                <input 
                  type="number" 
                  v-model="customAmount"
                  @input="onCustomAmountInput"
                  class="w-full bg-[#F5F7FA] border-none rounded-full py-3.5 pl-12 pr-5 text-sm font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/20 transition-all"
                />
              </div>
            </div>

            <!-- Donor Name Input -->
            <div class="flex flex-col gap-2">
              <label class="text-[11px] font-bold text-gray-500 tracking-wider uppercase">{{ copy.form.donorNameLabel }}</label>
              <input 
                type="text" 
                :placeholder="copy.form.donorNamePlaceholder"
                class="w-full bg-[#F5F7FA] border-none rounded-full py-3.5 px-5 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/20 transition-all placeholder:text-gray-400"
              />
            </div>

            <!-- Leave a Message -->
            <div class="flex flex-col gap-2">
              <label class="text-[11px] font-bold text-gray-500 tracking-wider uppercase">{{ copy.form.messageLabel }}</label>
              <textarea 
                rows="4" 
                class="w-full bg-[#F5F7FA] border-none rounded-[20px] px-5 py-4 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/20 transition-all resize-none"
              ></textarea>
            </div>

            <button type="submit" class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-[14px] font-semibold rounded-full py-4 mt-2 transition-all shadow-md shadow-[#2FA4D9]/20 hover:shadow-lg hover:shadow-[#2FA4D9]/30">
              {{ copy.form.submit }}
            </button>
          </form>
        </div>

      </div>
    </div>

    <!-- Empower Our Schools -->
    <div class="py-20">
      <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1200px] flex flex-col items-center text-center bg-[#F7F9FE] ">
        <h2 class="text-[28px] sm:text-[32px] font-bold text-gray-900 mb-3">{{ copy.schools.heading }}</h2>
        <p class="text-[#5C6A7C] text-[14px] sm:text-[15px] mb-12 max-w-[500px]">
          {{ copy.schools.intro }}
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          <div v-for="(item, index) in copy.schools.items" :key="index" class="bg-white/60 backdrop-blur-sm rounded-[24px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-white flex flex-col gap-4 text-left hover:-translate-y-1 transition-transform duration-300">
            <div class="w-12 h-12 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#BA3572]">
              <!-- Dynamic Icon Rendering -->
              <svg v-if="index === 0" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z"/></svg>
              <svg v-else-if="index === 1" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
              <svg v-else-if="index === 2" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <div>
              <h4 class="text-[17px] font-bold text-gray-900 mb-1.5">{{ item.amount }}</h4>
              <p class="text-[13px] text-[#5C6A7C] leading-relaxed">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Health is a Right Section -->
    <div class="py-20 lg:py-28">
      <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px]">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div class="flex flex-col gap-5">
            <span class="text-[#BA3572] text-[10px] font-bold tracking-[0.15em] uppercase">{{ copy.health.eyebrow }}</span>
            <h2 class="text-[32px] sm:text-[38px] font-bold text-gray-900 leading-[1.15]">{{ copy.health.heading }}</h2>
            <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed mt-2">
              {{ copy.health.body }}
            </p>
            
            <div class="flex gap-10 mt-6">
              <div class="flex flex-col gap-1">
                <span class="text-[26px] font-bold text-[#BA3572]">{{ digits('5') }}K+</span>
                <span class="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{{ copy.health.kitsLabel }}</span>
              </div>
              <div class="flex flex-col gap-1">
                <span class="text-[26px] font-bold text-[#2FA4D9]">{{ digits('20') }}+</span>
                <span class="text-[9px] font-bold text-gray-500 uppercase tracking-widest">{{ copy.health.campsLabel }}</span>
              </div>
            </div>
          </div>

          <div class="relative mx-auto w-full max-w-[450px]">
            <img :src="blog1" :alt="copy.health.imageAlt" class="w-full h-auto aspect-square object-cover rounded-[32px] shadow-lg" />
            
            <!-- Floating Pill -->
            <div class="absolute -bottom-5 sm:-bottom-8 -left-5 sm:-left-8 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center gap-4 max-w-[220px]">
              <div class="w-10 h-10 rounded-full bg-[#FCECF3] flex items-center justify-center text-[#BA3572] shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
              </div>
              <div class="flex flex-col">
                <span class="text-[13px] font-bold text-gray-900 leading-tight">{{ copy.health.pillTitle }}</span>
                <span class="text-[10px] text-gray-500 leading-tight mt-1">{{ copy.health.pillBody }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- Bring the Digital Divide Section -->
    <div class="py-20 lg:py-28 pb-32">
      <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px]">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          <div class="relative mx-auto w-full max-w-[450px] lg:order-1 order-2">
            <img :src="blog1" :alt="copy.digital.imageAlt" class="w-full h-auto aspect-square object-cover rounded-[32px] shadow-lg" />
            
            <!-- Floating Pill -->
            <div class="absolute -bottom-5 sm:-bottom-8 left-5 sm:left-8 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center gap-4 max-w-[240px]">
              <div class="flex flex-col">
                <span class="text-[13px] font-bold text-[#2FA4D9] leading-tight">{{ copy.digital.pillTitle }}</span>
                <span class="text-[10px] text-gray-500 leading-tight mt-1">{{ copy.digital.pillBody }}</span>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-5 lg:order-2 order-1">
            <span class="text-[#2FA4D9] text-[10px] font-bold tracking-[0.15em] uppercase">{{ copy.digital.eyebrow }}</span>
            <h2 class="text-[32px] sm:text-[38px] font-bold text-gray-900 leading-[1.15]">{{ copy.digital.heading }}</h2>
            <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed mt-2">
              {{ copy.digital.bodyLead }}<strong>{{ copy.digital.bodyHighlight }}</strong>{{ copy.digital.bodyTail }}
            </p>
            
            <ul class="flex flex-col gap-3 mt-4">
              <li
                v-for="bullet in copy.digital.bullets"
                :key="bullet"
                class="flex items-center gap-3 text-[13px] text-[#5C6A7C]"
              >
                <svg class="w-4 h-4 text-[#2FA4D9]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                {{ bullet }}
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>

    <!-- Donate Dialog Modal -->
    <DonateDialog v-if="showDialog" :amount="customAmount" @close="showDialog = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useDonateContentStore } from '~/stores/donateContent';
import { useLocalized } from '~/composables/useLocalized';

const donateContentStore = useDonateContentStore();
const { digits } = useLocalized();

const copy = computed(() => donateContentStore.content);
import blog1 from "~/assets/img/blogs/blog1.png";
import DonateDialog from "~/components/donate/DonateDialog.vue";

const showDialog = ref(false);

// Donation Form Logic
const presetAmounts = [500, 1000, 2000, 5000, 10000, 15000];
const selectedAmount = ref(500);
const customAmount = ref(500);

const selectAmount = (amount: number) => {
  selectedAmount.value = amount;
  customAmount.value = amount;
};

const onCustomAmountInput = () => {
  // If user types a custom amount that matches a preset, highlight it
  if (presetAmounts.includes(Number(customAmount.value))) {
    selectedAmount.value = Number(customAmount.value);
  } else {
    // Unselect presets if it's a completely custom amount
    selectedAmount.value = 0; 
  }
};

</script>
