<template>
  <div class="bg-[#FAFAFA] min-h-screen">
    <div class="web-container mx-auto max-w-[1100px]">

      <!-- Not found -->
      <div v-if="!event" class="flex flex-col items-center justify-center py-32 text-center">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">कार्यक्रम फेला परेन</h1>
        <p class="text-neutral-500 mb-8">यो कार्यक्रम उपलब्ध छैन।</p>
        <NuxtLink to="/events" class="px-6 py-3 bg-[#2FA4D9] text-white rounded-full font-semibold hover:bg-[#258ab8] transition-colors">
          सबै कार्यक्रमहरू हेर्नुहोस्
        </NuxtLink>
      </div>

      <template v-else>
        <!-- Hero Section -->
        <div class="relative w-full h-[350px] sm:h-[450px] lg:h-[520px] overflow-hidden">
          <img :src="event.heroImage" :alt="event.title" class="w-full h-full object-contain" />

          <div class="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 bg-white/85 backdrop-blur-md p-6 sm:p-8 rounded-[20px] max-w-[90%] sm:max-w-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <h1 class="text-xl sm:text-2xl lg:text-[28px] font-bold text-gray-900 leading-tight mb-5">
              {{ event.title }}
            </h1>
            <div class="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] font-semibold text-[#5C6A7C]">
              <div class="flex items-center gap-2">
                <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                {{ event.date }}
              </div>
              <div class="flex items-center gap-2">
                <svg class="text-[#BA3572] w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                काठमाडौँ, नेपाल
              </div>
            </div>
          </div>
        </div>

        <!-- About This Event -->
        <div class="mt-14 sm:mt-16 flex flex-col gap-6 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
          <div>
            <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-2">यस कार्यक्रमबारे</h2>
            <div class="w-25 h-1 bg-[#BA3572] rounded-full mb-6"></div>
            <p v-for="(para, i) in event.paragraphs" :key="i" :class="{ 'mt-4': i > 0 }">
              {{ para }}
            </p>
          </div>

          <blockquote class="border-l-[3px] border-[#2FA4D9] pl-6 py-2 my-2">
            <p class="text-[#2FA4D9] font-semibold text-[17px] sm:text-[18px] leading-relaxed">
              "{{ event.quote }}"
            </p>
          </blockquote>
        </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-12 max-w-[880px]">
        <EventStatCard 
          title="१२०+ विद्यार्थीहरू"
          description="दिगो सिकाइ वातावरण सिर्जना गर्न प्रगतिशील शिक्षण विधि र डिजिटल प्रविधि मार्फत ८ स्थानीय शिक्षकहरूलाई तालिम प्रदान।"
        >
          <template #icon>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
          </template>
        </EventStatCard>

        <EventStatCard 
          title="शिक्षकहरूको सहयोग"
          description="दिगो सिकाइ वातावरण सिर्जना गर्न प्रगतिशील शिक्षण विधि र डिजिटल प्रविधि मार्फत ८ स्थानीय शिक्षकहरूलाई तालिम प्रदान।"
        >
          <template #icon>
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
          </template>
        </EventStatCard>
      </div>

        <!-- Local Impact -->
        <div class="mt-14 sm:mt-16 text-[#5C6A7C] text-[15px] sm:text-[16px] leading-relaxed max-w-[880px]">
          <h2 class="text-[22px] sm:text-[24px] font-bold text-gray-900 uppercase tracking-wide mb-5">स्थानीय प्रभाव</h2>
          <p>{{ event.impact }}</p>
        </div>

        <!-- Moments Of Impact Grid -->
        <div class="mt-14 sm:mt-16 max-w-[1000px] pb-20">
          <h2 class="text-[26px] sm:text-[30px] font-bold text-gray-900 mb-8">प्रभावका पलहरू</h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <img
              v-for="(img, i) in event.gallery"
              :key="i"
              :src="img"
              alt="Event moment"
              class="w-full object-cover rounded-[16px] sm:rounded-[24px] hover:scale-[1.02] transition-transform duration-300"
              :class="[
                i === 3 ? 'sm:col-span-2 h-[220px] sm:h-[320px]' :
                i === 4 || i === 5 ? 'h-[220px] sm:h-[320px]' :
                'h-[220px] sm:h-[260px]'
              ]"
            />
          </div>
        </div>
      </template>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from '#imports';

import event1 from "~/assets/img/events/event1.png";
import event2 from "~/assets/img/events/event2.png";
import event3 from "~/assets/img/events/event3.png";
import event4 from "~/assets/img/events/event4.png";
import event5 from "~/assets/img/events/event5.png";
import event6 from "~/assets/img/events/event6.png";
import event7 from "~/assets/img/events/event7.png";
import event9 from "~/assets/img/events/event9.png";
import event10 from "~/assets/img/events/event10.jpg";
import event11 from "~/assets/img/events/event11.png";
import image8 from "~/assets/img/events/image8.png";
import EventStatCard from '~/components/events/EventStatCard.vue';

const route = useRoute();
const id = Number(route.params.id);

interface EventDetail {
  id: number;
  title: string;
  date: string;
  heroImage: string;
  gallery: string[];
  paragraphs: string[];
  quote: string;
  impact: string;
}

const allEvents: EventDetail[] = [
  {
    id: 1,
    title: "घुन्सा फाउन्डेसनद्वारा SEE दिएका विद्यार्थीहरूका लागि स्वास्थ्य शिविर सम्पन्न",
    date: "२०८२",
    heroImage: event1,
    gallery: [event1, event2, event3, event4],
    paragraphs: [
      "घुन्सा फाउन्डेसनले हालै एसईई परीक्षा उत्तीर्ण विद्यार्थीहरूका लागि एक विशेष स्वास्थ्य जागरण शिविरको आयोजना गर्यो। यस कार्यक्रमको मुख्य उद्देश्य विद्यार्थीहरूमा प्राथमिक स्वास्थ्य सेवाप्रति चेतना जगाउनु र स्वस्थ जीवनशैली अपनाउन प्रोत्साहित गर्नु थियो।",
      "शिविरको क्रममा हाम्रो अनुभवी स्वास्थ्यकर्मी टोलीले विद्यार्थीहरूको आँखाको स्वास्थ्य परीक्षण गर्यो र थप चिकित्सा सहयोगको आवश्यकता भएका विद्यार्थीहरूको पहिचान गरियो। साथै, उचित सरसफाइ र स्वस्थ बानीहरूद्वारा आँखाको हेरचाह कसरी गर्ने भन्ने बारेमा व्यावहारिक मार्गदर्शन प्रदान गरियो।",
      "कार्यक्रममा विद्यार्थीहरूलाई नियमित स्वास्थ्य जाँचको महत्त्व, व्यक्तिगत सरसफाइ र आधारभूत रोग निवारण उपायहरूका बारेमा पनि जानकारी दिइयो। शिविरमा उत्साहका साथ सहभागी भएका विद्यार्थीहरूले बालकालैदेखि नै स्वास्थ्यप्रति सचेत रहनु उज्ज्वल भविष्यको आधार हो भन्ने कुरा आत्मसात गरे।",
      "शिविरस्थलमा खानेपानी, हात सफा गर्ने स्यानिटाइजर लगायतका आवश्यक सामग्रीहरूको व्यवस्था गरिएको थियो। हाम्रो टोलीले प्रत्येक विद्यार्थीलाई व्यक्तिगत रूपमा समय दिँदै उनीहरूका स्वास्थ्य सम्बन्धी जिज्ञासाहरूको उत्तर दियो।",
    ],
    quote: "बालकालैदेखि नै स्वास्थ्यप्रति सचेत रहनु उज्ज्वल भविष्यको आधार हो।",
    impact: "यो कार्यक्रम अत्यन्त सफल रह्यो र विद्यार्थीहरूले यसबाट निकै लाभ उठाए। घुन्सा फाउन्डेसन भविष्यमा पनि यस्ता थप जागरण कार्यक्रमहरू सञ्चालन गरी समुदायको स्वास्थ्य तथा कल्याणमा निरन्तर योगदान पुर्याउने प्रतिबद्धता व्यक्त गर्दछ।",
  },
  {
    id: 2,
    title: "घुन्सा फाउन्डेसनद्वारा विद्यार्थीहरूका लागि Career Counselling सम्पन्न",
    date: "२०८२",
    heroImage: event5,
    gallery: [event6, event7],
    paragraphs: [
      "घुन्सा फाउन्डेसनले हालै एसईई परीक्षा दिएका विद्यार्थीहरूको भविष्य निर्माणमा सहयोग पुर्याउने उद्देश्यले विशेष क्यारियर परामर्श सत्रको आयोजना गर्यो। यस सत्रमा विद्यार्थीहरूलाई आफ्नो रुचि र लक्ष्यका आधारमा सही विषय छनोट गर्न कसरी निर्णय लिने भन्ने बारेमा व्यावहारिक मार्गदर्शन प्रदान गरियो।",
      "कार्यक्रममा विभिन्न पेशाका अनुभवी विशेषज्ञहरूलाई आमन्त्रित गरिएको थियो — जसमा नर्स, अभिनेता, चिकित्सक, चार्टर्ड एकाउन्टेन्ट, कानुनविद् लगायत थुप्रै क्षेत्रका अग्रज व्यक्तित्वहरू सम्मिलित थिए। उहाँहरूले कक्षा १० पछि के पढ्न सकिन्छ, कुन-कुन क्यारियर मार्गहरू उपलब्ध छन्, र छात्रवृत्तिका लागि कसरी आवेदन दिन सकिन्छ भन्ने विषयमा आफ्नै अनुभवका आधारमा विद्यार्थीहरूलाई जानकारी दिनुभयो।",
      "यसका अतिरिक्त, नेपाल र विदेशमा उपलब्ध विभिन्न कलेज तथा शैक्षिक अवसरहरूबारे पनि विस्तृत जानकारी साझा गरियो। विद्यार्थीहरूलाई आफ्नो सामर्थ्य र क्षमता पहिचान गर्न, उपयुक्त अध्ययन विकल्पहरू खोज्न र आफ्नो भविष्यका बारेमा सुसूचित निर्णय लिन यस सत्रले महत्त्वपूर्ण भूमिका खेल्यो।",
    ],
    quote: "आफ्नो सपनाको क्यारियर रोज्नु भनेको आफ्नो शक्ति र जोश पहिचान गर्नु हो।",
    impact: "विद्यार्थीहरूले विभिन्न क्षेत्रका विज्ञहरूसँग प्रत्यक्ष संवाद गर्ने अवसर पाएकाले यो सत्र अत्यन्त प्रभावकारी र उत्साहजनक रह्यो। घुन्सा फाउन्डेसन आगामी दिनहरूमा पनि यस्ता परामर्श कार्यक्रमहरू निरन्तर सञ्चालन गर्दै विद्यार्थीहरूले आत्मविश्वासका साथ स्पष्ट क्यारियर मार्ग बनाउन सकून् भन्ने दृढ संकल्पका साथ अगाडि बढ्नेछ।",
  },
  {
    id: 3,
    title: "SEE 2082 ब्याचका भाइबहिनीहरूसँगको विशेष भेटघाट कार्यक्रम सफलतापूर्वक सम्पन्न!",
    date: "२०८२",
    heroImage: image8,
    gallery: [event10, event11, event9,],
    paragraphs: [
      "घुन्सा फाउन्डेसनद्वारा SEE 2082 ब्याचका भाइबहिनीहरूसँग एक हार्दिक तथा प्रेरणादायी भेटघाट कार्यक्रमको आयोजना गरियो। कार्यक्रममा सहभागी विद्यार्थीहरूले आफ्नो SEE यात्राका अनुभवहरू साझा गर्नुभयो। परीक्षाको तयारीदेखि लिएर त्यस दौरान सामना गरेका चुनौती र खुसीका पलहरूसम्म सबै कुरा खुलेर बताउनुभयो।",
      "कार्यक्रमको सबैभन्दा हृदयस्पर्शी क्षण त्यो थियो जब घुन्सा फाउन्डेसनकी संस्थापक याङ्जोम शेर्पाले विद्यार्थीहरूसँग आफ्नै मनका कुराहरू साझा गर्नुभयो। उहाँले विद्यार्थीहरूलाई निःशुल्क अनलाइन कक्षाहरू उपलब्ध गराएर उनीहरूको शैक्षिक यात्रामा पुर्याइएको सहयोगबारे सुन्दा हामी सबैलाई अत्यन्त हौसला र गर्व महसुस भयो।",
    ],
    quote: "यो भेटघाट केवल एउटा औपचारिक आयोजना मात्र थिएन — यो थियो माया, प्रेरणा र भविष्यप्रतिको आशाको साझा उत्सव।",
    impact: "घुन्सा फाउन्डेसन यसरी नै विद्यार्थीहरूको साथमा उभिँदै उनीहरूको सपना पूरा गर्न निरन्तर प्रयासरत रहनेछ। भाइबहिनीहरूको आगामी शैक्षिक यात्रा अझै सुखद, उज्ज्वल र सफल बनोस् भन्ने हार्दिक शुभकामना!",
  },
];

const event = computed(() => allEvents.find((e) => e.id === id) ?? null);
</script>
