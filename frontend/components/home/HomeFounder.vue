<template>
  <AboutVisionExperience :data="founderData" />
</template>

<script setup lang="ts">
import AboutVisionExperience from "~/components/about/AboutVisionExperience.vue";
import founderImage from "~/assets/img/about/Yangzom-sherpa.png";

const founderData = {
  headerTitle: "Know About Our Founder",
  headerSubtitle: "Through sustainable programs and community partnership, we're building a brighter future for the next generation",
  sectionTitle: "A vision from experience",
  quoteText: "घ्युन्सा फाउन्डेसन सुश्री याङ्जोम शेर्पाको नेतृत्वमा स्थापना गरिएको हो। नेपालका दुर्गम क्षेत्रमा हुर्किँदा उहाँले भोग्नुपरेका व्यक्तिगत अनुभवहरूबाट प्रेरित भएर यस संस्थाको सुरुवात गरिएको हो।\n\nउहाँले शिक्षा, उचित मार्गदर्शन तथा आधारभूत स्वास्थ्य सेवामा पहुँच नहुँदा विद्यार्थीहरूले सामना गर्ने कठिनाइहरू राम्ररी बुझ्नुभएको छ। यही अनुभव र बुझाइका आधारमा उहाँले ग्रामीण तथा पिछडिएका समुदायका विद्यार्थीहरूलाई सहयोग गर्ने उद्देश्यले घ्युन्सा फाउन्डेसनको स्थापना गर्नुभएको हो।",
  founderName: "Yangzom Sherpa",
  founderTitle: "Founder & Board Chair",
  founderLink: "#",
  imageSrc: founderImage,
};
</script>
