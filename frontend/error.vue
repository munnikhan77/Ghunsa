<template>
    <header>
      <AppHeader />
    </header>
    <section>
      <div
        class="bg-[#FBFCFE] min-h-screen flex items-center justify-center px-5 py-10"
        style="
          background: linear-gradient(
            8.8deg,
            #fbfcfe -5.41%,
            #fbfcfe -0.47%,
            rgba(253, 242, 251, 0.5) 52.08%,
            rgba(254, 248, 243, 0.5) 64.74%,
            rgba(222, 234, 251, 0.5) 93.93%
          );
        "
      >
        <div class="flex flex-col items-center gap-6 max-w-4xl text-center">
          <!-- Illustration -->
          <div class="flex justify-center items-center w-[500px] h-[320px]">
            <img
              src="/assets/svgs/ufo.svg"
              :alt="copy.illustrationAlt"
              class="w-full h-full scale-120"
            />
          </div>
  
          <!-- Text (title + description) -->
          <div class="flex flex-col gap-2 justify-center items-center text-center">
            <h1 class="text-[#154687] font-bold text-2xl md:text-3xl">
              {{ copy.title }}
            </h1>
            <p class="text-[#73849B] text-base md:text-lg">
              {{ copy.body }}
            </p>
          </div>
  
          <!-- Button -->
          <a
            href="/"
            class="bg-[#2374E1] text-[#F0F8FE] px-6 py-3 rounded-full font-medium text-base md:text-lg hover:shadow-md transition transform"
          >
            {{ copy.backHome }}
          </a>
        </div>
      </div>
    </section>
  </template>
  
  <script setup>
  import { computed } from 'vue';
  import AppHeader from './components/layouts/AppHeader.vue';
  import { useCommonContentStore } from '~/stores/commonContent';
  import { useLocalizedSeo } from '~/composables/useLocalizedSeo';

  const commonContentStore = useCommonContentStore();
  const copy = computed(() => commonContentStore.content.errorPage);

  // error.vue replaces app.vue, so the site-wide SEO call does not run here.
  // noindex keeps error pages out of search results.
  useLocalizedSeo(() => ({
    title: copy.value.title,
    description: copy.value.body,
    appendSiteName: true,
    noindex: true,
  }));
  </script>
  