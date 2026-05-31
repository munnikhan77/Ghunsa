<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="pt-10 lg:pt-16 pb-16 lg:pb-24 web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px] flex flex-col gap-16 lg:gap-24">
      
      <div class="w-full h-[300px] sm:h-[400px] lg:h-[480px] rounded-[24px] lg:rounded-[32px] overflow-hidden shadow-sm">
        <img :src="project.image" alt="Project Banner" class="w-full h-full object-cover" />
      </div>

      <!-- Title + Quick Stats -->
      <div class="flex flex-col lg:flex-row gap-10 lg:gap-14 mt-2">

        <!-- Left: Title & Intro -->
        <div class="flex-1 flex flex-col gap-5">
          <!-- Project badge -->
          <div class="inline-flex items-center gap-2 self-start">
            <span class="bg-[#E8F6FD] text-[#2FA4D9] text-[12px] font-bold px-3 py-1 rounded-full tracking-wide uppercase">घुन्सा फाउन्डेसन</span>
            <span class="w-1.5 h-1.5 rounded-full bg-[#2FA4D9] opacity-50"></span>
            <span class="text-gray-400 text-[12px] font-medium">परियोजना</span>
          </div>

          <h1 class="text-[32px] sm:text-[38px] lg:text-[46px] font-extrabold text-gray-900 leading-[1.15] tracking-tight">
            {{ project.title }}
          </h1>

          <!-- Decorative rule -->
          <div class="w-14 h-1 rounded-full bg-gradient-to-r from-[#2FA4D9] to-[#BA3572]"></div>

          <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-[1.85]">
            {{ project.intro }}
          </p>
        </div>

        <!-- Right: Stats Card -->
        <div class="lg:w-[340px] shrink-0 self-start">
          <div class="bg-white rounded-[24px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.07)] border border-gray-100">

            <!-- Card Header -->
            <div class="bg-gradient-to-r from-[#2FA4D9] to-[#1A8BBF] px-6 py-5 flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p class="text-white/70 text-[11px] font-medium uppercase tracking-wider">परियोजनाको प्रभाव</p>
                <p class="text-white text-[15px] font-bold leading-tight">Quick Stats</p>
              </div>
            </div>

            <!-- Stats List -->
            <div class="px-6 py-4 flex flex-col divide-y divide-gray-50">
              <div
                v-for="(stat, i) in project.stats"
                :key="i"
                class="flex items-center justify-between py-3.5 group"
              >
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-[#E8F6FD] text-[#2FA4D9] text-[10px] font-bold flex items-center justify-center shrink-0">{{ i + 1 }}</span>
                  <span class="text-gray-500 text-[13px] font-medium">{{ stat.label }}</span>
                </div>
                <span class="text-[#2FA4D9] font-extrabold text-[14px] group-hover:scale-110 transition-transform">{{ stat.value }}</span>
              </div>
            </div>

            <!-- Quote -->
            <div class="mx-4 mb-4 bg-gradient-to-br from-[#FCECF3] to-[#fdf3f8] rounded-[16px] p-4 flex gap-3 items-start">
              <span class="text-[#BA3572] text-[28px] font-serif leading-none mt-[-4px]">"</span>
              <p class="text-[#BA3572] text-[12.5px] font-medium leading-relaxed italic">
                {{ project.quote }}
              </p>
            </div>

          </div>
        </div>
      </div>

      <div class="flex flex-col items-center">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Core Objectives</h2>
        <p class="text-gray-500 text-sm sm:text-base mb-12">{{ project.objectivesSubtitle }}</p>
        
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <EventStatCard 
            v-for="(obj, i) in project.objectives"
            :key="i"
            :title="obj.title"
            :description="obj.description"
          >
            <template #icon>
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" v-html="obj.iconPath" />
            </template>
          </EventStatCard>
        </div>
      </div>


    <div class="w-full bg-white py-16 lg:py-24">
      <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] max-w-[1100px]">
        <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-8">Moments of Impact</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <img :src="project1" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="project2" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          <img :src="project3" class="w-full h-[220px] sm:h-[260px] object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300" />
          
          <img :src="project1" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-2 hover:scale-[1.02] transition-transform duration-300" />
          <img :src="project2" class="w-full h-[220px] sm:h-[320px] object-cover rounded-[16px] sm:rounded-[24px] sm:col-span-1 hover:scale-[1.02] transition-transform duration-300" />
        </div>
      </div>
    </div>

    <div class="w-full bg-gradient-to-b from-white to-[#00628C66] py-20 px-4">
      <div class="max-w-[760px] mx-auto text-center flex flex-col items-center">
        <h2 class="text-[26px] sm:text-[32px] font-bold text-gray-900 mb-6">{{ project.nextTitle }}</h2>
        <p class="text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed mb-10">
          {{ project.nextDescription }}
        </p>
        
        <div class="flex flex-wrap justify-center gap-4">
          <div
            v-for="(tag, i) in project.nextTags"
            :key="i"
            class="bg-[#BA3572] hover:bg-[#a62b63] transition-colors cursor-default text-white text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-sm"
          >{{ tag }}</div>
        </div>
      </div>
    </div>

  </div>
</div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from '#imports';
import EventStatCard from "~/components/events/EventStatCard.vue";

import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";
import blog3 from "~/assets/img/blogs/blog3.png";
import blog4 from "~/assets/img/blogs/blog4.png";

import project1 from "~/assets/img/projects/project1.png";
import project2 from "~/assets/img/projects/project2.png";
import project3 from "~/assets/img/projects/image3.png";

const route = useRoute();

const allProjects = [
  {
    id: 1,
    title: 'SEE Project - 2080',
    image: project1,
    intro: 'घुन्सा फाउन्डेसनको SEE लक्षित पहिलो शैक्षिक अभियान — Ambition Guru सँगको सहकार्यमा नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क अनलाइन कक्षाहरू उपलब्ध गराइयो।',
    stats: [
      { label: 'परियोजना वर्ष', value: '२०८०' },
      { label: 'सहकार्य', value: 'Ambition Guru' },
      { label: 'माध्यम', value: 'अनलाइन' },
    ],
    quote: 'शिक्षाको पहुँच हरेक कुनासम्म पुर्याउन सकिन्छ।',
    objectivesSubtitle: 'SEE 2080 परियोजनाका मुख्य उद्देश्यहरू',
    objectives: [
      {
        title: 'निःशुल्क अनलाइन कक्षा',
        description: 'Ambition Guru सँगको सहकार्यमा नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क र गुणस्तरीय अनलाइन कक्षाहरू उपलब्ध गराइयो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>',
      },
      {
        title: 'शैक्षिक सामग्री',
        description: 'Live Class, Recorded Video, Note, ASK Guru र Test जस्ता विविध शैक्षिक सामग्रीहरू मार्फत विद्यार्थीहरूको सिकाइलाई सहज बनाइयो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>',
      },
      {
        title: 'समान शिक्षाको अवसर',
        description: 'भौगोलिक र आर्थिक बाधाहरूलाई हटाउँदै नेपालका हरेक कुनाका SEE विद्यार्थीहरूलाई समान शिक्षाको अवसर प्रदान गर्ने।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>',
      },
    ],
    nextTitle: "हाम्रो प्रतिबद्धता",
    nextDescription: 'SEE Project 2080 ले घुन्सा फाउन्डेसनको शैक्षिक अभियानको जग बसाल्यो। यस अभियानले नेपालका विभिन्न क्षेत्रका विद्यार्थीहरूलाई निःशुल्क शिक्षाको सुविधा प्रदान गर्दै शिक्षाको पहुँच विस्तार गर्न महत्त्वपूर्ण भूमिका खेल्यो। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यसरी नै विद्यार्थीहरूको उज्ज्वल भविष्यका लागि अथक प्रयास गरिरहनेछ।',
    nextTags: ['निःशुल्क कक्षा', 'अनलाइन शिक्षा', 'SEE तयारी'],
  },
  {
    id: 2,
    title: 'SEE Project - 2081',
    image: project2,
    intro: 'SEE Project 2081 घुन्सा फाउन्डेसनको एउटा महत्त्वाकांक्षी शैक्षिक अभियान थियो जसले नेपालभरका SEE विद्यार्थीहरूलाई निःशुल्क र गुणस्तरीय शिक्षा सामग्री उपलब्ध गराउने लक्ष्य राखेको थियो। 2080 सालको SEE नतिजामा आधाभन्दा बढी विद्यार्थीहरू NG (Non-Graded) भएका थिए। यस परिस्थितिपछि विद्यार्थीहरूलाई थप शैक्षिक सहयोग आवश्यक रहेको महसुस गर्दै घुन्सा फाउन्डेसनले Ambition Guru सँगको सहकार्यमा SEE लक्षित निःशुल्क अनलाइन कक्षाहरू सञ्चालन गरेको हो।',
    stats: [
      { label: 'कुल सहभागी विद्यार्थी', value: '१,९३,१२८' },
      { label: 'मेन्टर टोली', value: '१२०' },
      { label: 'कन्टेन्ट टोली', value: '१५+' },
      { label: 'शिक्षक टोली', value: '१५+' },
    ],
    quote: 'सही साझेदारी र समर्पित टोलीले शिक्षाको पहुँच हरेक कुनासम्म पुर्याउन सकिन्छ।',
    objectivesSubtitle: 'SEE 2081 परियोजनाका मुख्य उद्देश्यहरू',
    objectives: [
      {
        title: 'व्यापक विद्यार्थी पहुँच',
        description: 'नेपालभरका ७ प्रदेशका १,९३,१२८ विद्यार्थीहरूलाई निःशुल्क अनलाइन कक्षामा समावेश गरी शैक्षिक पहुँच विस्तार गरियो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path>',
      },
      {
        title: 'NTC निःशुल्क डेटा',
        description: 'नेपाल टेलिकम (NTC) सँगको सहकार्यमा आर्थिक रूपले विपन्न SEE विद्यार्थीहरूलाई निःशुल्क डेटा उपलब्ध गराई इन्टरनेट पहुँच सुनिश्चित गरियो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"></path>',
      },
      {
        title: 'गहन परीक्षा तयारी',
        description: 'Maha Revision र Brahmastra जस्ता विशेष पुनरावलोकन श्रृंखलाहरू मार्फत विद्यार्थीहरूको SEE परीक्षा तयारीलाई अन्तिम रूप दिइयो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>',
      },
    ],
    nextTitle: "हाम्रो प्रतिबद्धता",
    nextDescription: 'SEE Project 2081 ले यो सिद्ध गर्यो कि सही साझेदारी, समर्पित टोली र प्रविधिको प्रभावकारी उपयोगबाट शिक्षाको पहुँच हरेक कुनासम्म पुर्याउन सकिन्छ। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यसरी नै विद्यार्थीहरूको उज्ज्वल भविष्यका लागि अथक प्रयास गरिरहनेछ।',
    nextTags: ['🔥 Maha Revision', '⚡ Brahmastra', 'NTC सहकार्य'],
  },
  {
    id: 3,
    title: 'SEE Project - 2082',
    image: project3,
    intro: 'घुन्सा फाउन्डेसनले एम्बिशन गुरुसँगको सहकार्यमा SEE 2082 परियोजना सञ्चालन गर्यो — एउटा यस्तो अभियान जसले नेपालभरका SEE विद्यार्थीहरूलाई पूर्णतः निःशुल्क अनलाइन कक्षाहरू उपलब्ध गराई उनीहरूको शैक्षिक यात्रालाई सहज, प्रभावकारी र आत्मविश्वासपूर्ण बनाउने लक्ष्य राखेको थियो।',
    stats: [
      { label: 'कुल सहभागी विद्यार्थी', value: '१,५९,६५२' },
      { label: 'अंग्रेजी माध्यमका विद्यार्थी', value: '८०,८८२' },
      { label: 'नेपाली माध्यमका विद्यार्थी', value: '७८,७७०' },
      { label: 'भ्रमण गरिएका जिल्ला', value: '३३' },
      { label: 'भ्रमण गरिएका विद्यालय', value: '२३१+' },
      { label: 'प्रत्यक्ष सम्पर्कमा आएका विद्यार्थी', value: '१३,०००+' },
    ],
    quote: 'गुणस्तरीय शिक्षा हरेक विद्यार्थीको अधिकार हो — चाहे उनी जुनसुकै ठाउँमा बसुन्।',
    objectivesSubtitle: 'SEE 2082 परियोजनाका मुख्य उद्देश्यहरू',
    objectives: [
      {
        title: 'द्विभाषी अनलाइन कक्षा',
        description: 'अंग्रेजी र नेपाली दुवै माध्यममा ९ विषयहरूमा निःशुल्क कक्षाहरू सञ्चालन गरी १,५९,६५२ विद्यार्थीहरूलाई शैक्षिक पहुँच दिइयो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>',
      },
      {
        title: 'भौतिक विद्यालय भ्रमण',
        description: 'संस्थापकको नेतृत्वमा ३३ जिल्लाका २३१+ विद्यालयहरूमा भ्रमण गरी १३,०००+ विद्यार्थीहरूसँग प्रत्यक्ष संवाद गरियो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>',
      },
      {
        title: 'समग्र विकास सत्र',
        description: 'Motivation Session, Psychological Guidance र Career Guidance जस्ता सत्रहरूमार्फत विद्यार्थीहरूको समग्र व्यक्तित्व विकासमा सहयोग गरियो।',
        iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>',
      },
    ],
    nextTitle: "हाम्रो प्रतिबद्धता",
    nextDescription: 'SEE परीक्षा सम्पन्न भएपछि विद्यार्थीहरूलाई भर्चुअल बिदाइ कार्यक्रम सञ्चालन गरियो साथै परियोजनामा आबद्ध सम्पूर्ण सदस्यहरूलाई सम्मान समारोहमार्फत सम्मान गर्दै SEE Project 2082 को औपचारिक समापन गरियो। SEE Project 2082 घुन्सा फाउन्डेसनको त्यस विश्वासको जीवन्त प्रमाण हो कि गुणस्तरीय शिक्षा हरेक विद्यार्थीको अधिकार हो — चाहे उनी जुनसुकै ठाउँमा बसुन्, जुनसुकै परिस्थितिमा होऊन्। आगामी दिनहरूमा पनि घुन्सा फाउन्डेसन यसरी नै विद्यार्थीहरूको साथमा उभिँदै नेपालको शैक्षिक क्षेत्रमा सकारात्मक परिवर्तन ल्याउन प्रतिबद्ध छ।',
    nextTags: ['Mega Revision', 'Brahmastra', 'Motivation Session', 'भौतिक भ्रमण'],
  },
];


const project = computed(() => {
  const projectId = parseInt(route.params.id as string) || 1;
  return allProjects.find(p => p.id === projectId) ?? allProjects[0];
});
</script>
