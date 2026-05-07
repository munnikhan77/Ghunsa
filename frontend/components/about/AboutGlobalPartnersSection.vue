<template>
  <AboutGlobalPartners :data="globalPartnersData" />
</template>

<script setup lang="ts">
import AboutGlobalPartners from "./AboutGlobalPartners.vue";

// Partner logos
import ambitionGuru from "~/assets/img/about/partners/ambition-guru.svg";
import sociair from "~/assets/img/about/partners/sociair.svg";
import loremPixy from "~/assets/img/about/partners/lorem-pixy.svg";
import diamondCorp from "~/assets/img/about/partners/diamond-corp.svg";

// Global Partners Data
const globalPartnersData = {
  title: "Our Global Partners",
  subtitle: "A Long description will be written here",
  partners: [
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    { name: "Sociair", logoSrc: sociair },
    { name: "Lorem Pixy", logoSrc: loremPixy },
    { name: "Diamond Corp", logoSrc: diamondCorp },
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    { name: "Sociair", logoSrc: sociair },
    { name: "Lorem Pixy", logoSrc: loremPixy },
  ],
};
</script>
