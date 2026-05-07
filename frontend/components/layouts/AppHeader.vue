<template>
  <header class="w-full z-[9999] bg-white sticky top-0 flex flex-col">
    <div
      class="bg-[#EAF6FC] px-4 sm:px-6 lg:px-[120px] py-3 sm:py-4 flex items-center justify-between"
    >
      <!-- Logo -->

      <NuxtLink to="/">
        <div class="flex-shrink-0 flex items-center gap-3">
          <img
            src="/assets/img/Footer/Footer1.png"
            alt="Ghunsa Foundations Logo"
            class="h-10 sm:h-12 w-auto object-contain"
          />
          <div class="flex flex-col leading-tight">
            <span
              class="text-[#2C91C7] text-[11px] sm:text-sm font-semibold tracking-wide"
              >घुन्सा फाउण्डेशन</span
            >
            <span
              class="text-[#C2407C] text-[15px] sm:text-lg font-bold tracking-wide"
              >Ghunsa Foundations</span
            >
          </div>
        </div>
      </NuxtLink>

      <div class="hidden md:flex flex-1 max-w-[450px] mx-6 relative">
        <span class="absolute inset-y-0 left-0 flex items-center pl-4">
          <svg
            class="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search here"
          class="w-full bg-white border border-gray-100 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
        />
      </div>

      <div class="flex items-center gap-4 sm:gap-6 flex-shrink-0">
        <div
          class="hidden sm:flex items-center gap-1.5 text-gray-500 hover:text-gray-900 cursor-pointer text-sm font-semibold transition-colors"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>English</span>
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>

        <nav>
          <NuxtLink to="/donate">
            <button
              class="bg-[#2FA4D9] hover:bg-[#258ab8] text-white px-6 sm:px-8 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg"
            >
              Donate
            </button>
          </NuxtLink>
        </nav>

        <button
          class="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
          @click="showMobileMenu = !showMobileMenu"
        >
          <svg
            v-if="!showMobileMenu"
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
          <svg
            v-else
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>
      </div>
    </div>

    <div
      class="hidden md:flex bg-white px-4 sm:px-6 lg:px-[120px] py-3 items-center justify-between border-b border-gray-100"
    >
      <nav class="flex items-center gap-8 lg:gap-10">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="text-[16px] font-semibold transition-colors duration-200"
          :class="
            route.path === link.to || (link.to === '/' && route.path === '')
              ? 'text-[#C2407C]'
              : 'text-gray-400 hover:text-gray-800'
          "
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-5">
        <NuxtLink
          v-for="social in socialLinks"
          :key="social.alt"
          :to="social.to"
          target="_blank"
          class="hover:opacity-80 hover:-translate-y-0.5 transition-all duration-200"
        >
          <div
            class="w-[22px] h-[22px] bg-[#2FA4D9]"
            :style="{
              maskImage: `url(${social.icon})`,
              WebkitMaskImage: `url(${social.icon})`,
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
            }"
          ></div>
        </NuxtLink>
      </div>
    </div>

    <div
      v-show="showMobileMenu"
      class="md:hidden bg-white px-4 py-4 border-b border-gray-100 shadow-lg absolute top-full w-full left-0"
    >
      <div class="mb-5 relative">
        <span class="absolute inset-y-0 left-0 flex items-center pl-4">
          <svg
            class="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search here"
          class="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
        />
      </div>

      <nav class="flex flex-col gap-4 mb-6">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.to"
          class="text-base font-semibold px-2 py-1 rounded-md transition-colors"
          :class="
            route.path === link.to || (link.to === '/' && route.path === '')
              ? 'text-[#FF6B9D] bg-pink-50'
              : 'text-gray-500 hover:bg-gray-50'
          "
          @click="showMobileMenu = false"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div
        class="flex items-center justify-between px-2 pt-4 border-t border-gray-100"
      >
        <div class="flex items-center gap-2 text-gray-500 font-semibold">
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>English</span>
        </div>

        <div class="flex items-center gap-4">
          <NuxtLink
            v-for="social in socialLinks"
            :key="social.alt"
            :to="social.to"
            target="_blank"
          >
            <div
              class="w-5 h-5 bg-[#2FA4D9]"
              :style="{
                maskImage: `url(${social.icon})`,
                WebkitMaskImage: `url(${social.icon})`,
                maskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
              }"
            ></div>
          </NuxtLink>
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
  { label: "Contact Us", to: "/contact" },
];

const socialLinks = [
  {
    icon: "/assets/svgs/facebook.svg",
    alt: "Facebook",
    to: "https://facebook.com",
  },
  {
    icon: "/assets/svgs/instagram.svg",
    alt: "Instagram",
    to: "https://instagram.com",
  },
  { icon: "/assets/svgs/tiktok.svg", alt: "TikTok", to: "https://tiktok.com" },
  {
    icon: "/assets/svgs/youtube.svg",
    alt: "YouTube",
    to: "https://youtube.com",
  },
];
</script>
