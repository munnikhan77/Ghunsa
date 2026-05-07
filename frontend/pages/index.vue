<template>
  <div class="bg-[#FBFCFE] relative">
    <!-- Hero section -->
    <HeroSection />
    <HomeBlogs />

    <HomeImpact />

    <HomeFounder />

    <PhotoshootsCarousel />

    <PhysicalVisit />

    <HomeEvents />

    <!-- Success Stories (Video Testimonials) -->
    <SuccessStories />

    <!-- Global Partners Section (Self-contained) -->
    <AboutGlobalPartnersSection />

    <!-- SocialMedia + ClientsCarousel grouped -->
    <div class="relative">
      <SocialMedia />

      <!-- Carousel sticks only while this parent is visible -->
      <div class="sticky bottom-0 z-0">
        <ClientsCarousel class="py-6" />
      </div>
    </div>

    <!-- Other sections -->
    <ReadyToSimplify />
    <PowerOfModule />
    <ManageSocials />
    <KnowSociair />
    <Inspire />
    <BusinessFromPocket />
    <ClockComponent />
    <WhatTheySay />
    <SociairSays />
    <FAQ />
    <GetStartedSection />
  </div>
</template>


<script setup lang="ts">
import HeroSection from "@/components/home/HeroSection.vue";
import HomeFounder from "~/components/home/HomeFounder.vue";
import PhotoshootsCarousel from "~/components/home/PhotoshootsCarousel.vue";
import PhysicalVisit from "~/components/home/PhysicalVisit.vue";
import HomeEvents from "~/components/home/HomeEvents.vue";
import HomeBlogs from "~/components/home/HomeBlogs.vue";
import HomeImpact from "~/components/home/HomeImpact.vue";
import SuccessStories from "~/components/home/SuccessStories.vue";
import AboutGlobalPartnersSection from "~/components/about/AboutGlobalPartnersSection.vue";
import SocialMedia from "~/components/home/animation/socialMedia.vue";
import ClientsCarousel from "~/components/home/ClientsCarousel.vue";
import ReadyToSimplify from "~/components/home/ReadyToSimplify.vue";
import PowerOfModule from "~/components/home/PowerOfModule.vue";
import ManageSocials from "~/components/home/ManageSocials.vue";
import KnowSociair from "~/components/home/KnowSociair.vue";
import Inspire from "~/components/home/Inspire.vue";
import BusinessFromPocket from "~/components/home/BusinessFromPocket.vue";
import ClockComponent from "~/components/clockAnimation/ClockComponent..vue";
import WhatTheySay from "~/components/home/WhatTheySay.vue";
import SociairSays from "~/components/home/SociairSays.vue";
import FAQ from "~/components/home/FAQ.vue";
import GetStartedSection from "~/components/GetStartedSection.vue";
</script>

