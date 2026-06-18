<template>
  <div class="bg-[#FAFAFA] min-h-screen ">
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
          <!-- <ContactForm heading="Send A Message" submitLabel="Send Message" :fields="formFields"
            @submit="onFormSubmit" /> -->
          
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
              <NuxtLink v-for="rp in recentPosts.slice(0,6)" :key="rp.id" :to="`/blogs/${rp.id}`" class="flex items-start gap-3 cursor-pointer group">
                <img :src="rp.image" class="w-20 h-[56px] object-cover  rounded-md" />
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
import { computed } from "vue";
import { useRoute } from "vue-router";
import ContactForm from "../contact/contactForm.vue";

import blog1 from "assets/img/blogs/Blog1.png";
import blog2 from "assets/img/blogs/blog2.jpg";
import blog3 from "assets/img/blogs/Blog3.png";
import blog4 from "assets/img/blogs/Blog4.png";
import blog5 from "assets/img/blogs/blog5.jpg"
import blogs6 from "assets/img/blogs/blog6.jpg";
import blog7 from "assets/img/blogs/blog11.jpg"
import blog8 from "assets/img/blogs/blog12.jpg"
import blog9 from "assets/img/blogs/blog9.jpg"
import blog10 from "assets/img/blogs/blog10.jpg"
import blog11 from "assets/img/blogs/blog11.jpg"
import blog12 from "assets/img/blogs/blog12.jpg"
import blog13 from "assets/img/blogs/blog13.jpg"
import blog14 from "assets/img/blogs/blog14.jpg"
import blog15 from "assets/img/blogs/blog15.jpg"
import blog16 from "assets/img/blogs/blog16.jpg"
import blog17 from "assets/img/blogs/blog17.jpg"
import blog18 from "assets/img/blogs/blog18.jpg"
import blog19 from "assets/img/blogs/blog19.jpg"
import blog20 from "assets/img/blogs/blogg20.jpg"
import blog21 from "assets/img/blogs/blogg21.jpg"
import blog22 from "assets/img/blogs/blog22.jpg"
import blog23 from "assets/img/blogs/blog23.jpg"
import blog24 from "assets/img/blogs/blog24.jpg"

const route = useRoute();
const id = computed(() => Number(route.params.id) || 1);

const basePosts = [
  {
    imageSrc: blog1,
    date: 'May 24, 2026',
    heading: 'प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो। घ्युन्सा फाउन्डेसन प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ। उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी...',
    paragraphs: [
      'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो।',
      'घ्युन्सा फाउन्डेसनद्वारा प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ। उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी अनुभव राख्नुहुन्छ।',
      'उहाँको CA यात्रामा चुनौतीहरू पनि कम थिएनन्। CAP II को क्रममा उहाँले केही प्रयासहरू सामना गर्नुपर्यो। तर ती कठिनाइहरूले उहाँलाई रोक्न सकेनन्। बरु, उहाँले अझ दृढ भएर आफ्नो लक्ष्यतर्फ अघि बढ्ने निर्णय गर्नुभयो। CA जस्तो कठिन क्षेत्रमा धेरै विद्यार्थीहरू असफलताले निराश हुने गर्छन्, तर उहाँले "attempt" अन्त्य होइन, सिकाइको एउटा चरण मात्र हो भन्ने प्रमाणित गर्नुभयो।',
      'निरन्तर मेहनत, धैर्यता र दृढ इच्छाशक्तिका साथ उहाँले ती चुनौतीहरूलाई सफलतामा परिणत गर्नुभयो। उहाँको यात्रा लगनशीलता र आत्मविश्वासको उत्कृष्ट उदाहरण हो।',
      'पोडकास्टका क्रममा वर्षा बरालले आफ्नो अध्ययन र पेशागत अनुभवबारे महत्वपूर्ण विचारहरू साझा गर्नुभयो। उहाँले सफलता सधैं सीधा बाटोबाट नआउने र कठिनाइहरू जीवनको स्वाभाविक भाग भएको बताउनुभयो। सबैभन्दा महत्वपूर्ण कुरा भनेको हार नमानी निरन्तर अघि बढिरहनु हो भन्ने सन्देश दिनुभयो。'
    ]
  },
  {
    imageSrc: blog2,
    date: 'May 18, 2026',
    heading: 'चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्। चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी...',
    paragraphs: [
      'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्।',
      'चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी छैनन्। उनी मोडेलिङप्रति अत्यन्तै रुचि राख्छिन् र आफ्नो व्यावसायिक अध्ययनसँगै सिर्जनात्मक लक्ष्यहरूलाई सन्तुलनमा अघि बढाइरहेकी छिन्। उनले रनवे शो, टिभी विज्ञापनहरूमा काम गर्नुका साथै डिजिटल कन्टेन्ट पनि सिर्जना गर्दै आएकी छिन्।',
      'श्रद्धा एक सामाजिक स्वभावकी व्यक्ति पनि हुन्। नयाँ मानिसहरूसँग भेटघाट गर्न, कुराकानी गर्न र अनुभव साट्न उनी निकै रुचाउँछिन्। यही सामाजिक सक्रियताले उनलाई सामाजिक मुद्दाहरूमा अझ बढी संवेदनशील बनाएको छ।',
      'उनले लैङ्गिक हिंसा र मानसिक स्वास्थ्य जस्ता महत्वपूर्ण विषयहरूमा काम गर्ने उद्देश्यले आफ्नै गैर-नाफामूलक संस्था स्थापना गरेकी छिन्। उनी विभिन्न र्‍याली, रोड ट्रयाक र लियो क्लबका कार्यक्रमहरूमा सक्रिय रूपमा सहभागी भई जनचेतना फैलाउँदै आएकी छिन्। विशेष गरी यौन दुर्व्यवहार, बाल श्रम र विद्यालयमा हुने दुर्व्यवहारले विद्यार्थीहरूको मानसिक स्वास्थ्यमा पार्ने प्रभावबारे उनी निरन्तर आवाज उठाउँदै आएकी छिन्।',
      'यो पोडकास्टमार्फत श्रद्धा अधिकारीले आफ्नो यात्रा, चुनौतीहरू, रुचिहरू र सामाजिक योगदानबारे खुलस्त रूपमा अनुभव साट्नुभएको छ। उनको कथा केवल एक मेडिकल विद्यार्थीको मात्र होइन, बहुआयामिक सोच, आत्मविश्वास र समाजप्रति जिम्मेवार युवाको उदाहरण पनि हो।'
    ]
  },
  {
    imageSrc: blog3,
    date: 'May 4, 2026',
    heading: 'SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा',
    shortDescription: 'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्। उनीकी एक सानी बहिनी पनि छिन्। SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट तयारी कक्षाहरू...',
    paragraphs: [
      'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्। उनीकी एक सानी बहिनी पनि छिन्।',
      'SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट तयारी कक्षाहरू लिएकी थिइन्, जसमा घ्युन्सा फाउन्डेसनद्वारा निःशुल्क कक्षाहरू प्रदान गरिएको थियो। यसले उनलाई विषयवस्तु बुझ्न, अभ्यास गर्न र परीक्षाप्रति आत्मविश्वास बढाउन ठूलो सहयोग गरेको गृष्माले बताएकी छिन्।',
      'खाली समयको सदुपयोग गर्दै गृष्माले अहिले पार्लर तालिम पनि लिइरहेकी छिन्। नयाँ सीप सिक्ने उनको चाहनाले भविष्यप्रति उनी कति सजग र मेहनती छिन् भन्ने देखाउँछ। पढाइसँगै व्यावहारिक सीप विकास गर्ने䀘 उनको प्रयासले धेरै विद्यार्थीका लागि प्रेरणा दिएको छ।',
      'गृष्मा अधिकारीको यात्रा केवल पढाइसम्म सीमित छैन, बरु जिम्मेवारी, मेहनत र आत्मविश्वासको उदाहरण पनि हो। उनले देखाएको दृढताले देखाउँछ कि साना प्रयासहरूले पनि ठूलो भविष्य निर्माण गर्न सक्छ।'
    ]
  },
  {
    imageSrc: blog4,
    date: 'Apr 28, 2026',
    heading: 'तीन पुस्ताको साथमा सपनाको यात्रा: मनिता कुमारी तामाङको प्रेरणादायी अनुभव',
    shortDescription: 'लगभग ८० वर्षकी हजुरआमासँगै नातिनीलाई सम्झाउन आउनुभएको माया र जिम्मेवारी देखेर आज मन नै खुसी भयो। तीन पुस्ता, एउटै चिन्ता अनि उज्यालो भविष्यको खोजीमा आफै एक हिस्सा बन्न पाउँदा विशेष अनुभूति भयो।'
  },
  {
    imageSrc: blog5,
    date: 'Apr 20, 2026',
    heading: 'SEE पछि पनि निरन्तर सिकाइ: फुरी शेर्पाको यात्रा',
    shortDescription: 'फुरी शेर्पा, सिद्धि गणेश माध्यमिक विद्यालय, काठमाडौंका विद्यार्थी हुन्। उनले आफ्नो SEE तयारीका लागि निःशुल्क अनलाइन कक्षाहरू लिएका थिए, जसमा घुन्सा फाउन्डेशनले निःशुल्क कक्षाहरू प्रदान गरी उनलाई सहयोग गरेको थियो।'
  },
  {
    imageSrc: blogs6,
    date: 'Apr 15, 2026',
    heading: 'चुनौतीहरूबीच पनि दृढ विद्यार्थी: युमी परियारको प्रेरणादायी यात्रा',
    shortDescription: 'युमी परियार, टिंकुनेकी निवासी तथा ट्रिटन माध्यमिक विद्यालयकी विद्यार्थी हुन्, जसले हालै आफ्नो SEE परीक्षा सफलतापूर्वक पूरा गरेकी छिन्। उनी एकल आमासँग बस्ने परिवारबाट आएकी हुन्, जहाँ आर्थिक कठिनाइका बीच दुई छोरीहरूको पालनपोषण भइरहेको छ।'
  },
  {
    imageSrc: blog7,
    date: 'Apr 10, 2026',
    heading: '४५ वर्षको उमेरमा पढाइ पुनः सुरु: ईश्वरी बिस्टाको प्रेरणादायी यात्रा',
    shortDescription: 'ईश्वरी बिस्टा, गोडावरी नगरपालिका, भिसंखुनारायणकी निवासी, लामो समयको अन्तरालपछि आफ्नो शिक्षा पुनः सुरु गर्नुभएको छ। कक्षा ७ पछि पढाइ छोडेर ४५ वर्षको उमेरमा फेरि अध्ययन सुरु गर्नु सजिलो निर्णय थिएन।'
  },
  {
    imageSrc: blog8,
    date: 'Apr 5, 2026',
    heading: 'माता तीर्थ औँसी: आमाहरूको सम्मान र अर्थपूर्ण सहयोग',
    shortDescription: 'वैशाख ४ नेपालमा माता तीर्थ औँसी का रूपमा मनाइन्छ। यो दिन आमाहरूको लागि समर्पित छ। यस दिनलाई अझ अर्थपूर्ण बनाउँदै घुँसा फाउन्डेसनले Ambition Guru सँगको सहकार्यमा SEE दिएका विद्यार्थीहरूका लागि English course मा 62% छुट उपलब्ध गराएको छ।'
  },
  {
    imageSrc: blog9,
    date: 'Mar 28, 2026',
    heading: 'SEE विद्यार्थीहरूका लागि Virtual Farewell कार्यक्रम',
    shortDescription: 'SEE परीक्षा लगभग अन्त्यतिर पुगेको यस समयमा विद्यार्थीहरूको मेहनत र यात्रालाई सम्मान गर्न आज साँझ एक विशेष Virtual Farewell Program आयोजना हुँदैछ। यो कार्यक्रम विद्यार्थीहरूको लागि एक भावनात्मक र प्रेरणादायी क्षण हुनेछ।'
  },
  {
    imageSrc: blog10,
    date: 'Mar 14, 2026',
    heading: 'Ghunsa Foundation द्वारा शिक्षक र mentors सम्मान कार्यक्रम',
    shortDescription: 'शनिबार, चैत्र १४ गते, Ghunsa Foundation ले शिक्षक र mentors हरूको योगदानलाई सम्मान गर्ने उद्देश्यले विशेष कार्यक्रम आयोजना गर्यो। कार्यक्रमको सभापति संस्थापक Yangzom Sherpa हुनुभएको थियो।'
  },
  {
    imageSrc: blog11,
    date: 'Mar 8, 2026',
    heading: 'खानिखोला गाउँपालिकामा घुँसा फाउन्डेसनको शैक्षिक भ्रमण',
    shortDescription: 'घुँसा फाउन्डेसनले नेपालभर शिक्षा सुधारको आफ्नो अभियानलाई निरन्तर अगाडि बढाइरहेको छ। यसै क्रममा, Khanikhola Rural Municipality अन्तर्गत पर्ने क्षेत्रहरूमा एक महत्वपूर्ण शैक्षिक भ्रमण सम्पन्न गरिएको छ।'
  },
  {
    imageSrc: blog12,
    date: 'Mar 2, 2026',
    heading: 'कैलालीमा विद्यालय सम्पर्क अभियान: SEE विद्यार्थीहरूलाई डिजिटल शिक्षासँग जोड्ने प्रयास',
    shortDescription: 'Ghunsa Foundation ले सुदूरपश्चिम प्रदेश अन्तर्गत पर्ने कैलाली जिल्लाका विभिन्न विद्यालयहरूसँग सम्पर्क अभियान सञ्चालन गरेको छ। यस अभियानको मुख्य उद्देश्य SEE तयारी गरिरहेका विद्यार्थीहरूलाई उपलब्ध निःशुल्क डिजिटल शिक्षाबारे जानकारी गराउनु हो।'
  },
  {
    imageSrc: blog13,
    date: 'Feb 24, 2026',
    heading: 'खोटाङ र मोरङमा विद्यालय सम्पर्क अभियान: SEE विद्यार्थीहरूलाई डिजिटल शिक्षासँग जोड्ने प्रयास',
    shortDescription: 'Ghunsa Foundation ले कोशी प्रदेश अन्तर्गत पर्ने खोटाङ र मोरङ जिल्लाका विभिन्न विद्यालयहरूसँग सम्पर्क अभियान सञ्चालन गरेको छ। यस अभियानको मुख्य उद्देश्य SEE तयारी गरिरहेका विद्यार्थीहरूलाई डिजिटल शिक्षासँग जोड्नु हो।'
  },
  {
    imageSrc: blog14,
    date: 'Feb 18, 2026',
    heading: 'इलामका SEE विद्यार्थीहरूलाई डिजिटल शिक्षाको मूलधारमा जोड्दै घुन्सा फाउन्डेसन',
    shortDescription: 'घुन्सा फाउन्डेसनले आफ्नो शैक्षिक पहुँच विस्तार गर्ने क्रममा कोशी प्रदेशको सुन्दर जिल्ला इलामका विद्यालयहरूसँग महत्वपूर्ण समन्वय गरेको छ। ग्रामीण क्षेत्रमा रहेका SEE परीक्षार्थीहरूलाई गुणस्तरीय डिजिटल शिक्षासँग जोड्ने उद्देश्यका साथ यो अभियान सञ्चालन गरिएको हो।'
  },
  {
    imageSrc: blog15,
    date: 'Feb 12, 2026',
    heading: 'संखुवासभाका SEE विद्यार्थीहरूका लागि नयाँ आशा: घुन्सा फाउन्डेसनको शैक्षिक पहुँच अभियान',
    shortDescription: 'घुन्सा फाउन्डेसनले आफ्नो सेवाको यात्रालाई कोशी प्रदेशको संखुवासभा जिल्लामा विस्तार गरेको छ। दुर्गम र ग्रामीण क्षेत्रका विद्यार्थीहरूलाई गुणस्तरीय शिक्षा र स्वास्थ्यको पहुँचमा पुर्याउने दृढ संकल्प अन्तर्गत यो अभियान सञ्चालन गरिएको छ।'
  },
  {
    imageSrc: blog16,
    date: 'Feb 5, 2026',
    heading: 'ताप्लेजुङमा विद्यालय सम्पर्क अभियान: SEE विद्यार्थीहरूलाई डिजिटल शिक्षासँग जोड्ने प्रयास',
    shortDescription: 'घुन्सा फाउन्डेसनले कोशी प्रदेश अन्तर्गत पर्ने ताप्लेजुङ जिल्लाका विभिन्न स्थानीय तहका विद्यालयहरूसँग समन्वय गरी एक बृहत् शैक्षिक अभियान सञ्चालन गरेको छ।'
  },
  {
    imageSrc: blog17,
    date: 'Jan 28, 2026',
    heading: 'पाँचथरका विद्यालयहरूसँग शैक्षिक अभियान: SEE विद्यार्थीहरूलाई डिजिटल शिक्षासँग जोड्ने प्रयास',
    shortDescription: 'घुन्सा फाउन्डेसनले कोशी प्रदेश अन्तर्गत पर्ने पाँचथर जिल्लाका विभिन्न विद्यालयहरूसँग समन्वय गर्दै SEE तयारी गरिरहेका विद्यार्थीहरूलाई सहयोग गर्ने विशेष अभियान सञ्चालन गरेको छ।'
  },
  {
    imageSrc: blog18,
    date: 'Jan 20, 2026',
    heading: 'उदयपुरका पहाडदेखि विद्यार्थीका सपनासम्म: एक आत्मीय यात्रा डायरी',
    shortDescription: 'उदयपुरका वन-जङ्गल र हरियाली छिचोल्दै गर्दा हामीले एउटै कुरा सोचिरहेका थियौँ—यहाँका कति धेरै प्रतिभाहरू केवल सही मार्गदर्शनको अभावमा ओझेलमा परेका होलान्? अक्टोबर ११ देखि १५ सम्मको यो पाँच दिने बसाइ उदयपुरका कलिला मनहरूमा आत्मविश्वासको एउटा सानो दीप बाल्ने प्रयास थियो।'
  },
  {
    imageSrc: blog19,
    date: 'Jan 12, 2026',
    heading: 'पूर्वी क्षितिजमा सपनाका रङहरू: झापाका विद्यार्थीहरूसँगका ती चार दिन',
    shortDescription: 'नेपालको पूर्वी कुना, जहाँबाट सूर्यको पहिलो झुल्का झुल्किन्छ, त्यही झापाको माटोमा यसपटक हाम्रो पाइला टिक्यो। अगस्ट ७ देखि १० सम्मको त्यो चार दिने बसाइ झापाका कलिला मनहरूमा भविष्यको एउटा सानो आशा जगाउने प्रयास थियो।'
  },
  {
    imageSrc: blog20,
    date: 'Jan 5, 2026',
    heading: 'रुपन्देहीका विद्यार्थीहरूसँग तीन दिन: जहाँ भविष्यका पाटाहरू भेटिए',
    shortDescription: 'लुम्बिनी प्रदेशको मुटु, बुटवल र आसपासका क्षेत्रहरूमा पाइला टेक्दा हामीले एक किसिमको फरक ऊर्जा महसुस गर्यौँ। घुन्सा फाउन्डेसनको टोलीले अगस्ट ३० देखि सेप्टेम्बर ३ सम्म रुपन्देही जिल्लामा आफ्नो भौतिक अभियान सञ्चालन गर्यो।'
  },
  {
    imageSrc: blog21,
    date: 'Dec 28, 2025',
    heading: 'ताल र हिमालको सहरमा सपनाका रङहरू: कास्कीमा शैक्षिक अभियान',
    shortDescription: 'प्रकृतिको अनुपम वरदान पाएको गण्डकी प्रदेश, जहाँका हिमाल र तालहरूले पर्यटकलाई मात्र होइन, हामीलाई पनि एक विशेष ऊर्जा दियो। घुन्सा फाउन्डेसनको टोलीले अगस्ट १६ देखि २२ सम्म कास्की जिल्लाका विभिन्न भेगमा एक साता लामो शैक्षिक अभियान सम्पन्न गर्यो।'
  },
  {
    imageSrc: blog22,
    date: 'Dec 20, 2025',
    heading: 'धनगढीको गर्मी र विद्यार्थीहरूको त्यो शीतल मुस्कान: सुदूरपश्चिमको एक अविष्मरणीय यात्रा',
    shortDescription: 'शिक्षा केवल कोठाभित्र सीमित ज्ञान होइन, यो त एउटा पुस्ताले अर्को पुस्तालाई दिने साहस र बाटो हो। घुन्सा फाउन्डेसनको एउटा सानो तर दृढ पाइला सुदूरपश्चिमको तातो हावा र ऊर्जावान सहर धनगढीमा पुग्दा हामीले यही कुरालाई नजिकबाट नियाल्ने अवसर पायौँ।'
  },
  {
    imageSrc: blog23,
    date: 'Dec 12, 2025',
    heading: 'सिमराका गल्लीदेखि विद्यार्थीका सपनासम्म: बाराको एक यादगार शैक्षिक यात्रा',
    shortDescription: 'शिक्षा केवल परीक्षाको नतिजामा सीमित हुनु हुँदैन; यो त एउटा विद्यार्थीले आफ्नो भविष्यको मार्गचित्र कोर्ने आँट गर्नु पनि हो। यही विश्वासका साथ घुन्सा फाउन्डेसनको टोलीले बारा जिल्लामा तीन दिने विशेष अभियान सम्पन्न गर्यो।'
  },
  {
    imageSrc: blog24,
    date: 'Mar 20, 2026',
    heading: 'घुँसा फाउन्डेसनको शैक्षिक अभियान सफलतापूर्वक सम्पन्न, समापन कार्यक्रममा शिक्षकहरूलाई सम्मान',
    shortDescription: 'घुँसा फाउन्डेसनद्वारा सञ्चालन गरिएको यस वर्षको शैक्षिक Physical Visit Campaign सफलतापूर्वक सम्पन्न भएको छ। नेपालका विभिन्न क्षेत्रका विद्यालयहरूसँग प्रत्यक्ष रूपमा जोडिएको यो अभियानले शिक्षा क्षेत्रमा सकारात्मक प्रभाव पारेको छ।'
  },
];

const posts = basePosts.map((post, i) => ({
  id: i + 1,
  imageSrc: post.imageSrc,
  date: post.date,
  heading: post.heading,
  author: 'Ghunsa Foundation',
  tags: ['Ghunsa foundation'],
  paragraphs: post.paragraphs || [post.shortDescription]
}));

const post = computed(() => posts.find(p => p.id === id.value) || posts[0]);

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
