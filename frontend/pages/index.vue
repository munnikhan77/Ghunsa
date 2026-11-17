<template>
  <div class="bg-[#FBFCFE] relative">
    <!-- Hero section -->
    <HeroSection />
    
    <HomeBlogs />

    <HomeImpact />

    <HomeMapImpact />

    <HomeFounder />
    
    <HomeVoices />
    
    <!-- <HomeScholarship /> -->

    <HomeEvents />

    <!-- <PhotoshootsCarousel /> -->

    <!-- <AboutGlobalPartnersSection /> -->
    
    <PhysicalVisit />
  </div>
</template>

<script setup lang="ts">
import HeroSection from "@/components/home/HeroSection.vue";
import HomeFounder from "~/components/home/HomeFounder.vue";
import PhotoshootsCarousel from "~/components/home/PhotoshootsCarousel.vue";
import PhysicalVisit from "~/components/home/PhysicalVisit.vue";
import HomeEvents from "~/components/home/HomeEvents.vue";
import HomeScholarship from "~/components/home/HomeScholarship.vue";
import HomeBlogs from "~/components/home/HomeBlogs.vue";
import HomeImpact from "~/components/home/HomeImpact.vue";
import HomeMapImpact from "~/components/home/HomeMapImpact.vue";
import HomeVoices from "~/components/home/HomeVoices.vue";
import AboutGlobalPartnersSection from "~/components/about/AboutGlobalPartnersSection.vue";
import { usePageSeo } from "~/composables/useLocalizedSeo";

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("home");
</script>
