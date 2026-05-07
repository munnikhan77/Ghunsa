<template>
  <AboutGlobalPartners :data="globalPartnersData" />
</template>

<script setup lang="ts">
import AboutGlobalPartners from "./AboutGlobalPartners.vue";

// Partner logos matching the design exactly
import ambitionGuru from "~/assets/img/about/partners/ambition-guru.png";
import sociair from "~/assets/img/about/partners/sociair.png";
import loremIpsum from "~/assets/img/about/partners/lorem-ipsum.png";

// Global Partners Data configured to match the screenshot logos exactly
const globalPartnersData = {
  title: "Our Global Partners",
  subtitle: "A Long description will be written here",
  partners: [
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    { name: "Sociair", logoSrc: sociair },
    { name: "Lorem Ipsum", logoSrc: loremIpsum },
  ],
};
</script>
