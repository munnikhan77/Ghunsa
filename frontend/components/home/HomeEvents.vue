<template>
  <section class="web-container py-12 lg:py-20 select-none">
    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="D2 text-neutral-800 tracking-tight mb-3">Our Events</h2>
      <!-- <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Through workshops and community programs, we support learning, growth,
        and opportunity for young minds.
      </p> -->
    </div>

    <div
      :class="[
        'grid gap-6',
        events.length === 1
          ? 'grid-cols-1 max-w-sm mx-auto'
          : events.length === 2
            ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
            : events.length === 3
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
      ]"
    >
      <NuxtLink
        v-for="event in events.slice(0, 4)"
        :key="event.id"
        :to="`/events/${event.id}`"
        class="relative aspect-[4/5] rounded-[24px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 group cursor-pointer border border-gray-100 hover:scale-[1.02] block"
      >
        <!-- Background Image with Zoom Hover -->
        <div class="absolute inset-0 w-full h-full overflow-hidden">
          <img
            :src="event.image"
            :alt="event.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <!-- Top Right Date Badge -->
        <div
          class="absolute top-4 right-4 bg-white/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-semibold text-[#454F5D]"
        >
          {{ event.date }}
        </div>

        <!-- Faded Bottom Gradient + Content (matches EventCard) -->
        <div
          class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A2233] via-[#0A2233]/70 to-transparent flex flex-col justify-end items-center text-center pb-6 px-5"
        >
          <!-- Title -->
          <h3
            class="text-lg font-bold text-white mb-4 line-clamp-2 leading-snug group-hover:text-[#4FC3F7] transition-colors"
          >
            {{ event.title }}
          </h3>

          <!-- Styled CTA Button -->
          <span
            class="w-[85%] py-2.5 px-4 rounded-full border border-[#4FC3F7]/40 bg-transparent group-hover:bg-[#2FA4D9] group-hover:border-[#2FA4D9] text-sm font-semibold text-[#4FC3F7] group-hover:text-white transition-all duration-300 inline-block text-center"
          >
            {{ event.buttonText }}
          </span>
        </div>
      </NuxtLink>
    </div>

    <!-- Bottom View All Button -->
    <div class="flex justify-center mt-12">
      <NuxtLink
        to="/events"
        class="flex items-center gap-2 px-7 py-3 border border-[#2FA4D9] hover:bg-[#2FA4D9] text-[#2FA4D9] hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-md group"
      >
        <span>View all Events</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import event1 from "@/assets/img/events/event1.png";
import event2 from "@/assets/img/events/event5.png";
import event3 from "@/assets/img/events/image8.png";

interface EventItem {
  id: number;
  title: string;
  date: string;
  buttonText: string;
  description: string;
  image: string;
}

const events: EventItem[] = [
  {
    id: 1,
    title: "स्वास्थ्य शिविर सम्पन्न",
    date: "२०८२",
    image: event1,
    buttonText: "थप जान्नुहोस्",
    description:
      "घुन्सा फाउन्डेसनले हालै एसईई परीक्षा उत्तीर्ण विद्यार्थीहरूका लागि एक विशेष स्वास्थ्य जागरण शिविरको आयोजना गर्यो। यस कार्यक्रमको मुख्य उद्देश्य विद्यार्थीहरूमा प्राथमिक स्वास्थ्य सेवाप्रति चेतना जगाउनु र स्वस्थ जीवनशैली अपनाउन प्रोत्साहित गर्नु थियो।",
  },
  {
    id: 2,
    image: event2,
    title: "Career Counselling सम्पन्न",
    date: "२०८२",
    buttonText: "थप जान्नुहोस्",
    description:
      "घुन्सा फाउन्डेसनले हालै एसईई परीक्षा दिएका विद्यार्थीहरूको भविष्य निर्माणमा सहयोग पुर्याउने उद्देश्यले विशेष क्यारियर परामर्श सत्रको आयोजना गर्यो। यस सत्रमा विद्यार्थीहरूलाई आफ्नो रुचि र लक्ष्यका आधारमा सही विषय छनोट गर्न कसरी निर्णय लिने भन्ने बारेमा व्यावहारिक मार्गदर्शन प्रदान गरियो।",
  },
  {
    id: 3,
    title: "SEE 2082 ब्याचसँगको भेटघाट",
    image: event3,
    date: "२०८२",
    buttonText: "थप जान्नुहोस्",
    description:
      "घुन्सा फाउन्डेसनद्वारा SEE 2082 ब्याचका भाइबहिनीहरूसँग एक हार्दिक तथा प्रेरणादायी भेटघाट कार्यक्रमको आयोजना गरियो। कार्यक्रममा सहभागी विद्यार्थीहरूले आफ्नो SEE यात्राका अनुभवहरू साझा गर्नुभयो।",
  },
];
</script>
