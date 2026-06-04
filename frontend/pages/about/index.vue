<template>
  <div class="bg-[#FBFCFE]">
    <!-- MISSION & VALUES -->
    <AboutMissionValues :data="missionValuesData" />

    <div class="w-full h-px bg-gray-100"></div>

    <AboutVisionExperience :data="visionExperienceData" />

    <div class="w-full h-px bg-gray-100"></div>

    <!-- <AboutGlobalPartnersSection /> -->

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
import founderImage from "~/assets/img/about/Yangzom.png";

import ambitionGuru from "~/assets/img/about/partners/ambition-guru.svg";
import sociair from "~/assets/img/about/partners/sociair.svg";
import loremPixy from "~/assets/img/about/partners/lorem-pixy.svg";
import diamondCorp from "~/assets/img/about/partners/diamond-corp.svg";

const missionValuesData: MissionValuesData = {
  title: "Our Mission & Values",
  subtitle: "A Long description will be written here",
  description:
    "घुन्सा फाउन्डेसन नेपालमा शिक्षा र स्वास्थ्य क्षेत्र सुधार गर्न काम गरिरहेको एक गैर नाफामूलक संस्था हो, विशेष गरी ग्रामीण तथा दुर्गम समुदायहरूमा यस संस्थाले SEE परीक्षा दिने विद्यार्थीहरूलाई लक्षित गर्दै निःशुल्क अनलाइन SEE कक्षा, शैक्षिक मार्गदर्शन तथा डिजिटल अध्ययन सामग्री उपलब्ध गराउँदै आएको छ।",
  blockquote:
    "यस फाउन्डेसनले स्थानीय सरकार, विद्यालय तथा समुदायहरूसँग सहकार्य गर्दै शिक्षा प्रणालीलाई सुदृढ बनाउने काम गरिरहेको छ। साथै, स्वास्थ्य सचेतना तथा आधारभूत स्वास्थ्य सहयोग कार्यक्रममार्फत सेवाबाट वञ्चित परिवारहरूसम्म आवश्यक स्वास्थ्य सेवा पुर्‍याउने प्रयास पनि गर्दै आएको छ।",
  description2:
    "यस संस्थाको मुख्य उद्देश्य सबैका लागि गुणस्तरीय शिक्षा र आधारभूत स्वास्थ्य सेवा पहुँचयोग्य बनाउनु हो।",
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


const witnessChangeData: WitnessChangeData = {
  title: "Witness the change",
  subtitle: "A Long description will be written here",
  videos: [
    {
      id: "1",
      title: "Empowering way access in rural Nepal",
      youtubeId: "0tsyCc5862Q",
    },
    {
      id: "2",
      title: "Elephant Dream",
      youtubeId: "bZpNfp7CIlQ",
    },
    {
      id: "3",
      title: "Google I/O Keynote",
      youtubeId: "IPaOxXp4eBA",
    },
  ],
};
</script>
