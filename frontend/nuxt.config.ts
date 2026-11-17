// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-05-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
  modules: [
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/ui",
    "@nuxt/icon",
    "@nuxt/devtools",
    "@pinia/nuxt",
    "@vueuse/motion/nuxt",
  ],

  app: {
    head: {
      title:
        "The Ghunsa Foundation - Healthcare & Education for Remote Communities",

      htmlAttrs: {
        lang: "en",
      },

      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon.png",
        },
      ],

      // Language-dependent tags (title, description, og:*, twitter:*, canonical
      // and hreflang) are rendered per request by composables/useLocalizedSeo.ts,
      // which app.vue calls for every route. Only the tags that never change
      // with the reading language belong here.
      meta: [
        {
          name: "viewport",
          content: "width=device-width, initial-scale=1",
        },
      ],

      script: [
        {
          src: "https://chat-website.sociair.io/profile/inject.js?host=https://unnatinepal.sociair.io",
          "data-domain": "10",
          tagPosition: "bodyClose",
        },

        {
          src: "https://www.google.com/recaptcha/api.js",
          async: true,
          defer: true,
        },

        {
          src: "https://accounts.google.com/gsi/client",
          async: true,
          defer: true,
        },
      ],
    },
  },

  devServer: {
    host: "127.0.0.1",
    port: 3000,
  },

  runtimeConfig: {
    public: {
      API_URL:
        process.env.NUXT_PUBLIC_API_BASE_URL ||
          "https://ghunsa.sociair.xyz/api",
      GA_MEASUREMENT_ID: process.env.NUXT_PUBLIC_GA_MEASUREMENT_ID || "",

      // Absolute base for canonical, hreflang and share URLs. Left blank, the
      // incoming request's own origin is used — set it in production so links
      // shared from a staging host still point at the public domain.
      SITE_URL: process.env.NUXT_PUBLIC_SITE_URL || "",

      // script: [
      //   {
      //     src: "https://chat-website.sociair.io/profile/inject.js?host=https://https://ghunsa.sociair.xyz/",
      //     "data-domain": "30",
      //   },
      // ],
    },
  },
});