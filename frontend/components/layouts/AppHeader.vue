<template>
 <header class="w-full z-[9999] bg-white sticky top-0 flex flex-col shadow-md">
    <div class="bg-primary-50 w-full py-3 sm:py-4">
      <div class="max-w-[2560px] mx-auto px-4 sm:px-6 lg:px-[120px] flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/">
          <div class="flex-shrink-0 flex items-center gap-3">
            <img
              src="/assets/img/Footer/Footer1.png"
              alt="Ghunsa Foundations Logo"
              class="h-10 sm:h-12 w-auto object-contain"
            />
            <div class="flex flex-col leading-tight">
              <span class="S1-M text-primary">
                घुन्सा फाउण्डेशन
              </span>
              <span class="P1-SB text-secondary">
                Ghunsa Foundations
              </span>
            </div>
          </div>
        </NuxtLink>

        <!-- <div class="hidden md:flex flex-1 max-w-[450px] mx-6 relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-4">
            <svg
              class="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search here"
            class="P2 w-full bg-white  rounded-full py-2.5 pl-11 pr-4 focus:outline-none"
          />
        </div> -->

        <div class="flex items-center gap-4 sm:gap-6 flex-shrink-0">
          <!--  -->
          <!-- <div
            class="hidden sm:flex items-center gap-1.5 text-gray-500 cursor-pointer P2-SB"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>English</span>
          </div> -->

          <!-- <NuxtLink to="/donate">
            <button
              class="bg-primary-500 hover:bg-[#258ab8] text-white px-6 sm:px-8 py-2.5 rounded-full P2-SB transition-all"
            >
              Donate
            </button>
          </NuxtLink> -->
          <NuxtLink to="/contact">
            <button
              class="bg-primary-500 hover:bg-[#258ab8] text-white px-6 sm:px-8 py-2.5 rounded-full P2-SB transition-all"
            >
              Contact us
            </button>
          </NuxtLink>

          <button
            class="md:hidden text-gray-600"
            @click="showMobileMenu = !showMobileMenu"
          >
            <svg v-if="!showMobileMenu" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="hidden md:flex bg-white w-full border-b border-gray-100 py-3">
      <div class="max-w-[2560px] mx-auto px-4 sm:px-6 lg:px-[120px] w-full flex items-center justify-between">
        <nav class="flex items-center gap-8 lg:gap-10">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.label"
            :to="link.to"
            class="P2-M transition-colors"
            :class="
              route.path === link.to || (link.to === '/' && route.path === '')
                ? 'text-secondary'
                : 'text-gray-400 hover:text-gray-500'
            "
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
            <img :src="social.icon" :alt="social.alt" class="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
          </a>
        </div>
      </div>
    </div>

    <div
      v-show="showMobileMenu"
      class="md:hidden bg-white px-4 py-4 border-b border-gray-100 shadow-lg absolute top-full w-full left-0"
    >
      <div class="mb-5">
        <input
          type="text"
          placeholder="Search here"
          class="P2 w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-4 pr-4"
        />
      </div>

      <nav class="flex flex-col gap-4 mb-6">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="P2-SB px-2 py-1 rounded-md"
          :class="
            route.path === link.to || (link.to === '/' && route.path === '')
              ? 'text-[#FF6B9D] bg-pink-50'
              : 'text-gray-500'
          "
          @click="showMobileMenu = false"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center justify-between px-2 pt-4 border-t">
        <div class="P2-SB text-gray-500 flex items-center gap-2">
          <span>English</span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRoute } from "#imports";

const route = useRoute();
const showMobileMenu = ref(false);

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Blogs", to: "/blogs" },
  { label: "Projects", to: "/projects" },
  // { label: "Contact Us", to: "/contact" },
];

import facebookIcon from '~/assets/svgs/modulesIcon/facebook.svg'
import instagramIcon from '~/assets/svgs/modulesIcon/insta.png'
import tiktokIcon from '~/assets/svgs/modulesIcon/tiktok.png'
import youtubeIcon from '~/assets/svgs/modulesIcon/youtube.png'

const socialLinks = [
  { icon: facebookIcon, alt: 'Facebook', to: 'https://www.facebook.com/ghunsaghusa' },
  { icon: instagramIcon, alt: 'Instagram', to: 'https://instagram.com' },
  { icon: tiktokIcon, alt: 'TikTok', to: 'https://www.tiktok.com/@ghunsa.foundation' },
  { icon: youtubeIcon, alt: 'YouTube', to: 'https://www.youtube.com/@GhunsaFoundation' }
]

</script>