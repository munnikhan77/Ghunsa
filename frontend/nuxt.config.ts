// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

const isDev = process.env.NODE_ENV === "development";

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

      meta: [
        {
          hid: "description",
          name: "description",
          content:
            "The Ghunsa Foundation is a Nepal-based non-profit organization dedicated to improving healthcare and education in remote communities, especially in the Taplejung district of Nepal.",
        },

        {
          hid: "og:title",
          property: "og:title",
          content:
            "The Ghunsa Foundation - Healthcare & Education for Remote Communities",
        },

        {
          hid: "og:description",
          property: "og:description",
          content:
            "Supporting healthcare, education, and community development in remote areas of Nepal through health posts, awareness camps, and educational initiatives.",
        },

        {
          hid: "og:image",
          property: "og:image",
          content: "https://ghunsa.org/thumbnail.png",
          // content: "http://127.0.0.1:3000/thumbnail.png",
        },

        {
          hid: "og:url",
          property: "og:url",
          content: "https://ghunsa.org/",
        },

        {
          hid: "twitter:card",
          name: "twitter:card",
          content: "summary_large_image",
        },

        {
          hid: "twitter:title",
          name: "twitter:title",
          content:
            "The Ghunsa Foundation - Healthcare & Education for Remote Communities",
        },

        {
          hid: "twitter:description",
          name: "twitter:description",
          content:
            "Improving healthcare access and educational opportunities for remote communities in Nepal.",
        },

        {
          hid: "twitter:image",
          name: "twitter:image",
          content: "https://ghunsa.org/thumbnail.png",
        },
      ],

      script: [
        // Live chat widget — only injected in production.
        // Locally the Sociair server rejects the non-whitelisted origin
        // (127.0.0.1:3000) and never fires the `profile-states` postMessage,
        // so the widget never mounts and chat.css returns 404.
        ...(!isDev
          ? [
              {
                src: "https://chat-website.sociair.io/profile/inject.js?host=https://unnatinepal.sociair.io",
                "data-domain": "10",
                tagPosition: "bodyClose",
              },
            ]
          : []),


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

      // script: [
      //   {
      //     src: "https://chat-website.sociair.io/profile/inject.js?host=https://https://ghunsa.sociair.xyz/",
      //     "data-domain": "30",
      //   },
      // ],
    },
  },
});