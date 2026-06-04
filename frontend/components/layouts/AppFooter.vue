<template>
  <footer class="relative w-full flex flex-col overflow-hidden mt-auto">
    <div
      class="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 bg-[url('~/assets/img/Footer/Footer.png')]"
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
              src="/assets/img/Footer/Footer1.png"
              alt="Ghunsa Foundations Logo"
              class="h-9 sm:h-11 w-auto object-contain flex-shrink-0"
            />

            <div class="flex flex-col leading-tight">
              <span class="S1-M text-primary">
                घुन्सा फाउण्डेशन
              </span>

              <span class="P2-SB text-secondary">
                Ghunsa Foundations
              </span>
            </div>
          </div>

          <div class="text-white D2 mt-1">
            Your Support
            <span class="text-secondary-400">Changes</span>
            <br />
            Everything.
          </div>

          <p class="text-neutral-50 P1 max-w-[540px]">
            In the heart of the Ghunsa region, every contribution ripples through
            generations. Your kindness provides the tools for education, the
            stability of infrastructure, and the hope of a brighter tomorrow for
            mountain communities.
          </p>
        </div>

        <!-- <div class="w-full lg:w-[460px] xl:w-[500px] flex-shrink-0">
          <div
            class="bg-white/10 backdrop-blur-md border border-white/20 rounded-[28px] sm:rounded-[32px] p-5 sm:p-7 shadow-2xl"
          >
            <div class="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
              <button
                v-for="amount in presetAmounts"
                :key="amount"
                @click="selectAmount(amount)"
                :class="[
                  'py-2.5 px-1 rounded-full B3 transition-all duration-300 border flex items-center justify-center',
                  selectedAmount === amount
                    ? 'bg-[#2C91C766] text-white shadow-md shadow-blue-500/30'
                    : 'bg-transparent text-white border-white/30 hover:bg-white/10'
                ]"
              >
                Rs. {{ amount.toLocaleString() }}
              </button>
            </div>

            <div class="mb-3">
              <input
                v-model="customAmount"
                type="text"
                placeholder="Rs. Custom Amount"
                @focus="selectedAmount = null"
                class="w-full bg-[#3B3D42]/80 border border-none rounded-full px-5 sm:px-6 py-3 sm:py-3.5 text-white placeholder-white/50 P3 focus:outline-none focus:ring-1 focus:ring-[#2196F3]"
              />
            </div>

            <div class="mb-5">
              <input
                v-model="donorName"
                type="text"
                placeholder="Donor Name"
                class="w-full bg-[#3B3D42]/80 border-none rounded-full px-5 sm:px-6 py-3 sm:py-3.5 text-white placeholder-white/50 P3 focus:outline-none focus:ring-1 focus:ring-[#2196F3]"
              />
            </div>

            <button
              class="w-full bg-primary hover:bg-[#1976D2] active:scale-[0.98] text-white B2 py-3 sm:py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-blue-500/40"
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
                class="w-5 h-5 sm:w-6 sm:h-6 object-contain filter brightness-0 invert"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const presetAmounts = [500, 1000, 2000, 5000, 10000, 15000]
const selectedAmount = ref<number | null>(500)
const customAmount = ref('')
const donorName = ref('')

const selectAmount = (amount: number) => {
  selectedAmount.value = amount
  customAmount.value = ''
}

const navLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Blogs', to: '/blogs' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' }
]

import facebookIcon from 'assets/svgs/facebook.png'
import instagramIcon from 'assets/svgs/instagram.png'
import tiktokIcon from 'assets/svgs/tiktok.png'
import youtubeIcon from 'assets/svgs/youtube.png'

const socialLinks = [
  { icon: facebookIcon, alt: 'Facebook', to: 'https://www.facebook.com/ghunsaghusa' },
  { icon: instagramIcon, alt: 'Instagram', to: 'https://instagram.com' },
  { icon: tiktokIcon, alt: 'TikTok', to: 'https://www.tiktok.com/@ghunsa.foundation' },
  { icon: youtubeIcon, alt: 'YouTube', to: 'https://www.youtube.com/@GhunsaFoundation' }
]

</script>