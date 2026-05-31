<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="pt-10 lg:pt-16 pb-16 lg:pb-24 web-container mx-auto flex flex-col gap-16 lg:gap-20">

      <!-- Banner Image -->
      <div class="w-full h-[300px] sm:h-[400px] lg:h-[480px] rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-sm">
        <img :src="project.image" alt="Project Banner" class="w-full h-full object-cover" />
      </div>

      <!-- Title + Quick Stats -->
      <div class="flex flex-col lg:flex-row gap-10">
        <div class="flex-1 flex flex-col gap-6">
          <h1 class="text-[28px] sm:text-[34px] lg:text-[40px] font-bold text-gray-900 leading-[1.2]">
            {{ project.title }}
          </h1>
          <div class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed flex flex-col gap-5 mt-2">
            <p>{{ project.intro }}</p>
          </div>
        </div>

        <!-- Quick Stats Card -->
        <div class="lg:w-[340px] bg-white rounded-[24px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col gap-4 self-start">
          <h3 class="text-[17px] font-bold text-gray-900 mb-2">परियोजनाको प्रभाव</h3>
          <div
            v-for="(stat, index) in project.stats"
            :key="index"
            :class="['flex items-center justify-between pb-4', index < project.stats.length - 1 ? 'border-b border-gray-100' : '']"
          >
            <span class="text-gray-500 font-medium text-[14px]">{{ stat.label }}</span>
            <span class="text-[#2FA4D9] font-bold text-[14px]">{{ stat.value }}</span>
          </div>
        </div>
      </div>

      <!-- Province Table (if present) -->
      <div v-if="project.provinces && project.provinces.length" class="bg-white rounded-[24px] p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <h2 class="text-[22px] font-bold text-gray-900 mb-6">प्रदेशअनुसार विद्यार्थी सहभागिता</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-gray-200">
                <th class="text-left pb-3 text-gray-500 font-semibold">प्रदेश</th>
                <th class="text-right pb-3 text-gray-500 font-semibold">विद्यार्थी संख्या</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(province, i) in project.provinces"
                :key="i"
                class="border-b border-gray-50 hover:bg-[#F0F9FF] transition-colors"
              >
                <td class="py-3 text-gray-800 font-medium">{{ province.name }}</td>
                <td class="py-3 text-right text-[#2FA4D9] font-bold">{{ province.count }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Educational Materials -->
      <div v-if="project.materials && project.materials.length">
        <h2 class="text-[22px] font-bold text-gray-900 mb-6">शैक्षिक सामग्री तथा सुविधाहरू</h2>
        <p class="text-[#5C6A7C] text-[15px] mb-6">विद्यार्थीहरूको सिकाइलाई सहज र प्रभावकारी बनाउन निम्न सामग्रीहरू उपलब्ध गराइयो —</p>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="(item, i) in project.materials"
            :key="i"
            class="bg-[#EEF8FD] text-[#2FA4D9] text-[13px] font-semibold px-5 py-2.5 rounded-full border border-[#2FA4D9]/20"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- Subjects (2082 only) -->
      <div v-if="project.subjects && project.subjects.length">
        <h2 class="text-[22px] font-bold text-gray-900 mb-4">विषयहरू</h2>
        <p class="text-[#5C6A7C] text-[15px] mb-6">अंग्रेजी र नेपाली दुवै माध्यममा निम्न विषयहरूमा कक्षाहरू सञ्चालन गरिएको थियो —</p>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="(subject, i) in project.subjects"
            :key="i"
            class="bg-[#F0FDF4] text-[#16A34A] text-[13px] font-semibold px-5 py-2.5 rounded-full border border-[#16A34A]/20"
          >
            {{ subject }}
          </span>
        </div>
      </div>

      <!-- Special Initiatives (2081) -->
      <div v-if="project.specialInitiatives">
        <h2 class="text-[22px] font-bold text-gray-900 mb-4">विशेष सहकार्य तथा पहलहरू</h2>
        <p class="text-[#5C6A7C] text-[15px] leading-relaxed">{{ project.specialInitiatives }}</p>
      </div>

      <!-- Exam Prep Series -->
      <div v-if="project.examSeries && project.examSeries.length">
        <h2 class="text-[22px] font-bold text-gray-900 mb-4">परीक्षा तयारी श्रृंखला</h2>
        <p class="text-[#5C6A7C] text-[15px] mb-6">{{ project.examSeriesIntro }}</p>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="(item, i) in project.examSeries"
            :key="i"
            class="bg-[#FFF7ED] text-[#EA580C] text-[13px] font-semibold px-5 py-2.5 rounded-full border border-[#EA580C]/20"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- Beyond Academics (2082 only) -->
      <div v-if="project.beyondAcademics && project.beyondAcademics.length">
        <h2 class="text-[22px] font-bold text-gray-900 mb-4">पाठ्यक्रमभन्दा परे — समग्र विकास सत्रहरू</h2>
        <p class="text-[#5C6A7C] text-[15px] mb-6">शैक्षिक सामग्रीका अतिरिक्त, विद्यार्थीहरूको समग्र व्यक्तित्व विकासका लागि विशेष सत्रहरू पनि आयोजना गरियो —</p>
        <div class="flex flex-wrap gap-3">
          <span
            v-for="(item, i) in project.beyondAcademics"
            :key="i"
            class="bg-[#FDF4FF] text-[#9333EA] text-[13px] font-semibold px-5 py-2.5 rounded-full border border-[#9333EA]/20"
          >
            {{ item }}
          </span>
        </div>
      </div>

      <!-- Our Commitment -->
      <div class="w-full bg-gradient-to-b from-white to-[#00628C22] rounded-[24px] py-12 px-8 lg:px-16 text-center flex flex-col items-center gap-6">
        <h2 class="text-[24px] sm:text-[28px] font-bold text-gray-900">हाम्रो प्रतिबद्धता</h2>
        <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[720px]">
          {{ project.commitment }}
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from '#imports';

import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";
import blog3 from "~/assets/img/blogs/blog3.png";

const allProjects = [
  {
    id: 1,
    title: 'SEE Project - 2080',
    image: blog1,
    intro: 'घुन्सा फाउन्डेसनले SEE 2080 का विद्यार्थीहरूलाई निःशुल्क र गुणस्तरीय शिक्षा सामग्री उपलब्ध गराउने लक्ष्यका साथ यस परियोजनाको सुरुवात गरेको थियो। यो घुन्सा फाउन्डेसनको SEE लक्षित पहिलो शैक्षिक अभियान थियो जसले नेपालभरका विद्यार्थीहरूलाई अनलाइन माध्यमबाट शिक्षाको पहुँच दिलाउने प्रयास गर्यो।',
    stats: [
      { label: 'परियोजना वर्ष', value: '२०८०' },
      { label: 'सहकार्य', value: 'Ambition Guru' },
      { label: 'माध्यम', value: 'अनलाइन' },
    ],
    provinces: [],
    materials: ['Live Class', 'Recorded Video', 'Note', 'ASK Guru', 'Test'],
    subjects: [],
    specialInitiatives: null,
    examSeries: [],
    examSeriesIntro: '',
    beyondAcademics: [],
    commitment: 'SEE Project 2080 ले घुन्सा फाउन्डेसनको शैक्षिक अभियानको जग बसाल्यो। यस अभियानले नेपालका विभिन्न क्षेत्रका विद्यार्थीहरूलाई निःशुल्क शिक्षाको सुविधा प्रदान गर्दै शिक्षाको पहुँच विस्तार गर्न महत्त्वपूर्ण भूमिका खेल्यो। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यसरी नै विद्यार्थीहरूको उज्ज्वल भविष्यका लागि अथक प्रयास गरिरहनेछ।',
  },
  {
    id: 2,
    title: 'SEE Project - 2081',
    image: blog2,
    intro: 'SEE Project 2081 घुन्सा फाउन्डेसनको एउटा महत्त्वाकांक्षी शैक्षिक अभियान थियो जसले नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क र गुणस्तरीय शिक्षा सामग्री उपलब्ध गराउने लक्ष्य राखेको थियो। 2080 सालको SEE नतिजामा आधाभन्दा बढी विद्यार्थीहरू NG (Non-Graded) भएका थिए। यस परिस्थितिपछि विद्यार्थीहरूलाई थप शैक्षिक सहयोग आवश्यक रहेको महसुस गर्दै घुन्सा फाउन्डेसनले Ambition Guru सँगको सहकार्यमा SEE लक्षित निःशुल्क अनलाइन कक्षाहरू सञ्चालन गरेको हो।',
    stats: [
      { label: 'कुल सहभागी विद्यार्थी', value: '१,९३,१२८' },
      { label: 'मेन्टर टोली', value: '१२०' },
      { label: 'कन्टेन्ट टोली', value: '१५+' },
      { label: 'शिक्षक टोली', value: '१५+' },
    ],
    provinces: [
      { name: 'बागमती', count: '३८,३५५' },
      { name: 'लुम्बिनी', count: '२६,८५५' },
      { name: 'कोशी', count: '२५,५३०' },
      { name: 'सुदूरपश्चिम', count: '१७,७२३' },
      { name: 'गण्डकी', count: '१६,६३४' },
      { name: 'मधेश', count: '१४,६१३' },
      { name: 'कर्णाली', count: '६,९७२' },
    ],
    materials: ['Live Class', 'Recorded Video', 'Note', 'ASK Guru', 'Test'],
    subjects: [],
    specialInitiatives: 'नेपाल टेलिकम (NTC) सँगको सहकार्यमा आर्थिक रूपले विपन्न SEE विद्यार्थीहरूलाई निःशुल्क डेटा उपलब्ध गराइयो, जसले इन्टरनेट पहुँच नभएका विद्यार्थीहरूलाई पनि अनलाइन कक्षाहरूमा सहभागी हुन सम्भव बनायो। यसका अतिरिक्त, राजनीतिक व्यक्तित्वहरूसँग पनि समन्वय गरी उनीहरूको क्षेत्रका SEE विद्यार्थीहरूलाई यस परियोजनामा समावेश गर्ने प्रयास गरियो।',
    examSeries: ['🔥 Maha Revision', '⚡ Brahmastra'],
    examSeriesIntro: 'SEE परीक्षा नजिकिँदै जाँदा विद्यार्थीहरूको तयारीलाई अन्तिम रूप दिन विशेष गहन पुनरावलोकन कार्यक्रमहरू सञ्चालन गरिएको थियो —',
    beyondAcademics: [],
    commitment: 'SEE Project 2081 ले यो सिद्ध गर्यो कि सही साझेदारी, समर्पित टोली र प्रविधिको प्रभावकारी उपयोगबाट शिक्षाको पहुँच हरेक कुनासम्म पुर्याउन सकिन्छ। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यसरी नै विद्यार्थीहरूको उज्ज्वल भविष्यका लागि अथक प्रयास गरिरहनेछ।',
  },
  {
    id: 3,
    title: 'SEE Project - 2082',
    image: blog3,
    intro: 'घुन्सा फाउन्डेसनले एम्बिशन गुरुसँगको सहकार्यमा SEE 2082 परियोजना सञ्चालन गर्यो — एउटा यस्तो अभियान जसले नेपालभरका SEE विद्यार्थीहरूलाई पूर्णतः निःशुल्क अनलाइन कक्षाहरू उपलब्ध गराई उनीहरूको शैक्षिक यात्रालाई सहज, प्रभावकारी र आत्मविश्वासपूर्ण बनाउने लक्ष्य राखेको थियो।',
    stats: [
      { label: 'कुल सहभागी विद्यार्थी', value: '१,५९,६५२' },
      { label: 'अंग्रेजी माध्यमका विद्यार्थी', value: '८०,८८२' },
      { label: 'नेपाली माध्यमका विद्यार्थी', value: '७८,७७०' },
      { label: 'भ्रमण गरिएका जिल्ला', value: '३३' },
      { label: 'भ्रमण गरिएका विद्यालय', value: '२३१+' },
      { label: 'प्रत्यक्ष सम्पर्कमा आएका विद्यार्थी', value: '१३,०००+' },
    ],
    provinces: [],
    materials: ['दैनिक लाइभ कक्षाहरू', 'रेकर्ड गरिएका भिडियोहरू', 'हस्तलिखित नोटहरू', 'विषयगत परीक्षा', 'ASK Guru', 'Discussion Form'],
    subjects: ['C. Math', 'O. Math', 'विज्ञान', 'सामाजिक', 'अंग्रेजी', 'नेपाली', 'लेखा', 'अर्थशास्त्र', 'कम्प्युटर'],
    specialInitiatives: 'अनलाइन कक्षाहरूका साथसाथै, घुन्सा फाउन्डेसनकी संस्थापकको नेतृत्वमा वर्ष २०८२ मा नेपालका ३३ जिल्लाहरूमा भौतिक भ्रमण कार्यक्रम सञ्चालन गरियो। यस क्रममा २३१ भन्दा बढी विद्यालयहरूमा पुगी १३,००० भन्दा बढी विद्यार्थीहरूसँग प्रत्यक्ष संवाद गरियो। संस्थापकद्वारा प्रेरणा सत्र सञ्चालन गर्नुका साथै विद्यार्थीहरूलाई निःशुल्क अनलाइन कक्षाहरूबारे जानकारी दिइयो र एपको प्रयोग कसरी गर्ने भन्ने बारेमा व्यावहारिक मार्गदर्शन प्रदान गरियो।',
    examSeries: ['Mega Revision', 'One Short Preparation', 'Model Set Mastery', 'Maha Revision', 'Brahmastra', 'Confidence Booster', 'Rapid Fire'],
    examSeriesIntro: 'SEE परीक्षाको तयारीलाई थप सुदृढ बनाउन एक संरचित र गहन पुनरावलोकन कार्यक्रम सञ्चालन गरियो —',
    beyondAcademics: ['Motivation Session', 'Experience Sharing', 'Psychological Guidance', 'Success Story & Career Guidance', 'Exam Guidance Session', 'Poetry & Expression Session'],
    commitment: 'SEE परीक्षा सम्पन्न भएपछि विद्यार्थीहरूलाई भर्चुअल बिदाइ कार्यक्रम सञ्चालन गरियो साथै परियोजनामा आबद्ध सम्पूर्ण सदस्यहरूलाई सम्मान समारोहमार्फत सम्मान गर्दै SEE Project 2082 को औपचारिक समापन गरियो। SEE Project 2082 घुन्सा फाउन्डेसनको त्यस विश्वासको जीवन्त प्रमाण हो कि गुणस्तरीय शिक्षा हरेक विद्यार्थीको अधिकार हो — चाहे उनी जुनसुकै ठाउँमा बसुन्, जुनसुकै परिस्थितिमा होऊन्।',
  },
];

const route = useRoute();

const project = computed(() => {
  const id = parseInt(route.params.id as string) || 1;
  return allProjects.find(p => p.id === id) ?? allProjects[0];
});
</script>
