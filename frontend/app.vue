<script setup lang="ts">
import { useGeneralSettings } from "~/composables/useGeneralSettings";
import { useLocalizedSeo } from "~/composables/useLocalizedSeo";

const { favicon } = useGeneralSettings();

// Site-wide, language-correct defaults: `<html lang>`, the share card tags and
// the hreflang pair. Pages override the title, description and image through
// their own useLocalizedSeo/usePageSeo call, so every route — including ones
// that set nothing of their own — still renders in the reading language.
useLocalizedSeo();

useHead({
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: () => favicon.value || "/favicon.png",
    },
  ],
});
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage
        v-motion
        :initial="{ opacity: 0, x: 50 }"
        :enter="{ opacity: 1, x: 0 }"
        :leave="{ opacity: 0, x: -50 }"
      />
    </NuxtLayout>
  </div>
</template>

<style>
/* Target the button's active state */
.custom-button:active {
  background-color: transparent !important; /* Or set to a specific color */
  box-shadow: none !important;
  color: inherit !important;
  /* user--select: none; */
}

/* For browsers that use ::selection for this effect */
.custom-button::selection {
  background-color: transparent !important;
  color: inherit !important;
}
</style>
