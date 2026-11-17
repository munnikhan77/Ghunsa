<template>
 <header class="w-full z-[9999] bg-white sticky top-0 flex flex-col shadow-md">
    <div class="bg-primary-50 w-full py-3 sm:py-4">
      <div class="max-w-[2560px] mx-auto px-4 sm:px-6 lg:px-[120px] flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/" class="min-w-0 shrink">
          <div class="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              :src="siteLogo || fallbackLogo"
              :alt="content.logoAlt"
              class="h-9 w-auto max-w-[96px] flex-shrink-0 object-contain sm:h-12 sm:max-w-[200px]"
            />
            <div class="hidden min-w-0 flex-col leading-tight min-[360px]:flex">
              <span class="S1-M text-primary truncate">
                {{ content.orgNameNepali }}
              </span>
              <span class="P1-SB text-secondary truncate">
                {{ siteName || content.orgName }}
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

        <div class="flex flex-shrink-0 items-center gap-2 sm:gap-6">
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
          <LanguageSwitcher />

          <NuxtLink to="/contact">
            <button
              class="whitespace-nowrap rounded-full bg-primary-500 px-3 py-2 text-sm text-white transition-all hover:bg-[#258ab8] sm:px-8 sm:py-2.5 sm:text-base P2-SB"
            >
              {{ content.contactButton }}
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
          :placeholder="content.searchPlaceholder"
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
        <LanguageSwitcher />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "#imports";
import LanguageSwitcher from "~/components/layouts/LanguageSwitcher.vue";
import { useHeaderStore } from "~/stores/header";

const route = useRoute();
const showMobileMenu = ref(false);

// Nav labels and the rest of the header copy come from the localized content
// store, so switching language re-renders them without a refetch.
const headerStore = useHeaderStore();
const content = computed(() => headerStore.content);
const navLinks = computed(() => content.value.navLinks);

import { useSocialLinks } from '~/composables/useSocialLinks'
import { useGeneralSettings } from '~/composables/useGeneralSettings'
import fallbackLogo from '~/assets/img/Footer/Footer1.png'

const { socialLinks } = useSocialLinks()
const { siteName, siteLogo } = useGeneralSettings()

</script>