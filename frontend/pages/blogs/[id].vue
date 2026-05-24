<template>
  <div class="bg-[#FAFAFA] min-h-screen py-10 lg:py-16">
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px]">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
        
        <!-- Left Column: Main Blog Content -->
        <div class="flex flex-col gap-6">
          <!-- Hero Image -->
          <img :src="post.imageSrc" alt="Hero Image" class="w-full h-auto max-h-[450px] object-contain rounded-[24px]" />
          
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
                By {{ post.author || 'Ghunsa Foundation' }}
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

          <!-- Blog Tags -->
          <div v-if="post.tags && post.tags.length" class="flex flex-wrap gap-2.5 mt-8 pt-6 border-t border-gray-100">
            <span v-for="tag in post.tags" :key="tag" class="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-sm hover:border-[#2FA4D9] hover:text-[#2FA4D9] transition-colors cursor-pointer">
              {{ tag }}
            </span>
          </div>

          <!-- Contact Form -->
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
import blog1 from "assets/img/blogs/Blog1.png";
import blog2 from "assets/img/blogs/Blog2.png";
import blog3 from "assets/img/blogs/Blog3.png";
import ContactForm from "../contact/contactForm.vue";

const route = useRoute();
const id = Number(route.params.id) || 1;

const posts = [
  {
    id: 1,
    imageSrc: blog1,
    date: 'May 24, 2026',
    heading: 'प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट',
    author: 'Ghunsa Foundation',
    tags: ['Career Counselling', 'Career Planning', 'Ghunsa foundation', 'Uncategorized'],
    paragraphs: [
      'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो।',
      'घ्युन्सा फाउन्डेसनद्वारा प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ। उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी अनुभव राख्नुहुन्छ।',
      'उहाँको CA यात्रामा चुनौतीहरू पनि कम थिएनन्। CAP II को क्रममा उहाँले केही प्रयासहरू सामना गर्नुपर्यो। तर ती कठिनाइहरूले उहाँलाई रोक्न सकेनन्। बरु, उहाँले अझ दृढ भएर आफ्नो लक्ष्यतर्फ अघि बढ्ने निर्णय गर्नुभयो। CA जस्तो कठिन क्षेत्रमा धेरै विद्यार्थीहरू असफलताले निराश हुने गर्छन्, तर उहाँले "attempt" अन्त्य होइन, सिकाइको एउटा चरण मात्र हो भन्ने प्रमाणित गर्नुभयो।',
      'निरन्तर मेहनत, धैर्यता र दृढ इच्छाशक्तिका साथ उहाँले ती चुनौतीहरूलाई सफलतामा परिणत गर्नुभयो। उहाँको यात्रा लगनशीलता र आत्मविश्वासको उत्कृष्ट उदाहरण हो।',
      'पोडकास्टका क्रममा वर्षा बरालले आफ्नो अध्ययन र पेशागत अनुभवबारे महत्वपूर्ण विचारहरू साझा गर्नुभयो। उहाँले सफलता सधैं सीधा बाटोबाट नआउने र कठिनाइहरू जीवनको स्वाभाविक भाग भएको बताउनुभयो। सबैभन्दा महत्वपूर्ण कुरा भनेको हार नमानी निरन्तर अघि बढिरहनु हो भन्ने सन्देश दिनुभयो।'
    ]
  },
  {
    id: 2,
    imageSrc: blog2,
    date: 'May 18, 2026',
    heading: 'चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट',
    author: 'Ghunsa Foundation',
    tags: ['#physicalvisits', '#SEE', 'Ghunsa foundation', 'Physical visits', 'SEE'],
    paragraphs: [
      'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्।',
      'चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी छैनन्। उनी मोडेलिङप्रति अत्यन्तै रुचि राख्छिन् र आफ्नो व्यावसायिक अध्ययनसँगै सिर्जनात्मक लक्ष्यहरूलाई सन्तुलनमा अघि बढाइरहेकी छिन्। उनले रनवे शो, टिभी विज्ञापनहरूमा काम गर्नुका साथै डिजिटल कन्टेन्ट पनि सिर्जना गर्दै आएकी छिन्।',
      'श्रद्धा एक सामाजिक स्वभावकी व्यक्ति पनि हुन्। नयाँ मानिसहरूसँग भेटघाट गर्न, कुराकानी गर्न र अनुभव साट्न उनी निकै रुचाउँछिन्। यही सामाजिक सक्रियताले उनलाई सामाजिक मुद्दाहरूमा अझ बढी संवेदनशील बनाएको छ।',
      'उनले लैङ्गिक हिंसा र मानसिक स्वास्थ्य जस्ता महत्वपूर्ण विषयहरूमा काम गर्ने उद्देश्यले आफ्नै गैर-नाफामूलक संस्था स्थापना गरेकी छिन्। उनी विभिन्न र्‍याली, रोड ट्रयाक र लियो क्लबका कार्यक्रमहरूमा सक्रिय रूपमा सहभागी भई जनचेतना फैलाउँदै आएकी छिन्। विशेष गरी यौन दुर्व्यवहार, बाल श्रम र विद्यालयमा हुने दुर्व्यवहारले विद्यार्थीहरूको मानसिक स्वास्थ्यमा पार्ने प्रभावबारे उनी निरन्तर आवाज उठाउँदै आएकी छिन्।',
      'यो पोडकास्टमार्फत श्रद्धा अधिकारीले आफ्नो यात्रा, चुनौतीहरू, रुचिहरू र सामाजिक योगदानबारे खुलस्त रूपमा अनुभव साट्नुभएको छ। उनको कथा केवल एक मेडिकल विद्यार्थीको मात्र होइन, बहुआयामिक सोच, आत्मविश्वास र समाजप्रति जिम्मेवार युवाको उदाहरण पनि हो।'
    ]
  },
  {
    id: 3,
    imageSrc: blog3,
    date: 'May 4, 2026',
    heading: 'SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा',
    author: 'Ghunsa Foundation',
    tags: ['#physicalvisits', '#SEE', 'Ghunsa foundation', 'Physical visits', 'SEE'],
    paragraphs: [
      'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्। उनीकी एक सानी बहिनी पनि छिन्।',
      'SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट तयारी कक्षाहरू लिएकी थिइन्, जसमा घ्युन्सा फाउन्डेसनद्वारा निःशुल्क कक्षाहरू प्रदान गरिएको थियो। यसले उनलाई विषयवस्तु बुझ्न, अभ्यास गर्न र परीक्षाप्रति आत्मविश्वास बढाउन ठूलो सहयोग गरेको गृष्माले बताएकी छिन्।',
      'खाली समयको सदुपयोग गर्दै गृष्माले अहिले पार्लर तालिम पनि लिइरहेकी छिन्। नयाँ सीप सिक्ने उनको चाहनाले भविष्यप्रति उनी कति सजग र मेहनती छिन् भन्ने देखाउँछ। पढाइसँगै व्यावहारिक सीप विकास गर्ने䀘 उनको प्रयासले धेरै विद्यार्थीका लागि प्रेरणा दिएको छ।',
      'गृष्मा अधिकारीको यात्रा केवल पढाइसम्म सीमित छैन, बरु जिम्मेवारी, मेहनत र आत्मविश्वासको उदाहरण पनि हो। उनले देखाएको दृढताले देखाउँछ कि साना प्रयासहरूले पनि ठूलो भविष्य निर्माण गर्न सक्छ।'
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
