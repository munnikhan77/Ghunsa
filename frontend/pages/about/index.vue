<template>
  <div class="bg-[#FBFCFE]">
    <!-- MISSION & VALUES -->
    <AboutMissionValues :data="missionValuesData" />

    <div class="w-full h-px bg-gray-100"></div>

    <AboutVisionExperience :data="visionExperienceData" />

    <div class="w-full h-px bg-gray-100"></div>

    <AboutGlobalPartners :data="globalPartnersData" />

    <AboutWitnessChange :data="witnessChangeData" />
  </div>
</template>

<script setup lang="ts">
import AboutMissionValues from "~/components/about/AboutMissionValues.vue";
import AboutVisionExperience from "~/components/about/AboutVisionExperience.vue";
import AboutGlobalPartners from "~/components/about/AboutGlobalPartners.vue";
import AboutWitnessChange from "~/components/about/AboutWitnessChange.vue";

import type { MissionValuesData } from "~/components/about/AboutMissionValues.vue";
import type { VisionExperienceData } from "~/components/about/AboutVisionExperience.vue";
import type { GlobalPartnersData } from "~/components/about/AboutGlobalPartners.vue";
import type { WitnessChangeData } from "~/components/about/AboutWitnessChange.vue";

import missionImage from "~/assets/img/about/mission-values.png";
import founderImage from "~/assets/img/about/Yangzom-sherpa.png";

import ambitionGuru from "~/assets/img/about/partners/ambition-guru.svg";
import sociair from "~/assets/img/about/partners/sociair.svg";
import loremPixy from "~/assets/img/about/partners/lorem-pixy.svg";
import diamondCorp from "~/assets/img/about/partners/diamond-corp.svg";

const missionValuesData: MissionValuesData = {
  title: "Our Mission & Values",
  subtitle: "A Long description will be written here",
  description:
    "We treat every donation, whether it's a single coin in a collection jar or a seven-figure grant, with the same rigorous care. Detailed impact reports, quarterly independent audits, and real-time project dashboards allow supporters to trace each dollar from receipt to result.",
  blockquote:
    "By publishing success metrics and setbacks side-by-side, we make room for honest dialogue, faster course-corrections, and deeper trust between our team, our partners, and the communities we serve.",
  description2:
    "We also forge cross-border partnerships, pairing NGOs with small businesses, universities, and faith groups, because diverse expertise sparks innovation and ensures that our programs respect cultural context while scaling effectively.",
  imageSrc: missionImage,
  imageAlt: "Community engagement in rural Nepal",
};

const visionExperienceData: VisionExperienceData = {
  sectionTitle: "A vision from experience",
  quoteText:
    "Ghunsa Foundation was established under the leadership of Ms. Yangzom Sherpa. The organization was inspired by her personal experiences growing up in remote areas of Nepal. She deeply understands the challenges students face due to the lack of access to education, proper guidance, and basic healthcare services. Based on these experiences and insights, she founded the Ghunsa Foundation with the goal of supporting students from rural and underprivileged communities.",
  founderName: "Yangzom Sherpa",
  founderTitle: "Founder & Board Chair",
  founderLink: "#",
  imageSrc: founderImage,
};

const globalPartnersData: GlobalPartnersData = {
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

const witnessChangeData: WitnessChangeData = {
  title: "Witness the change",
  subtitle: "A Long description will be written here",
  videos: [
    {
      id: "1",
      title: "Empowering way access in rural Nepal",
      youtubeId: "R6MlUcmOul8",
    },
    {
      id: "2",
      title: "Elephant Dream",
      youtubeId: "R6MlUcmOul8",
    },
    {
      id: "3",
      title: "Google I/O Keynote",
      youtubeId: "lyRPyRKHO8M",
    },
  ],
};
</script>
