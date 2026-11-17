<template>
  <footer class="relative w-full flex flex-col overflow-hidden mt-auto">
    <div
      class="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
      :style="backgroundStyle"
    />

   <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,30,47,0.85)_0%,rgba(0,30,47,0.75)_20%,rgba(13,47,66,0.35)_50%,rgba(13,47,66,0)_100%)] z-10" />

    <div
      class="relative z-20 flex flex-col justify-between px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-12 sm:pt-16 lg:pt-24 pb-0"
    >
      <div
        class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 sm:gap-12 lg:gap-16"
      >
        <div class="flex flex-col gap-5 sm:gap-6 w-full lg:max-w-[50%] xl:max-w-[45%]">
          <div class="flex items-center gap-3">
            <img
              :src="logo"
              :alt="logoAlt"
              class="h-9 sm:h-11 w-auto object-contain flex-shrink-0"
            />

            <div class="flex flex-col leading-tight">
              <span class="S1-M text-primary">
                {{ orgNameNepali }}
              </span>

              <span class="P2-SB text-secondary">
                {{ orgName }}
              </span>
            </div>
          </div>

          <div class="text-white D2 mt-1">
            <template v-for="(segment, index) in titleSegments" :key="index">
              <span :class="segment.highlight ? 'text-secondary-400' : ''">{{
                segment.text
              }}</span>
              <br v-if="segment.break" />
            </template>
          </div>

          <p class="text-neutral-50 P1 max-w-[540px]">
            {{ description }}
          </p>
        </div>

        <!-- <div class="w-full lg:w-[460px] xl:w-[500px] flex-shrink-0 ">
          <div
            class="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] p-6 sm:p-8 shadow-2xl"
          >
            <div class="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
              <button
                v-for="amount in presetAmounts"
                :key="amount"
                @click="selectAmount(amount)"
                :class="[
                  'py-3 px-2 rounded-[16px] text-sm font-semibold transition-all duration-300 border flex items-center justify-center',
                  selectedAmount === amount
                    ? 'bg-[#2FA4D9] text-white border-[#2FA4D9] shadow-md shadow-[#2FA4D9]/20'
                    : 'bg-transparent text-white border-white/30 hover:bg-white/10'
                ]"
              >
                Rs. {{ amount.toLocaleString() }}
              </button>
            </div>

            <div class="mb-4">
              <input
                v-model="customAmount"
                type="text"
                placeholder="Rs. Custom Amount"
                @focus="selectedAmount = null"
                class="w-full bg-[#3B3D42] border-none rounded-full px-5 sm:px-6 py-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9]"
              />
            </div>

            <div class="mb-6">
              <input
                v-model="donorName"
                type="text"
                placeholder="Donor Name"
                class="w-full bg-[#3B3D42] border-none rounded-full px-5 sm:px-6 py-4 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9]"
              />
            </div>

            <button
              class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] active:scale-[0.98] text-white font-bold text-base py-4 rounded-full transition-all duration-200 shadow-lg"
            >
              Donate Now
            </button>
          </div>
        </div> -->
      </div>

      <div class="mt-12 sm:mt-16 lg:mt-20 w-full">
        <div class="h-px bg-white/20 w-full mb-5 sm:mb-6" />

        <div
          class="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-4 pb-7 sm:pb-9"
        >
          <nav
            class="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 sm:gap-x-6 gap-y-2.5"
          >
            <NuxtLink
              v-for="link in navLinks"
              :key="link.label"
              :to="link.to"
              class="P3-M text-neutral-50 hover:text-[#2196F3] transition-colors"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>

          <div class="flex items-center gap-5">
            <a
              v-for="social in socialLinks"
              :key="social.alt"
              :href="social.to"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:opacity-70 hover:-translate-y-1 transition-all duration-200"
            >
              <img
                :src="social.icon"
                :alt="social.alt"
                class="w-5 h-5 sm:w-6 sm:h-6 object-contain rounded-sm"
              />
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Strip -->
    <div class="relative z-20 w-full bg-[#2C91C7] py-4 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 flex flex-col sm:flex-row items-center justify-between text-[#FAFAFA] text-sm">
      <div class="mb-2 sm:mb-0 P3-M">
        {{ copyright }}
      </div>
      <div class="flex items-center gap-2 P3-M">
        <span v-if="developer.label">{{ developer.label }}</span>

        <NuxtLink
          v-if="developer.logo"
          :to="developer.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            :src="developer.logo"
            :alt="developer.logoAlt"
            class="w-[32px] h-[32px] object-contain"
          />
        </NuxtLink>

        <NuxtLink
          v-if="developer.name"
          :to="developer.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="P3-M hover:underline decoration-white cursor-pointer">
            {{ developer.name }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFooterSettings } from '~/composables/useFooterSettings'

// Everything below - background, logo, organisation name, headline, body copy,
// nav links, socials, copyright and the developer credit - comes from the
// `general` settings group, with the localized copy in content/{en,ne}/common
// as the fallback. No footer content is hardcoded in this component.
const {
  orgNameNepali,
  orgName,
  logo,
  logoAlt,
  backgroundStyle,
  titleSegments,
  description,
  navLinks,
  socialLinks,
  copyright,
  developer
} = useFooterSettings()

// Parked donation widget (commented out in the template above).
const presetAmounts = [500, 1000, 2000, 5000, 10000, 15000]
const selectedAmount = ref<number | null>(500)
const customAmount = ref('')
const donorName = ref('')

const selectAmount = (amount: number) => {
  selectedAmount.value = amount
  customAmount.value = ''
}
</script>