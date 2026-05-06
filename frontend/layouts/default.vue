<template>
  <div>
    <UiToaster />

    <div class="flex flex-col min-h-screen bg-white max-w-[100vw]">
      <header>
        <AppHeader />
      </header>

      <main class=" flex-grow">
        <slot />
      </main>

    <footer>
  <AppFooter />
</footer>
    </div>
  </div>
</template>

<script setup>
  import AppFooter from "@/components/layouts/AppFooter.vue";
  import AppHeader from "@/components/layouts/AppHeader.vue";
  import UiToaster from "~/components/UiToaster.vue";
</script>
