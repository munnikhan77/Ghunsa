<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-[#2B4356]/60 backdrop-blur-[4px] p-4 sm:p-6 animate-in fade-in duration-300" @click.self="$emit('close')">

  
    <div v-if="step === 3" class="relative w-full max-w-[460px] mt-14 animate-in fade-in zoom-in-95 duration-300">

      <!-- Checkmark — floats above the card -->
      <div class="absolute -top-[52px] left-1/2 -translate-x-1/2 z-10">
        <div class="bg-[#BFF0D4] w-[96px] h-[96px] rounded-full flex items-center justify-center">
          <div class="bg-[#23C180] w-[58px] h-[58px] rounded-full flex items-center justify-center shadow-md">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" d="M5 13l4 4L19 7"></path></svg>
          </div>
        </div>
      </div>

      <!-- White Card -->
      <div class="bg-white rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden">

        <!-- Cloud decoration at top -->
        <div class="w-full h-[80px] relative overflow-hidden rounded-t-[24px] sm:rounded-t-[32px]">
          <img src="/assets/img/donations/donation2.png" alt="" class="w-full h-full object-cover opacity-70" />
        </div>

        <!-- Close button -->
        <button @click="$emit('close')" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20 bg-white/80 hover:bg-gray-100 rounded-full p-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <!-- Content -->
        <div class="flex flex-col items-center text-center px-8 sm:px-10 pb-8 -mt-2">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-[#2FA4D9] leading-[1.25] mb-4">
            Thankyou  For Making An<br/>Impact Today.
          </h2>

          <p class="text-[14px] text-gray-500 leading-relaxed mb-6 max-w-[380px]">
            Your Donation Has Been Received Successfully.
            Every Contribution Helps Us Move One Step Closer To
            Sustainable Change.
          </p>

          <img src="/assets/img/donations/donation1.png" alt="Thank you" class="w-[200px] h-auto mb-4" />

          <p class="text-[13px] text-gray-400 mb-6">Transaction ID #123456</p>

          <div class="w-full border-t border-gray-100 pt-6">
            <button @click="$emit('close')" class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-[15px] font-semibold rounded-full py-3.5 transition-all shadow-md shadow-[#2FA4D9]/20 hover:-translate-y-0.5">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>

  
    <div v-else class="bg-white rounded-[24px] sm:rounded-[32px] overflow-y-auto overflow-x-hidden w-full max-w-[400px] md:max-w-[850px] max-h-[92vh] shadow-2xl flex flex-col md:flex-row relative animate-in fade-in zoom-in-95 duration-300 scroll-smooth">

      <!-- Close Button (Mobile) -->
      <button @click="$emit('close')" class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 md:hidden z-20 bg-gray-50 hover:bg-gray-100 rounded-full p-2 transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>

      <!-- Left Column (Desktop only) -->
      <div class="hidden md:flex bg-[#FAFAFA] w-[45%] p-12 flex-col justify-center border-r border-gray-100">
        <!-- Illustration -->
        <!-- <div class="w-full aspect-square max-h-[220px] mx-auto bg-[#EAF4F9] rounded-full mb-8 flex flex-col items-center justify-center relative">
          <div class="w-[120px] h-[90px] bg-[#FF7D75] rounded-t-sm rounded-b-md relative flex items-center justify-center shadow-inner">
             <div class="absolute top-0 w-[130px] h-[15px] bg-[#F2645B] -ml-[5px] rounded-sm shadow-sm"></div>
             <div class="absolute top-[5px] w-[40px] h-[3px] bg-black/40 rounded-full"></div>
             <span class="text-white text-[11px] font-bold tracking-widest mt-4">DONATION</span>
          </div>
          <div class="absolute top-8 w-10 h-10 bg-[#FFD166] rounded-full shadow-md border-2 border-[#F9C142] flex items-center justify-center">
             <span class="text-[#D99A1A] text-lg font-bold">$</span>
          </div>
          <div class="absolute top-4 right-8 bg-white rounded-full p-1.5 shadow-sm">
             <svg class="w-4 h-4 text-[#2FA4D9]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          </div>
        </div> -->
        <img src="/assets/img/donations/donation3.png"/>


        <!-- Logo -->
        <div class="flex items-center gap-3 mb-6 mt-[10px]">
          <div class="w-10 h-10 rounded-full bg-[#BA3572]/10 flex items-center justify-center text-[#BA3572] shrink-0">
             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
          <div class="flex flex-col">
            <span class="text-[11px] text-[#2C91C7] font-bold uppercase leading-none mb-1">घुनसा फाउण्डेशन</span>
            <span class="text-[15px] font-bold text-[#C2407C] leading-none">Ghunsa Foundation</span>
          </div>
        </div>

        <h2 class="text-3xl font-bold text-[#444444] mb-4 leading-tight">Make an impact today</h2>
        <p class="text-[14px] text-[#666666] leading-relaxed">
          Invest in people. Uplift communities. Join our mission to build a more sustainable and equitable future for all.
        </p>
      </div>

      <!-- Right Column -->
      <div class="w-full md:w-[55%] p-6 sm:p-8 md:p-12 relative bg-white overflow-y-auto">
        <!-- Close Button (Desktop) -->
        <button @click="$emit('close')" class="absolute top-6 right-6 text-gray-400 hover:text-gray-800 transition-colors hidden md:block bg-gray-50 hover:bg-gray-100 rounded-full p-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        <!-- STEP 1: Details Form -->
        <div v-if="step === 1" class="animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 class="text-[18px] md:text-[20px] font-bold text-gray-900 mb-6 md:mb-8 pb-3 relative w-fit mt-2 md:mt-0">
            Enter Your Details
            <div class="absolute bottom-0 left-0 w-1/2 h-[3px] bg-[#BA3572] rounded-full"></div>
          </h3>

          <form @submit.prevent="step = 2" class="flex flex-col gap-4 md:gap-5">
              <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1"> Full Name</label>
              <input type="text" placeholder="eg. John Doe" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
            </div>
              <!-- <div class="flex flex-col gap-1.5 w-full">
                <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Last Name</label>
                <input type="text" placeholder="Doe" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
              </div> -->

            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Email Address</label>
              <input type="email" placeholder="eg. someone@email.com" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
            </div>

            <div class="flex flex-col gap-2.5 mt-2">
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" class="w-4 h-4 text-[#2FA4D9] bg-white border-gray-300 rounded focus:ring-[#2FA4D9] focus:ring-2 transition-shadow" />
                <span class="text-[12px] md:text-[13px] text-gray-500 select-none group-hover:text-gray-700 transition-colors">Donate as Organization.</span>
              </label>
              <label class="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" class="w-4 h-4 text-[#2FA4D9] bg-white border-gray-300 rounded focus:ring-[#2FA4D9] focus:ring-2 transition-shadow" />
                <span class="text-[12px] md:text-[13px] text-gray-500 select-none group-hover:text-gray-700 transition-colors">Subscribe to our mailing list.</span>
              </label>
            </div>

            <div class="flex flex-col gap-4 mt-4 md:mt-6">
              <button type="submit" class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-[14px] md:text-[15px] font-semibold rounded-full py-3.5 transition-all shadow-md shadow-[#2FA4D9]/20 hover:shadow-lg hover:shadow-[#2FA4D9]/40 hover:-translate-y-0.5">
                Continue
              </button>
              <button type="button" @click="$emit('close')" class="flex items-center justify-center gap-2 text-[#BA3572] hover:text-[#9e2c60] text-[12px] md:text-[13px] font-medium transition-colors hover:underline underline-offset-4">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Go back
              </button>
            </div>
          </form>
        </div>

        <!-- STEP 2: Payment Method -->
        <div v-else-if="step === 2" class="animate-in fade-in slide-in-from-right-4 duration-300">
          <h3 class="text-[18px] md:text-[20px] font-bold text-gray-900 mb-6 md:mb-8 pb-3 relative w-fit mt-2 md:mt-0">
            Choose A Payment Method
            <div class="absolute bottom-0 left-0 w-1/2 h-[3px] bg-[#BA3572] rounded-full"></div>
          </h3>

          <div class="flex gap-2 sm:gap-3 mb-6">
            <button type="button" @click="paymentMethod = 'card'" :class="paymentMethod === 'card' ? 'border-[#2FA4D9] text-[#2FA4D9] bg-[#F5FBFF]' : 'border-gray-200 text-gray-500 bg-white hover:border-gray-300'" class="flex-1 flex flex-col items-center justify-center gap-1.5 py-3 rounded-[16px] border transition-all">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
               <span class="text-[10px] sm:text-[11px] font-bold">Credit/Debit</span>
            </button>
            <button type="button" @click="paymentMethod = 'esewa'" :class="paymentMethod === 'esewa' ? 'border-green-500 text-green-600 bg-green-50' : 'border-gray-200 text-gray-500 bg-white hover:border-gray-300'" class="flex-1 flex flex-col items-center justify-center gap-1.5 py-3 rounded-[16px] border transition-all">
               <div class="w-5 h-5 rounded-full bg-[#60B543] flex items-center justify-center text-white text-[11px] font-bold italic">e</div>
               <span class="text-[10px] sm:text-[11px] font-bold">Esewa</span>
            </button>
            <button type="button" @click="paymentMethod = 'khalti'" :class="paymentMethod === 'khalti' ? 'border-[#E2435B] text-[#E2435B] bg-red-50' : 'border-gray-200 text-gray-500 bg-white hover:border-gray-300'" class="flex-1 flex flex-col items-center justify-center gap-1.5 py-3 rounded-[16px] border transition-all">
               <span class="text-[#E2435B] font-black text-[13px] leading-none tracking-tight">khalti</span>
               <span class="text-[9px] font-medium text-gray-500">Khalti by IME</span>
            </button>
          </div>

          <!-- Card form -->
          <form v-if="paymentMethod === 'card'" @submit.prevent="step = 3" class="flex flex-col gap-4 md:gap-5">
            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Card Holder Name</label>
              <div class="relative flex items-center">
                 <input type="text" placeholder="John doe" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 pl-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
                 <svg class="absolute right-5 w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Card Number</label>
              <input type="text" placeholder="1234 5678 9012 3456" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
            </div>

            <div class="flex flex-col sm:flex-row gap-4 md:gap-5">
              <div class="flex flex-col gap-1.5 w-full">
                <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">Expiration</label>
                <input type="text" placeholder="MM/YY" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
              </div>
              <div class="flex flex-col gap-1.5 w-full">
                <label class="text-[10px] font-bold text-gray-500 uppercase tracking-wider pl-1">CVC</label>
                <input type="text" placeholder="123" class="w-full bg-[#F5F7FA] border-none rounded-full py-3 md:py-3.5 px-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2FA4D9]/30 transition-shadow" required />
              </div>
            </div>

            <div class="flex flex-col gap-4 mt-4 md:mt-6">
              <button type="submit" class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-[14px] md:text-[15px] font-semibold rounded-full py-3.5 transition-all shadow-md shadow-[#2FA4D9]/20 hover:shadow-lg hover:shadow-[#2FA4D9]/40 hover:-translate-y-0.5">
                Donate Rs. {{ amount }}
              </button>
              <button type="button" @click="step = 1" class="flex items-center justify-center gap-2 text-[#BA3572] hover:text-[#9e2c60] text-[12px] md:text-[13px] font-medium transition-colors hover:underline underline-offset-4">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Go back
              </button>
            </div>
          </form>

          <!-- Esewa / Khalti redirect -->
          <div v-else class="flex flex-col items-center justify-center py-10 bg-[#F5F7FA] rounded-3xl mt-4">
            <p class="text-gray-500 text-sm mb-4">You will be redirected to {{ paymentMethod === 'esewa' ? 'Esewa' : 'Khalti' }} securely.</p>
            <button @click="step = 3" class="bg-[#2FA4D9] hover:bg-[#258ab8] text-white text-[14px] md:text-[15px] font-semibold rounded-full py-3.5 px-8 transition-all shadow-md hover:-translate-y-0.5">
              {{ copy.dialog.payWith(digits(amount), paymentMethod === 'esewa' ? copy.dialog.esewa : copy.dialog.khalti) }}
            </button>
            <button type="button" @click="step = 1" class="flex items-center justify-center gap-2 text-[#BA3572] hover:text-[#9e2c60] text-[12px] md:text-[13px] font-medium transition-colors hover:underline underline-offset-4 mt-6">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Go back
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useDonateContentStore } from '~/stores/donateContent';
import { useLocalized } from '~/composables/useLocalized';

const donateContentStore = useDonateContentStore();
const { digits } = useLocalized();

const copy = computed(() => donateContentStore.content);
import { ref } from 'vue';

defineProps({
  amount: {
    type: Number,
    default: 500
  }
});

defineEmits(['close']);

const step = ref(1);
const paymentMethod = ref('card');
</script>
