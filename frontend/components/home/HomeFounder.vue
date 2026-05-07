<template>
  <AboutVisionExperience :data="founderData" />
</template>

<script setup lang="ts">
import AboutVisionExperience from "~/components/about/AboutVisionExperience.vue";
import founderImage from "~/assets/img/about/founder-portrait.png";

const founderData = {
  headerTitle: "Know About Our Founder",
  headerSubtitle: "Through sustainable programs and community partnership, we're building a brighter future for the next generation",
  sectionTitle: "A vision from experience",
  quoteText: "Ghunsa Foundation was established under the leadership of Ms. Yangzom Sherpa. The organization was inspired by her personal experiences growing up in remote areas of Nepal. She deeply understands the challenges students face due to the lack of access to education, proper guidance, and basic healthcare services. Based on these experiences and insights, she founded the Ghunsa Foundation with the goal of supporting students from rural and underprivileged communities.",
  founderName: "Yangzom Sherpa",
  founderTitle: "Founder & Board Chair",
  founderLink: "#",
  imageSrc: founderImage,
};
</script>
