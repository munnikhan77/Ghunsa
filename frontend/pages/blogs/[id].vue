<template>
  <div class="bg-[#FAFAFA] min-h-screen py-10 lg:py-16">
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px]">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
        
        <!-- Left Column: Main Blog Content -->
        <div class="flex flex-col gap-6">
          <!-- Hero Image -->
          <img :src="post.imageSrc" alt="Hero Image" class="w-full h-auto max-h-[450px] object-cover rounded-[24px]" />
          
          <!-- Title & Meta -->
          <div class="flex flex-col gap-4 mt-2">
            <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight">
              {{ post.heading }}
            </h1>
            <div class="flex flex-wrap items-center gap-3">
              <!-- Date Tag -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                {{ post.date }}
              </div>
              <!-- Author Tag -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                By {{ post.author || 'admin' }}
              </div>
            </div>
          </div>

          <!-- Blog Body -->
          <div class="text-[#5C6A7C] text-[15px] sm:text-base leading-relaxed flex flex-col gap-6 mt-2">
            <template v-for="(p, index) in post.paragraphs" :key="index">
              <p>
                {{ p }}
              </p>
              <blockquote v-if="index === 0 && post.blockquote" class="border-l-[3px] border-[#2FA4D9] pl-5 py-1 my-2">
                <p class="text-[#2FA4D9] font-semibold text-[17px] italic leading-relaxed">
                  {{ post.blockquote }}
                </p>
              </blockquote>
            </template>
          </div>

          <!-- Leave a comment Form -->
          <ContactForm heading="Send A Message" submitLabel="Send Message" :fields="formFields"
            @submit="onFormSubmit" />
          
        </div>

        <!-- Right Column: Sidebar -->
        <div class="flex flex-col gap-6">
          
          <!-- Search -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-4 text-[15px]">Search the Journal</h4>
            <div class="relative flex items-center">
              <input type="text" placeholder="Search articles..." class="w-full bg-[#F5F7FA] border-none rounded-full py-2.5 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9]" />
              <button class="absolute right-1 w-8 h-8 rounded-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white flex items-center justify-center transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
            </div>
          </div>

          <!-- Categories -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-4 text-[15px]">Categories</h4>
            <ul class="flex flex-col gap-3.5">
              <li v-for="cat in categories" :key="cat" class="text-[#5C6A7C] text-[13px] hover:text-[#2FA4D9] cursor-pointer transition-colors">
                {{ cat }}
              </li>
            </ul>
          </div>

          <!-- Recent Posts -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-5 text-[15px]">Recent Posts</h4>
            <div class="flex flex-col gap-5">
              <NuxtLink v-for="rp in recentPosts" :key="rp.id" :to="`/blogs/${rp.id}`" class="flex items-start gap-3 cursor-pointer group">
                <img :src="rp.image" class="w-20 h-[56px] object-cover rounded-md" />
                <div class="flex flex-col gap-1">
                  <h5 class="text-[12px] font-bold text-gray-900 leading-snug group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
                    {{ rp.title }}
                  </h5>
                  <span class="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">{{ rp.date }}</span>
                </div>
              </NuxtLink>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import blog1 from "~/assets/img/blogs/blog1.png";
import blog2 from "~/assets/img/blogs/blog2.png";
import blog3 from "~/assets/img/blogs/blog3.png";
import ContactForm from "../contact/contactForm.vue";

const route = useRoute();
const id = Number(route.params.id) || 1;

const posts = [
  {
    id: 1,
    imageSrc: blog1,
    date: 'May 24, 2026',
    heading: 'प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट',
    author: 'admin',
    blockquote: '“शिक्षा र निरन्तर प्रयास नै सफलताको मुख्य चाबी हो। आफ्नो लक्ष्यमा सधैं अडिग रहनुहोस् र चुनौतीहरूसँग कहिल्यै नडराउनुहोस्।”',
    paragraphs: [
      'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो। घ्युन्सा फाउन्डेसन प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ।',
      'उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी समयदेखि निरन्तर योगदान पुर्‍याउँदै आउनुभएको छ। पोडकास्टका क्रममा उहाँले आफ्नो शैक्षिक यात्रा, चार्टर्ड एकाउन्टेन्सी (CA) अध्ययनका क्रममा सामना गर्नुपरेका चुनौतीहरू र ती चुनौतीहरूलाई अवसरमा बदल्ने तरिकाहरूबारे विस्तृत चर्चा गर्नुभयो।',
      'यसका साथै, उहाँले नयाँ पुस्ताका विद्यार्थीहरूलाई लक्षित गर्दै सीए अध्ययनको महत्त्व र यस क्षेत्रमा रहेका अथाह सम्भावनाहरूका बारेमा प्रेरणादायी सन्देश दिनुभयो। प्रयास र निरन्तरताले कसरी सफलताको शिखरमा पुर्‍याउँछ भन्ने कुरा उहाँको जीवनबाट प्रष्ट हुन्छ।'
    ]
  },
  {
    id: 2,
    imageSrc: blog2,
    date: 'May 18, 2026',
    heading: 'चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट',
    author: 'admin',
    blockquote: '“विज्ञानले हाम्रो मस्तिष्कलाई निर्देशित गर्छ भने कला र सिर्जनात्मकताले हाम्रो आत्मालाई जीवित राख्छ। यी दुवैको सन्तुलन नै वास्तविक जीवन हो।”',
    paragraphs: [
      'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्।',
      'चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी छैनन्। उनले चिकित्सा शास्त्रको व्यस्त तालिकाका बीचमा कसरी आफ्नो सिर्जनात्मक क्षमता र कलालाई जीवित राखिन् भन्ने कुरा साँच्चिकै उदाहरणीय र प्रेरणादायी छ।',
      'पोडकास्टमा उनले कसरी समय व्यवस्थापन गरिन्, कसरी दुवै क्षेत्रलाई सन्तुलित रूपमा अगाडि बढाइन् र आफ्ना सपनाहरूलाई पछ्याइरहिन् भन्ने विषयमा आफ्ना अनुभवहरू बाँडेकी छिन्।'
    ]
  },
  {
    id: 3,
    imageSrc: blog3,
    date: 'May 4, 2026',
    heading: 'SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा',
    author: 'admin',
    blockquote: '“आफ्नो परिस्थितिलाई कहिल्यै बाधा नमान्नुहोस्, बरु त्यसलाई अझ बढी मिहिनेत गर्ने ऊर्जाको रूपमा प्रयोग गर्नुहोस्।”',
    paragraphs: [
      'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्।',
      'उनीकी एक सानी बहिनी पनि छिन्। SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट अनलाइन तयारी कक्षहरू लिएर मिहिनेतका साथ परीक्षा दिएकी थिइन्। विकट परिस्थिति र पारिवारिक जिम्मेवारीलाई पन्छाउँदै पढाइमा उत्कृष्ट बन्ने Handwriting र मिहिनेत हामी सबैका लागि ठूलो प्रेरणाको स्रोत बनेको छ।',
      'आफ्नो मिहिनेत र अभिभावकको बलियो साथले गर्दा नै आज उनी यस ठाउँसम्म आइपुग्न सफल भएकी छिन्। उनको यो यात्राले साबित गर्छ कि यदि इच्छाशक्ति बलियो छ भने कुनै पनि बाधाले तपाईंलाई आफ्नो लक्ष्य प्राप्त गर्नबाट रोक्न सक्दैन।'
    ]
  }
];

const post = posts.find(p => p.id === id) || posts[0];

const categories = [
  "Helping poor",
  "Water Problem",
  "Helping poor",
  "Charity",
  "Medical campaign",
  "Free food"
];

const recentPosts = posts.map(p => ({
  id: p.id,
  image: p.imageSrc,
  title: p.heading,
  date: p.date
}));

const formFields = [
  { name: 'fullName',  label: 'Full Name',     type: 'text',     placeholder: 'eg. John Doe' },
  { name: 'email',     label: 'Email Address', type: 'email',    placeholder: 'eg. someone@email.com' },
  { name: 'phone',     label: 'Phone Number',  type: 'tel',      placeholder: '98XXXXXXXX' },
  { name: 'message',   label: 'Message',       type: 'textarea', placeholder: 'Tell us about your inquiry', rows: 4 },
];

const onFormSubmit = (data: any) => {
  console.log("Form submitted", data);
};
</script>
