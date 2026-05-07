<template>
  <AboutGlobalPartners :data="globalPartnersData" />
</template>

<script setup lang="ts">
import AboutGlobalPartners from "./AboutGlobalPartners.vue";

import ambitionGuru from "~/assets/img/about/partners/ambition-guru.png";
import sociair from "~/assets/img/about/partners/sociair.png";
import loremIpsum from "~/assets/img/about/partners/lorem-ipsum.png";

const globalPartnersData = {
  title: "Our Global Partners",
  subtitle: "A Long description will be written here",
  partners: [
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    { name: "Sociair", logoSrc: sociair },
    { name: "Lorem Ipsum", logoSrc: loremIpsum },
    { name: "Ambition Guru", logoSrc: ambitionGuru },
    { name: "Sociair", logoSrc: sociair },
    { name: "Lorem Ipsum", logoSrc: loremIpsum },
    { name: "Ambition Guru", logoSrc: ambitionGuru },
  ],
};
</script>
