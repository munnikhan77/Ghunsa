<template>
  <AboutVisionExperience
    v-if="founders.length"
    :items="founders"
    :header-title="copy.headerTitle"
  />
</template>

<script setup lang="ts">
import { computed } from "vue";
import AboutVisionExperience from "~/components/about/AboutVisionExperience.vue";
import { useFounders } from "~/composables/useFounders";
import { useHomeContentStore } from "~/stores/homeContent";

const { founders } = await useFounders();

const homeContentStore = useHomeContentStore();
const copy = computed(() => homeContentStore.content.founder);
</script>
