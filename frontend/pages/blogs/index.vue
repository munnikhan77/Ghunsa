<template>
  <div class="bg-[#FAFAFA] pt-12 lg:pt-20">
    <!-- Header -->
    <div class="text-center">
      <h1 class="D2  text-black mb-3">Our Latest Blogs</h1>
      <p class="P2 text-neutral-500">
        Sharing stories, ideas, and experiences that inspire learning and growth.
      </p>
    </div>

    <!-- Blog Grid -->
    <div class="web-container mx-auto">
      <div
        v-if="displayedPosts.length"
        :key="`page-${currentPage}`"
        id="featured-posts"
        :class="[
          'gap-6 xl:gap-4',
          displayedPosts.length <= 3 
            ? 'flex flex-col sm:flex-row sm:flex-wrap justify-center items-stretch' 
            : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        ]"
      >
        <NuxtLink
          v-for="post in displayedPosts"
          :key="`${currentPage}-${post.id}`"
          :to="`/blogs/${post.id}`"
          :class="[
            'block h-full outline-none',
            displayedPosts.length <= 3 ? 'w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-12px)] flex-shrink-0' : ''
          ]"
        >
          <BlogCard
            :imageSrc="post.imageSrc"
            :title="post.heading"
            :description="post.shortDescription"
            :date="post.date"
          />
        </NuxtLink>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center mt-12 sm:mt-16">
        <UiPagination
          v-model="currentPage"
          :total-items="posts.length"
          :items-per-page="itemsPerPage"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import UiPagination from "~/components/common/UiPagination.vue";
import BlogCard from "~/components/blogs/BlogCard.vue";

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
import blog11 from "assets/img/blogs/blogg11.jpg"
import blog12 from "assets/img/blogs/blog121.jpg"
import blog13 from "assets/img/blogs/imageSee.jpg"
import blog131 from "assets/img/blogs/blogg13.jpg"
import blog14 from "assets/img/blogs/nlog14.jpg"
import blog15 from "assets/img/blogs/blog155.jpg"
import blog16 from "assets/img/blogs/blogg166.jpg"
import blog17 from "assets/img/blogs/blogg17.jpg"
import blog18 from "assets/img/blogs/blog188.png"
import blog19 from "assets/img/blogs/blog199.jpg"
import blog20 from "assets/img/blogs/blogg20.jpg"
import blog21 from "assets/img/blogs/blogg21.jpg"
import blog22 from "assets/img/blogs/blog22.jpg"
import blog23 from "assets/img/blogs/blog23.jpg"
import blog24 from "assets/img/blogs/blog24.jpg"





const currentPage = ref(1);
const itemsPerPage = 8; 

const basePosts = [
  {
    imageSrc: blog1,
    date: 'May 24, 2026',
    heading: 'प्रयासबाट सफलतासम्म: CA वर्षा बरालसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'घ्युन्सा फाउन्डेसनद्वारा संचालित पोडकास्टमा हामीले CA वर्षा बराललाई स्वागत गरेका थियौँ। उक्त पोडकास्टको होस्ट घ्युन्सा फाउन्डेसनकी अध्यक्ष याङजोम शेर्पा हुनुहुन्थ्यो। घ्युन्सा फाउन्डेसन प्रस्तुत पोडकास्टमा हामीले अतिथिका रूपमा CA वर्षा बराललाई स्वागत गरेका थियौँ। उहाँ एक योग्य CA हुनुहुन्छ, जसले त्रिभुवन विश्वविद्यालयबाट स्नातक तह (मास्टर सरह) पूरा गर्नुभएको छ र यस क्षेत्रमा ८ वर्षभन्दा बढी...'
  },
  {
    imageSrc: blog2,
    date: 'May 18, 2026',
    heading: 'चिकित्सा र सिर्जनात्मकताको सन्तुलन: श्रद्धा अधिकारीसँगको प्रेरणादायी पोडकास्ट',
    shortDescription: 'हाम्रो हालैको पोडकास्टमा अतिथिका रूपमा सहभागी हुनु भएकी श्रद्धा अधिकारी, बनेपाकी निवासी तथा काभ्रे हायर सेकेन्डरी स्कूलबाट अध्ययन पूरा गरेकी एक प्रतिभाशाली युवती हुन्। उनी हाल काठमाडौं मेडिकल कलेज (KMC) मा अन्तिम वर्षकी मेडिकल विद्यार्थीका रूपमा अध्ययनरत् छिन्। चिकित्सा जस्तो गम्भीर र चुनौतीपूर्ण क्षेत्रमा अध्ययन गर्दैगर्दा पनि श्रद्धाले आफ्नो रुचि र सिर्जनात्मकतालाई कहिल्यै छोडेकी...'
  },
  {
    imageSrc: blog3,
    date: 'May 4, 2026',
    heading: 'SEE विद्यार्थी गृष्मा अधिकारीको प्रेरणादायी यात्रा',
    shortDescription: 'गृष्मा अधिकारीले भर्खरै भएको २०८२ को SEE परीक्षा दिएकी हुन्। उनका बुबा-आमाले सोह्रखुट्टेमा विगत ९ वर्षदेखि चिया पसल संचालन गर्दै आउनुभएको छ। परिवारको सानो व्यवसायले घर चलिरहेको छ, र यस्ता जिम्मेवारीहरूका बीच पनि गृष्माले आफ्नो पढाइलाई निरन्तरता दिँदै आएकी छिन्। उनीकी एक सानी बहिनी पनि छिन्। SEE तयारीको क्रममा उनले एम्बिसन गुरुबाट तयारी कक्षाहरू...'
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
    imageSrc: blog13,
    date: 'Mar 28, 2026',
    heading: 'SEE विद्यार्थीहरूका लागि Virtual Farewell कार्यक्रम',
    shortDescription: 'SEE परीक्षा लगभग अन्त्यतिर पुगेको यस समयमा विद्यार्थीहरूको मेहनत र यात्रालाई सम्मान गर्न आज साँझ एक विशेष Virtual Farewell Program आयोजना हुँदैछ। यो कार्यक्रम विद्यार्थीहरूको लागि एक भावनात्मक र प्रेरणादायी क्षण हुनेछ।'
  },
  {
    imageSrc: blog24,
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
    imageSrc: blog131,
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

const posts = basePosts.map((post, i) => ({ ...post, id: i + 1 }));

const totalPages = computed(() => Math.ceil(posts.length / itemsPerPage));

const displayedPosts = computed(() => {
  const startIndex = (currentPage.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return posts.slice(startIndex, endIndex);
});

watch(currentPage, () => {
  if (import.meta.client) {
    const element = document.getElementById("featured-posts");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});
</script>
