<template>
  <div class="bg-[#FBFCFE]">
    <!-- MISSION & VALUES -->
    <AboutMissionValues :data="missionValuesData" />

    <div class="w-full h-px bg-gray-100"></div>

    <AboutVisionExperience v-if="founders.length" :items="founders" />

    <div class="w-full h-px bg-gray-100"></div>

    <!-- <AboutGlobalPartnersSection /> -->

    <AboutWitnessChange :data="witnessChangeData" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import AboutMissionValues from "~/components/about/AboutMissionValues.vue";
import AboutVisionExperience from "~/components/about/AboutVisionExperience.vue";
import AboutGlobalPartners from "~/components/about/AboutGlobalPartners.vue";
import AboutWitnessChange from "~/components/about/AboutWitnessChange.vue";

import type { MissionValuesData } from "~/components/about/AboutMissionValues.vue";
import type { GlobalPartnersData } from "~/components/about/AboutGlobalPartners.vue";
import type { WitnessChangeData, VideoItem } from "~/components/about/AboutWitnessChange.vue";
import { useVoicesStore, type VoiceApiItem } from "~/stores/voices";
import { useFounders } from "~/composables/useFounders";
import { useAboutContentStore } from "~/stores/aboutContent";
import { useLocalized } from "~/composables/useLocalized";

import { usePageSeo } from "~/composables/useLocalizedSeo";
const { localized } = useLocalized();

import missionImage from "~/assets/img/about/mission-values.png";

import ambitionGuru from "~/assets/img/about/partners/ambition-guru.svg";
import sociair from "~/assets/img/about/partners/sociair.svg";
import loremPixy from "~/assets/img/about/partners/lorem-pixy.svg";
import diamondCorp from "~/assets/img/about/partners/diamond-corp.svg";

const aboutContentStore = useAboutContentStore();
const copy = computed(() => aboutContentStore.content);

const missionValuesData = computed<MissionValuesData>(() => ({
  title: copy.value.mission.title,
  subtitle: copy.value.mission.subtitle,
  description: copy.value.mission.description,
  blockquote: copy.value.mission.blockquote,
  description2: copy.value.mission.description2,
  imageSrc: missionImage,
  imageAlt: copy.value.mission.imageAlt,
}));

const { founders } = await useFounders();



function extractYoutubeId(url?: string | null): string {
  if (!url) return "";
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return match?.[1] ?? "";
}

const voicesStore = useVoicesStore();

const witnessChangeData = computed<WitnessChangeData>(() => {
  const videos = voicesStore.voices
    .map((item: VoiceApiItem): VideoItem => ({
      id: String(item.id),
      title: localized(item, "student_name") || localized(item, "title"),
      youtubeId: extractYoutubeId(item.video_url),
      thumbnailUrl: item.image ?? undefined,
    }))
    .filter((video: VideoItem) => video.youtubeId);

  return {
    title: copy.value.witness.title,
    subtitle: copy.value.witness.subtitle,
    videos,
  };
});

onMounted(async () => {
  try {
    await voicesStore.getVoices(1, 8);
  } catch (err) {
    console.error("Failed to load voices:", err);
  }
});

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("about");
</script>
