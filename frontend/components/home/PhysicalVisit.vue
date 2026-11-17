<template>
  <section class="web-container relative py-12 lg:py-20 overflow-hidden">
        <div
      class="absolute top-0 left-0 w-[500px] h-[500px]   blur-3xl pointer-events-none"
    ></div>

    <!-- Header -->
    <div class="text-center mb-10 lg:mb-14">
      <h2 class="D2 text-neutral-900 tracking-tight mb-3">
        {{ copy.heading }}
      </h2>
      <!-- <p class="P1 text-neutral-500 max-w-2xl mx-auto leading-relaxed">
        Through sustainable programs and community partnership, we're building a brighter future for the next generation
      </p> -->
    </div>

    <!-- Main Content -->
    <div class="flex flex-col gap-8 xl:flex-row xl:items-start xl:gap-10">
    <div class="grid w-full min-w-0 flex-1 grid-cols-1 lg:grid-cols-2 items-start lg:items-stretch gap-8 lg:gap-10">
      <!-- Left: Illustration Image -->
      <div class="relative overflow-hidden rounded-[32px] shadow-lg border border-gray-100 lg:h-full">
        <img
          :src="visitIllustration"
          :alt="copy.illustrationAlt"
          class="w-full h-auto pointer-events-none lg:h-full lg:object-cover lg:object-right"
        />
      </div>

      <!-- Right: Form Card -->
      <div class="bg-[#F1F6FC] rounded-[32px] p-8 sm:p-10 lg:p-8 flex flex-col justify-center min-h-[500px]">
        
        <!-- Form View -->
        <div v-if="!submitted" class="flex flex-col h-full">
          <h3 class="text-2xl font-bold text-[#1F2937] relative mb-1.5">
            {{ copy.formTitle }}
          </h3>
          <!-- Underline accent -->
          <div class="w-16 h-1 bg-secondary-500 rounded mb-4"></div>
      

          <form @submit.prevent="handleSubmit" class="flex flex-col gap-5 flex-grow">
            <!-- Row 1: Name and Phone -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">{{ copy.nameLabel }}</label>
                <input 
                  v-model="form.name"
                  type="text" 
                  :placeholder="copy.namePlaceholder"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-semibold text-gray-700">{{ copy.phoneLabel }}</label>
                <input 
                  v-model="form.phone"
                  type="tel" 
                  :placeholder="copy.phonePlaceholder"
                  required
                  pattern="[0-9]{10}"
                  :title="copy.phoneTitle"
                 class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
            </div>

            <!-- Row 2: Position/Organization -->
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-semibold text-gray-700">{{ copy.organizationLabel }}</label>
              <input 
                v-model="form.organization"
                type="text" 
                :placeholder="copy.organizationPlaceholder"
                required
                 class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
              />
            </div>

            <!-- Row 3: District and Municipality -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="flex flex-col gap-1.5 dropdown-container">
                <label class="text-sm font-semibold text-gray-700">{{ copy.districtLabel }}</label>
                <div class="relative w-full">
                  <div 
                    @click="districtDropdownOpen = !districtDropdownOpen; municipalityDropdownOpen = false"
                    :class="['w-full bg-white border-none rounded-full px-5 py-3 text-sm focus:outline-none transition-all cursor-pointer flex justify-between items-center border border-transparent', districtDropdownOpen ? 'border-[#2FA4D9] ring-1 ring-[#2FA4D9]' : 'hover:border-gray-200', form.district === '' ? 'text-gray-400' : 'text-gray-800']"
                  >
                    <span>{{ form.district || copy.districtPlaceholder }}</span>
                    <svg class="w-4 h-4 text-gray-400 transition-transform" :class="districtDropdownOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                  
                  <Transition name="fade">
                    <ul 
                      v-if="districtDropdownOpen"
                      class="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl max-h-60 overflow-y-auto py-2 top-full left-0 dropdown-scroll"
                    >
                      <li 
                        v-for="district in Object.keys(districtsData)" 
                        :key="district"
                        @click="selectDistrict(district)"
                        class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                        :class="form.district === district ? 'bg-blue-50 text-[#2FA4D9] font-medium' : ''"
                      >
                        {{ district }}
                      </li>
                    </ul>
                  </Transition>
                </div>
              </div>
              <div class="flex flex-col gap-1.5 dropdown-container">
                <label class="text-sm font-semibold text-gray-700">{{ copy.municipalityLabel }}</label>
                <div class="relative w-full">
                  <div 
                    @click="if(form.district) { municipalityDropdownOpen = !municipalityDropdownOpen; districtDropdownOpen = false }"
                    :class="['w-full bg-white border-none rounded-full px-5 py-3 text-sm focus:outline-none transition-all flex justify-between items-center border border-transparent', !form.district ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:border-gray-200', municipalityDropdownOpen ? 'border-[#2FA4D9] ring-1 ring-[#2FA4D9]' : '', form.municipality === '' ? 'text-gray-400' : 'text-gray-800']"
                  >
                    <span class="truncate pr-4">{{ form.municipality || copy.municipalityPlaceholder }}</span>
                    <svg class="w-4 h-4 text-gray-400 shrink-0 transition-transform" :class="municipalityDropdownOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>

                  <Transition name="fade">
                    <ul 
                      v-if="municipalityDropdownOpen"
                      class="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl max-h-60 overflow-y-auto py-2 top-full left-0 dropdown-scroll"
                    >
                      <li 
                        v-for="municipality in availableMunicipalities" 
                        :key="municipality"
                        @click="selectMunicipality(municipality)"
                        class="px-5 py-2.5 text-sm text-gray-800 hover:bg-gray-50 cursor-pointer transition-colors"
                        :class="form.municipality === municipality ? 'bg-blue-50 text-[#2FA4D9] font-medium' : ''"
                      >
                        {{ municipality }}
                      </li>
                    </ul>
                  </Transition>
                </div>
              </div>
            </div>

            <!-- Row 4: Visit Date -->
            <div class="flex flex-col gap-1.5 relative">
              <label class="text-sm font-semibold text-gray-700">{{ copy.dateLabel }}</label>
              <div class="relative w-full cursor-pointer" @click="openDatePicker">
                <input
                  ref="dateInputRef"
                  v-model="form.date"
                  type="datetime-local"
                  required
                   class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all"
                />
              </div>
            </div>

            <!-- Row 5: Description -->
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-semibold text-gray-700">{{ copy.descriptionLabel }} <span class="text-gray-400 font-normal">{{ copy.descriptionOptional }}</span></label>
              <textarea
                v-model="form.description"
                :placeholder="copy.descriptionPlaceholder"
                rows="3"
                class="w-full bg-white border-none rounded-[20px] px-5 py-6 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all resize-none"
              />
            </div>

            <!-- Submit Button -->
            <button 
            v-if="!submittedForm"
              type="submit"
              :disabled="!form.name.trim() || !form.phone.trim() || !form.organization.trim() || !form.district.trim() || !form.municipality.trim() || !form.date"
              class="mt-4 w-full text-white font-bold py-3.5 sm:py-4 rounded-full transition-all shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
              :class="!form.name.trim() ||  !form.municipality.trim() || !form.date  ? 'bg-[#2C91C766] text-gray-500 cursor-not-allowed'
             : 'bg-primary hover:bg-[#258ab8] text-white hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer' "
            >
              <span v-if="submitting" class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span v-else>{{ copy.submit }}</span>
            </button>
          </form>
        </div>

        <!-- Success Screen View -->
        <div v-else class="flex flex-col items-center justify-center text-center py-10 h-full animate-fadeIn">
          <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6 shadow-sm border-2 border-white animate-scaleUp">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 class="text-2xl font-extrabold text-[#1F2937] mb-2">{{ copy.successTitle }}</h3>
          <p class="text-gray-500 max-w-sm mb-8 leading-relaxed text-sm sm:text-base">
            {{ copy.successPrefix }} <strong class="text-gray-800">{{ form.name }}</strong>{{ copy.successSuffix }}
          </p>
          <button 
            @click="resetForm"
            class="px-8 py-3 bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-bold rounded-full transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 text-sm sm:text-base"
          >
            {{ copy.submitAnother }}
          </button>
        </div>

      </div>
    </div>

      <div ref="facebookWrapRef" class="mx-auto w-full max-w-[500px] shrink-0 xl:mx-0 xl:w-[500px]">
        <div class="overflow-hidden rounded-[32px] border border-gray-100 bg-white shadow-lg lg:h-[600px]">
          <iframe
            :key="facebookEmbedWidth"
            :src="facebookEmbedSrc"
            :width="facebookEmbedWidth"
            height="600"
            class="block h-[600px] w-full"
            style="border: none"
            scrolling="auto"
            frameborder="0"
            allowfullscreen="true"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            :title="copy.facebookTitle"
          />
        </div>

        <!-- Message / Page actions -->
        <div class="mt-3 flex flex-col gap-2">
          <a
            :href="facebookMessengerUrl"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="copy.messengerAria"
            class="flex w-full items-center justify-center gap-2 rounded-full bg-[#0084FF] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0072DB] hover:shadow-lg active:scale-[0.99]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.3 2.246.464 3.443.464 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963-3.055-3.26-5.963 3.26L10.732 8.1l3.131 3.26L19.752 8.1l-6.561 6.863z" />
            </svg>
            {{ copy.sendMessage }}
          </a>
          <a
            :href="facebookPageUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-gray-500 transition-colors hover:text-[#1877F2]"
          >
            {{ copy.viewFacebookPage }}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue';
import visitIllustration from "@/assets/img/physical_visit.jpg";
import { useFormStore } from "#imports";
import { useCustomToast } from "@/composables/useCustomToast";
import { useHomeContentStore } from "~/stores/homeContent";

const formStore = useFormStore();
const { Toast } = useCustomToast();

const homeContentStore = useHomeContentStore();
const copy = computed(() => homeContentStore.content.visit);

const FACEBOOK_PAGE_USERNAME = "ghunsaghusa";

const facebookPageUrl = `https://www.facebook.com/${FACEBOOK_PAGE_USERNAME}`;
const facebookMessengerUrl = `https://m.me/${FACEBOOK_PAGE_USERNAME}`;

// Facebook's Like Box (plugins/likebox.php) was deprecated in 2015 and now
// returns HTTP 400, which rendered as an empty panel. The Page Plugin
// (plugins/page.php) is its supported replacement; `tabs=timeline` gives
// the scrollable feed.
// The Page Plugin renders its content at exactly the `width` it is asked for
// and does NOT reflow, so a hard-coded 500 was cut off inside the ~348px
// iframe a phone gives it. Measure the container instead and ask Facebook for
// that width, clamped to the 180-500 range the plugin supports.
const FB_MIN_WIDTH = 180;
const FB_MAX_WIDTH = 500;

const facebookWrapRef = ref<HTMLElement | null>(null);
const facebookEmbedWidth = ref(FB_MAX_WIDTH);

const measureFacebookWidth = () => {
  const el = facebookWrapRef.value;
  if (!el) return;
  const w = Math.round(el.clientWidth);
  if (!w) return;
  facebookEmbedWidth.value = Math.min(FB_MAX_WIDTH, Math.max(FB_MIN_WIDTH, w));
};

let facebookResizeObserver: ResizeObserver | null = null;

const facebookEmbedSrc = computed(
  () =>
    "https://www.facebook.com/plugins/page.php" +
    `?href=${encodeURIComponent(facebookPageUrl)}` +
    "&tabs=timeline" +
    `&width=${facebookEmbedWidth.value}` +
    "&height=600" +
    "&small_header=false" +
    "&adapt_container_width=true" +
    "&hide_cover=false" +
    "&show_facepile=true",
);

const form = reactive({
  name: '',
  phone: '',
  organization: '',
  district: '',
  municipality: '',
  date: '',
  description: ''
});

const dateInputRef = ref<HTMLInputElement | null>(null)

const openDatePicker = () => {
  dateInputRef.value?.showPicker()
}

const districtsData: Record<string, string[]> = {

  // === PROVINCE 1 (Koshi Province) ===
  'Taplejung': ['Phungling Municipality', 'Sidingba Rural Municipality', 'Meringden Rural Municipality', 'Mikwakhola Rural Municipality', 'Phaktanglung Rural Municipality', 'Maiwakhola Rural Municipality', 'Sirijangha Rural Municipality', 'Pathivara Yangwarak Rural Municipality'],
  'Panchthar': ['Phidim Municipality', 'Hilihang Rural Municipality', 'Tumbewa Rural Municipality', 'Miklajung Rural Municipality', 'Kummayak Rural Municipality', 'Phalelung Rural Municipality', 'Yangwarak Rural Municipality'],
  'Ilam': ['Ilam Municipality', 'Deumai Municipality', 'Mai Municipality', 'Suryodaya Municipality', 'Chulachuli Rural Municipality', 'Rong Rural Municipality', 'Sandakpur Rural Municipality', 'Maijogmai Rural Municipality', 'Mangsebung Rural Municipality'],
  'Jhapa': ['Mechinagar Municipality', 'Bhadrapur Municipality', 'Birtamod Municipality', 'Damak Municipality', 'Kankai Municipality', 'Shivasatakshi Municipality', 'Arjundhara Municipality', 'Gauradaha Municipality', 'Haldibari Municipality', 'Kamal Rural Municipality', 'Budhabare Rural Municipality', 'Jhapa Rural Municipality'],
  'Morang': ['Biratnagar Metropolitan City', 'Urlabari Municipality', 'Pathari Shanischare Municipality', 'Sundarharaicha Municipality', 'Belbari Municipality', 'Letang Municipality', 'Rangeli Municipality', 'Ratuwamai Municipality', 'Budhiganga Rural Municipality', 'Gramthan Rural Municipality', 'Katahari Rural Municipality', 'Kerabari Rural Municipality', 'Miklajung Rural Municipality'],
  'Sunsari': ['Inaruwa Municipality', 'Dharan Sub-Metropolitan City', 'Itahari Sub-Metropolitan City', 'Duhabi Municipality', 'Barahkshetra Municipality', 'Ramdhuni Municipality', 'Harinagar Rural Municipality', 'Koshi Rural Municipality', 'Bhokraha Narsingh Rural Municipality', 'Gadhi Rural Municipality'],
  'Dhankuta': ['Dhankuta Municipality', 'Pakhribas Municipality', 'Mahalaxmi Municipality', 'Sangurigadhi Rural Municipality', 'Chhathar Jorpati Rural Municipality', 'Shahidbhumi Rural Municipality'],
  'Terhathum': ['Myanglung Municipality', 'Laligurans Municipality', 'Phedap Rural Municipality', 'Chhathar Rural Municipality', 'Aathrai Tribeni Rural Municipality'],
  'Sankhuwasabha': ['Khandbari Municipality', 'Chainpur Municipality', 'Dharmadevi Municipality', 'Madi Municipality', 'Panchkhapan Municipality', 'Bhotkhola Rural Municipality', 'Chichila Rural Municipality', 'Makalu Rural Municipality', 'Sabhapokhari Rural Municipality'],
  'Bhojpur': ['Bhojpur Municipality', 'Shadananda Municipality', 'Arun Rural Municipality', 'Hatuwagadhi Rural Municipality', 'Pauwadungma Rural Municipality', 'Ramprasad Rai Rural Municipality', 'Salpasilichho Rural Municipality', 'Tyamke Yuwa Rural Municipality'],
  'Solukhumbu': ['Solu Dudhkunda Municipality', 'Namche Rural Municipality', 'Sotang Rural Municipality', 'Thulung Dudhkoshi Rural Municipality', 'Mapya Dudhkoshi Rural Municipality', 'Necha Salyan Rural Municipality', 'Likhu Pike Rural Municipality', 'Mahakulung Rural Municipality', 'Khumbupasanglahmu Rural Municipality'],
  'Okhaldhunga': ['Okhaldhunga Municipality', 'Siddhicharan Municipality', 'Champadevi Rural Municipality', 'Chisankhugadhi Rural Municipality', 'Khijidemba Rural Municipality', 'Molung Rural Municipality', 'Sunkoshi Rural Municipality'],
  'Khotang': ['Diktel Rupakot Majhuwagadhi Municipality', 'Halesi Tuwachung Municipality', 'Khotehang Rural Municipality', 'Ainselukhark Rural Municipality', 'Barahpokhari Rural Municipality', 'Diprung Chuichumba Rural Municipality', 'Jantedhunga Rural Municipality', 'Kepilasgadhi Rural Municipality', 'Rawabesi Rural Municipality', 'Sakela Rural Municipality'],
  'Udayapur': ['Triyuga Municipality', 'Katari Municipality', 'Chaudandigadhi Municipality', 'Belaka Municipality', 'Udayapurgadhi Rural Municipality', 'Tapli Rural Municipality', 'Rautamai Rural Municipality'],

  // === PROVINCE 2 (Madhesh Province) ===
  'Saptari': ['Rajbiraj Municipality', 'Kanchanrup Municipality', 'Dakneshwori Municipality', 'Shambhunath Municipality', 'Hanumannagar Kankalini Municipality', 'Surunga Municipality', 'Balan-Bihul Rural Municipality', 'Bishnupur Rural Municipality', 'Chhinnamasta Rural Municipality', 'Mahadeva Rural Municipality', 'Rupani Rural Municipality', 'Tilathi Koiladi Rural Municipality', 'Tirhut Rural Municipality'],
  'Siraha': ['Siraha Municipality', 'Lahan Municipality', 'Dhangadhimai Municipality', 'Golbazar Municipality', 'Mirchaiya Municipality', 'Karjanha Municipality', 'Sukhipur Municipality', 'Arnama Rural Municipality', 'Aurahi Rural Municipality', 'Bariyarpatti Rural Municipality', 'Bhagawanpur Rural Municipality', 'Bishnupur Rural Municipality', 'Kalyanpur Rural Municipality', 'Lakshmipur Patari Rural Municipality', 'Mahuwa Rural Municipality', 'Naraha Rural Municipality', 'Nawarajpur Rural Municipality', 'Sakhuwa Prasauni Rural Municipality'],
  'Dhanusa': ['Janakpur Sub-Metropolitan City', 'Dhanusadham Municipality', 'Mithila Municipality', 'Sahidnagar Municipality', 'Chhireshwornath Municipality', 'Ganeshman Charnath Municipality', 'Hansapur Municipality', 'Kamala Municipality', 'Mithila Bihari Municipality', 'Nagarain Municipality', 'Bideha Rural Municipality', 'Dhanauji Rural Municipality', 'Janaknandini Rural Municipality', 'Lakshminiya Rural Municipality', 'Mukhiyapatti Musharniya Rural Municipality', 'Shankarpur Rural Municipality', 'Vishnu Rural Municipality'],
  'Mahottari': ['Jaleshwar Municipality', 'Bardibas Municipality', 'Gaushala Municipality', 'Loharpatti Municipality', 'Manara Shiswa Municipality', 'Matihani Municipality', 'Ramgopalpur Municipality', 'Aurahi Rural Municipality', 'Balwa Rural Municipality', 'Bhangaha Rural Municipality', 'Ekdanra Rural Municipality', 'Mahottari Rural Municipality', 'Pipra Rural Municipality', 'Samsi Rural Municipality', 'Sonama Rural Municipality'],
  'Sarlahi': ['Malangawa Municipality', 'Barahathawa Municipality', 'Haripur Municipality', 'Hariwan Municipality', 'Ishworpur Municipality', 'Kaudena Rural Municipality', 'Basbariya Rural Municipality', 'Balara Rural Municipality', 'Brahmapuri Rural Municipality', 'Chakraghatta Rural Municipality', 'Chandranagar Rural Municipality', 'Dhankaul Rural Municipality', 'Godaita Rural Municipality', 'Haripurwa Rural Municipality', 'Lalbandi Municipality', 'Parsa Rural Municipality', 'Ramnagar Rural Municipality', 'Bishnu Rural Municipality'],
  'Rautahat': ['Gaur Municipality', 'Baudhimai Municipality', 'Brindaban Municipality', 'Chandrapur Municipality', 'Dewahi Gonahi Municipality', 'Garuda Municipality', 'Gadhimai Municipality', 'Gujara Municipality', 'Ishanath Municipality', 'Katahariya Municipality', 'Madhav Narayan Municipality', 'Maulapur Municipality', 'Paroha Municipality', 'Phatuwa Bijayapur Municipality', 'Rajdevi Municipality', 'Rajpur Municipality', 'Durga Bhagwati Rural Municipality', 'Yamunamai Rural Municipality'],
  'Bara': ['Kalaiya Sub-Metropolitan City', 'Jitpur Simara Sub-Metropolitan City', 'Nijgadh Municipality', 'Prasauni Municipality', 'Devtal Municipality', 'Karaiyamai Municipality', 'Pheta Rural Municipality', 'Adarsha Kotwal Rural Municipality', 'Baragadhi Rural Municipality', 'Bawani Rural Municipality', 'Bishrampur Rural Municipality', 'Chakrabarti Rural Municipality', 'Chhireshwor Rural Municipality', 'Kolhabi Rural Municipality', 'Mahagadhimai Municipality', 'Parwanipur Rural Municipality', 'Pacharauta Rural Municipality', 'Simraungadh Rural Municipality', 'Suwarna Rural Municipality'],
  'Parsa': ['Birgunj Metropolitan City', 'Bahudarmai Municipality', 'Parsagadhi Municipality', 'Pokhariya Municipality', 'Bindabasini Rural Municipality', 'Chhireshwor Nirmal Rural Municipality', 'Dhobini Rural Municipality', 'Jagarnathpur Rural Municipality', 'Jirabhawani Rural Municipality', 'Kalikamai Rural Municipality', 'Pakahamainpur Rural Municipality', 'Paterwasugauli Rural Municipality', 'Pipladi Rural Municipality', 'Sakhuwa Prasauni Rural Municipality', 'Saugyam Rural Municipality', 'Thori Rural Municipality'],

  // === BAGMATI PROVINCE ===
  'Kathmandu': ['Kathmandu Metropolitan City', 'Kirtipur Municipality', 'Gokarneshwor Municipality', 'Chandragiri Municipality', 'Tokha Municipality', 'Tarakeshwar Municipality', 'Budhanilkantha Municipality', 'Kageshwori Manohara Municipality', 'Nagarjun Municipality', 'Shankharapur Municipality'],
  'Lalitpur': ['Lalitpur Metropolitan City', 'Godawari Municipality', 'Mahalaxmi Municipality', 'Bagmati Rural Municipality', 'Konjyosom Rural Municipality'],
  'Bhaktapur': ['Bhaktapur Municipality', 'Suryabinayak Municipality', 'Madhyapur Thimi Municipality', 'Changunarayan Municipality'],
  'Sindhupalchok': ['Chautara Sangachokgadhi Municipality', 'Melamchi Municipality', 'Bahrabise Municipality', 'Barhabise Municipality', 'Bhotekoshi Rural Municipality', 'Helambu Rural Municipality', 'Indrawati Rural Municipality', 'Jugal Rural Municipality', 'Lisankhu Pakhar Rural Municipality', 'Panchpokhari Thangpal Rural Municipality', 'Sunkoshi Rural Municipality', 'Tripurasundari Rural Municipality'],
  'Kavrepalanchok': ['Dhulikhel Municipality', 'Banepa Municipality', 'Panauti Municipality', 'Nala Rural Municipality', 'Bethanchok Rural Municipality', 'Bhumlu Rural Municipality', 'Chaurideurali Rural Municipality', 'Khanikhola Rural Municipality', 'Mahabharat Rural Municipality', 'Mandandeupur Rural Municipality', 'Namobuddha Municipality', 'Panchkhal Municipality', 'Roshi Rural Municipality', 'Temal Rural Municipality'],
  'Rasuwa': ['Uttargaya Rural Municipality', 'Aamachhodingmo Rural Municipality', 'Kalika Rural Municipality', 'Gosaikunda Rural Municipality', 'Naukunda Rural Municipality'],
  'Nuwakot': ['Bidur Municipality', 'Belkotgadhi Municipality', 'Dupcheshwar Rural Municipality', 'Kakani Rural Municipality', 'Kispang Rural Municipality', 'Likhu Rural Municipality', 'Myagang Rural Municipality', 'Panchakanya Rural Municipality', 'Shivapuri Rural Municipality', 'Suryagadhi Rural Municipality', 'Tadi Rural Municipality', 'Tarkeshwar Rural Municipality'],
  'Dhading': ['Nilkantha Municipality', 'Dhunibesi Municipality', 'Gajuri Rural Municipality', 'Gangajamuna Rural Municipality', 'Galchi Rural Municipality', 'Jwalamukhi Rural Municipality', 'Khaniyabash Rural Municipality', 'Netrawati Dabjong Rural Municipality', 'Rubi Valley Rural Municipality', 'Siddhalek Rural Municipality', 'Thakre Rural Municipality', 'Tripura Sundari Rural Municipality'],
  'Makwanpur': ['Hetauda Sub-Metropolitan City', 'Thaha Municipality', 'Bhimphedi Rural Municipality', 'Bagmati Rural Municipality', 'Bakaiya Rural Municipality', 'Kailash Rural Municipality', 'Manahari Rural Municipality', 'Makwanpurgadhi Rural Municipality', 'Indrasarowar Rural Municipality', 'Raksirang Rural Municipality'],
  'Ramechhap': ['Manthali Municipality', 'Ramechhap Municipality', 'Doramba Rural Municipality', 'Gokulganga Rural Municipality', 'Khandadevi Rural Municipality', 'Khimti Rural Municipality', 'Likhu Tamakoshi Rural Municipality', 'Sunapati Rural Municipality'],
  'Dolakha': ['Bhimeshwar Municipality', 'Jiri Municipality', 'Baiteshwar Rural Municipality', 'Bigu Rural Municipality', 'Gaurishankar Rural Municipality', 'Kalinchok Rural Municipality', 'Melung Rural Municipality', 'Sailung Rural Municipality', 'Tamakoshi Rural Municipality'],
  'Sindhuli': ['Kamalamai Municipality', 'Dudhauli Municipality', 'Golanjor Rural Municipality', 'Hariharpurgadhi Rural Municipality', 'Marin Rural Municipality', 'Phikkal Rural Municipality', 'Sunkoshi Rural Municipality', 'Tinpatan Rural Municipality'],
  'Chitwan': ['Bharatpur Metropolitan City', 'Ratnanagar Municipality', 'Rapti Municipality', 'Khairahani Municipality', 'Kalika Municipality', 'Madi Municipality', 'Ichchhakamana Rural Municipality'],

  // === GANDAKI PROVINCE ===
  'Kaski': ['Pokhara Metropolitan City', 'Annapurna Rural Municipality', 'Machhapuchchhre Rural Municipality', 'Madi Rural Municipality', 'Rupa Rural Municipality'],
  'Tanahun': ['Bhanu Municipality', 'Vyas Municipality', 'Shuklagandaki Municipality', 'Byas Municipality', 'Bandipur Rural Municipality', 'Ghiring Rural Municipality', 'Myagde Rural Municipality', 'Rhishing Rural Municipality', 'Rishing Rural Municipality', 'Devghat Rural Municipality', 'Anbukhaireni Rural Municipality'],
  'Syangja': ['Waling Municipality', 'Putalibazar Municipality', 'Chapakot Municipality', 'Arjunchaupari Rural Municipality', 'Aandhikhola Rural Municipality', 'Biruwa Rural Municipality', 'Harinas Rural Municipality', 'Kaligandaki Rural Municipality', 'Phedikhola Rural Municipality'],
  'Lamjung': ['Besishahar Municipality', 'Madhya Nepal Municipality', 'Rainas Municipality', 'Sundarbazar Municipality', 'Dordi Rural Municipality', 'Dudhpokhari Rural Municipality', 'Kwholasothar Rural Municipality', 'Marsyangdi Rural Municipality'],
  'Gorkha': ['Gorkha Municipality', 'Palungtar Municipality', 'Arughat Rural Municipality', 'Arpak Dudhpokhari Rural Municipality', 'Bhimsen Gorkha Rural Municipality', 'Barpak Sulikot Rural Municipality', 'Chum Nubri Rural Municipality', 'Dharche Rural Municipality', 'Gandaki Rural Municipality', 'Sulikot Rural Municipality', 'Tsum Nubri Rural Municipality'],
  'Manang': ['Chame Rural Municipality', 'Narphu Rural Municipality', 'Narshon Rural Municipality', 'Nasong Rural Municipality'],
  'Mustang': ['Lomanthang Rural Municipality', 'Thasang Rural Municipality', 'Dalome Rural Municipality', 'Gharapjhong Rural Municipality', 'Waragung Muktikhsetra Rural Municipality'],
  'Myagdi': ['Beni Municipality', 'Annapurna Rural Municipality', 'Dhaulagiri Rural Municipality', 'Mangala Rural Municipality', 'Malika Rural Municipality', 'Raghuganga Rural Municipality'],
  'Baglung': ['Baglung Municipality', 'Dhorpatan Municipality', 'Bareng Rural Municipality', 'Badhakaastala Rural Municipality', 'Galkot Municipality', 'Jaimuni Municipality', 'Kanthekhola Rural Municipality', 'Nisikhola Rural Municipality', 'Tara Hill Rural Municipality', 'Taman Khola Rural Municipality'],
  'Parbat': ['Kushma Municipality', 'Phalewas Municipality', 'Bihadi Rural Municipality', 'Jaljala Rural Municipality', 'Modi Rural Municipality', 'Mahashila Rural Municipality', 'Painyu Rural Municipality'],
  'Nawalpur': ['Kawasoti Municipality', 'Devchuli Municipality', 'Bulingtar Rural Municipality', 'Gaindakot Municipality', 'Hupsekot Municipality', 'Madhyabindu Municipality', 'Baudikhel Rural Municipality'],
  'Nawalparasi (East)': ['Kawasoti Municipality', 'Devchuli Municipality', 'Bulingtar Rural Municipality', 'Gaindakot Municipality', 'Hupsekot Municipality', 'Madhyabindu Municipality'],

  // === LUMBINI PROVINCE ===
  'Rupandehi': ['Butwal Sub-Metropolitan City', 'Bhairahawa (Siddharthanagar) Municipality', 'Tilottama Municipality', 'Devdaha Municipality', 'Lumbini Sanskritik Municipality', 'Marchawari Rural Municipality', 'Maya Devi Rural Municipality', 'Omsatiya Rural Municipality', 'Rohini Rural Municipality', 'Sammarimai Rural Municipality', 'Siyari Rural Municipality', 'Suddhodhan Rural Municipality', 'Kotahimai Rural Municipality', 'Gaidahawa Rural Municipality', 'Kanchan Rural Municipality', 'Mayadevi Rural Municipality', 'Sainamaina Municipality', 'Shudhodhan Rural Municipality', 'Millard Union Rural Municipality'],
  'Kapilvastu': ['Kapilvastu Municipality', 'Banganga Municipality', 'Buddhabhumi Municipality', 'Bijaynagar Rural Municipality', 'Krishnanagar Municipality', 'Maharajgunj Municipality', 'Mayadevi Rural Municipality', 'Shivaraj Municipality', 'Suddhodhan Rural Municipality', 'Yashodhara Rural Municipality'],
  'Nawalparasi (West)': ['Sunwal Municipality', 'Palhi Nandan Rural Municipality', 'Pratappur Rural Municipality', 'Ramgram Municipality', 'Sarawal Rural Municipality', 'Susta Rural Municipality'],
  'Arghakhanchi': ['Sandhikharka Municipality', 'Sitganga Municipality', 'Bhumikasthan Municipality', 'Chhatradev Rural Municipality', 'Malarani Rural Municipality', 'Panini Rural Municipality'],
  'Gulmi': ['Resunga Municipality', 'Musikot Municipality', 'Chandrakot Rural Municipality', 'Chatrakot Rural Municipality', 'Dhurkot Rural Municipality', 'Gulmidarbar Rural Municipality', 'Isma Rural Municipality', 'Kaligandaki Rural Municipality', 'Malika Rural Municipality', 'Ruru Rural Municipality', 'Satyawati Rural Municipality'],
  'Palpa': ['Tansen Municipality', 'Rampur Municipality', 'Bagnaskali Rural Municipality', 'Mathagadhi Rural Municipality', 'Naubahini Rural Municipality', 'Nisdi Rural Municipality', 'Purbakhola Rural Municipality', 'Rainadevi Chhahara Rural Municipality', 'Ribdikot Rural Municipality', 'Rivan Rural Municipality', 'Tinau Rural Municipality'],
  'Dang': ['Tulsipur Sub-Metropolitan City', 'Ghorahi Sub-Metropolitan City', 'Lamahi Municipality', 'Banglachuli Rural Municipality', 'Dangisharan Rural Municipality', 'Gadhawa Rural Municipality', 'Rajpur Rural Municipality', 'Rapti Rural Municipality', 'Shantinagar Rural Municipality', 'Babai Rural Municipality'],
  'Pyuthan': ['Pyuthan Municipality', 'Sworgadwary Municipality', 'Airawati Rural Municipality', 'Gaumukhi Rural Municipality', 'Jhimruk Rural Municipality', 'Lungri Rural Municipality', 'Mandavi Rural Municipality', 'Naubahini Rural Municipality', 'Sarumarani Rural Municipality'],
  'Rolpa': ['Rolpa Municipality', 'Libang Municipality', 'Duikholi Rural Municipality', 'Gangadeva Rural Municipality', 'Madi Rural Municipality', 'Pariwartan Rural Municipality', 'Runtigadhi Rural Municipality', 'Sanibheri Rural Municipality', 'Sunchhahari Rural Municipality', 'Tribeni Rural Municipality'],
  'Eastern Rukum': ['Putha Uttarganga Rural Municipality', 'Sisne Rural Municipality'],
  'Banke': ['Nepalgunj Sub-Metropolitan City', 'Kohalpur Municipality', 'Baijnath Rural Municipality', 'Duduwa Rural Municipality', 'Janki Rural Municipality', 'Khajura Rural Municipality', 'Narainapur Rural Municipality', 'Rapti Sonari Rural Municipality'],
  'Bardiya': ['Gulariya Municipality', 'Madhuwan Municipality', 'Rajapur Municipality', 'Thakurbaba Municipality', 'Badhaiyatal Rural Municipality', 'Bansgadhi Municipality', 'Barbardiya Municipality', 'Geruwa Rural Municipality'],

  // === KARNALI PROVINCE ===
  'Surkhet': ['Birendranagar Municipality', 'Bheriganga Municipality', 'Gurbhakot Municipality', 'Lekbeshi Municipality', 'Chaukune Rural Municipality', 'Chingad Rural Municipality', 'Barahatal Rural Municipality', 'Panchapuri Municipality', 'Simta Rural Municipality'],
  'Dailekh': ['Narayan Municipality', 'Dullu Municipality', 'Aathabis Municipality', 'Chamunda Bindrasaini Municipality', 'Bhairabi Rural Municipality', 'Dungeshwar Rural Municipality', 'Gurans Rural Municipality', 'Mahabu Rural Municipality', 'Naumule Rural Municipality', 'Thatikandh Rural Municipality'],
  'Jajarkot': ['Bheri Municipality', 'Chhedagad Municipality', 'Barekot Rural Municipality', 'Junichande Rural Municipality', 'Kuse Rural Municipality', 'Nalagad Municipality', 'Shiwalaya Rural Municipality', 'Tribeni Rural Municipality'],
  'Western Rukum': ['Musikot Municipality', 'Aathbiskot Municipality', 'Banfikot Rural Municipality', 'Bhume Rural Municipality', 'Chaurjahari Municipality', 'Maikot Rural Municipality', 'Sani Triveni Rural Municipality'],
  'Salyan': ['Bangad Kupinde Municipality', 'Sharada Municipality', 'Bagchaur Municipality', 'Darma Rural Municipality', 'Kalimati Rural Municipality', 'Kapurkot Rural Municipality', 'Kumakh Rural Municipality', 'Siddha Kumakh Rural Municipality', 'Tribune Rural Municipality'],
  'Dolpa': ['Thuli Bheri Municipality', 'Dunai Municipality', 'Chharka Tangsong Rural Municipality', 'Dolpa Buddha Rural Municipality', 'Jagadulla Rural Municipality', 'Kaike Rural Municipality', 'Mudkechula Rural Municipality', 'Shey Phoksundo Rural Municipality', 'Tripurasundari Rural Municipality'],
  'Mugu': ['Chhayanath Rara Municipality', 'Khatyad Rural Municipality', 'Mugum Karmarong Rural Municipality', 'Soru Rural Municipality'],
  'Humla': ['Simkot Rural Municipality', 'Adanchuli Rural Municipality', 'Chankheli Rural Municipality', 'Kharpunath Rural Municipality', 'Namkha Rural Municipality', 'Sarkegad Rural Municipality', 'Tanjakot Rural Municipality'],
  'Jumla': ['Chandannath Municipality', 'Guthichaur Rural Municipality', 'Hima Rural Municipality', 'Kanaka Sundari Rural Municipality', 'Patarasi Rural Municipality', 'Sinja Rural Municipality', 'Tatopani Rural Municipality', 'Tila Rural Municipality'],
  'Kalikot': ['Khandachakra Municipality', 'Maharakot Rural Municipality', 'Palata Rural Municipality', 'Pachaljharana Rural Municipality', 'Raskot Municipality', 'Sanni Triveni Rural Municipality', 'Shubha Kalika Municipality', 'Tilagufa Municipality'],

  // === SUDURPASHCHIM PROVINCE ===
  'Kailali': ['Dhangadhi Sub-Metropolitan City', 'Tikapur Municipality', 'Godawari Municipality', 'Bhajani Municipality', 'Ghodaghodi Municipality', 'Jorayal Rural Municipality', 'Kailari Rural Municipality', 'Bardagoriya Rural Municipality', 'Chure Rural Municipality', 'Gauriganga Municipality', 'Janaki Rural Municipality', 'Lamki Chuha Municipality', 'Mohanyal Rural Municipality', 'Pachferi Rural Municipality'],
  'Kanchanpur': ['Mahendranagar Municipality', 'Belauri Municipality', 'Bhimdatta Municipality', 'Punarbas Municipality', 'Shuklaphanta Municipality', 'Bedkot Municipality', 'Laljhadi Rural Municipality', 'Krishnapur Municipality', 'Beldandi Rural Municipality', 'Nawadurga Rural Municipality'],
  'Dadeldhura': ['Amargadhi Municipality', 'Parashuram Municipality', 'Aalital Rural Municipality', 'Bhageshwar Rural Municipality', 'Ganyapadhura Rural Municipality', 'Navadurga Rural Municipality', 'Ajayameru Rural Municipality'],
  'Doti': ['Dipayal Silgadhi Municipality', 'Shikhar Municipality', 'Aadarsha Rural Municipality', 'Badikedar Rural Municipality', 'Bogtan Fudsil Rural Municipality', 'Jorayal Rural Municipality', 'K.I. Singh Rural Municipality', 'Purbichauki Rural Municipality', 'Sayal Rural Municipality'],
  'Achham': ['Mangalsen Municipality', 'Camadanda Rural Municipality', 'Dhakari Rural Municipality', 'Bannigadhi Jayagadh Rural Municipality', 'Mellekh Rural Municipality', 'Panchadeval Binayak Municipality', 'Ramaroshan Rural Municipality', 'Sanfebagar Municipality', 'Turmakhand Rural Municipality'],
  'Bajura': ['Budhinanda Municipality', 'Badimalika Municipality', 'Himali Rural Municipality', 'Jagannath Rural Municipality', 'Khaptad Chhededaha Rural Municipality', 'Pandusain Rural Municipality', 'Swami Kartik Khapar Rural Municipality', 'Triveni Rural Municipality'],
  'Bajhang': ['Bungal Municipality', 'Bitthadchir Rural Municipality', 'Chhanna Rural Municipality', 'Durgathali Rural Municipality', 'Jayaprithvi Municipality', 'Kedarsyu Rural Municipality', 'Khaptadchhanna Rural Municipality', 'Masta Rural Municipality', 'Saipal Rural Municipality', 'Surma Rural Municipality', 'Talkot Rural Municipality', 'Thalara Rural Municipality'],
  'Baitadi': ['Dasharathchand Municipality', 'Patan Municipality', 'Dilasaini Rural Municipality', 'Dogdakedar Rural Municipality', 'Melauli Rural Municipality', 'Purchaudi Municipality', 'Shivanath Rural Municipality', 'Sigas Rural Municipality', 'Surnaya Rural Municipality'],
  'Darchula': ['Shailyashikhar Municipality', 'Naugad Rural Municipality', 'Duhun Rural Municipality', 'Apihimal Rural Municipality', 'Marma Rural Municipality', 'Malikarjun Rural Municipality', 'Lekam Rural Municipality', 'Byas Rural Municipality'],
};

const availableMunicipalities = computed(() => {
  return form.district ? districtsData[form.district] || [] : [];
});

watch(() => form.district, () => {
  form.municipality = '';
});

// Custom dropdown logic
const districtDropdownOpen = ref(false);
const municipalityDropdownOpen = ref(false);

const selectDistrict = (district: string) => {
  form.district = district;
  districtDropdownOpen.value = false;
};

const selectMunicipality = (municipality: string) => {
  form.municipality = municipality;
  municipalityDropdownOpen.value = false;
};

// Close dropdowns when clicking outside
const closeDropdowns = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  if (!target.closest('.dropdown-container')) {
    districtDropdownOpen.value = false;
    municipalityDropdownOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', closeDropdowns);

  measureFacebookWidth();
  if (typeof ResizeObserver !== 'undefined' && facebookWrapRef.value) {
    facebookResizeObserver = new ResizeObserver(measureFacebookWidth);
    facebookResizeObserver.observe(facebookWrapRef.value);
  }
});

onUnmounted(() => {
  document.removeEventListener('click', closeDropdowns);
  facebookResizeObserver?.disconnect();
  facebookResizeObserver = null;
});

const submitting = ref(false);
const submitted = ref(false);

const handleSubmit = async () => {
  submitting.value = true;

  try {
    await formStore.submitScheduleVisit({
      name: form.name,
      phone: form.phone,
      organization: form.organization,
      district: form.district,
      municipality: form.municipality,
      date: form.date.replace('T', ' '),
      description: form.description,
    });

    submitted.value = true;
  } catch (err: any) {
    const message = err?.response?.data?.message || copy.value.submitError;
    Toast.error(message, {
      position: "top-right",
      autoClose: 5000,
    });
  } finally {
    submitting.value = false;
  }
};

const submittedForm = ref(false)

const resetForm = () => {
  form.name = '';
  form.phone = '';
  form.organization = '';
  form.district = '';
  form.municipality = '';
  form.date = '';
  form.description = '';
  submitted.value = false;
};
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scaleUp {
  from { transform: scale(0.8); }
  to { transform: scale(1); }
}

.animate-fadeIn {
  animation: fadeIn 0.4s ease-out forwards;
}

.animate-scaleUp {
  animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

/* Custom override for datetime calendar icon */
input[type="datetime-local"]::-webkit-calendar-picker-indicator {
  background-color: transparent;
  color: #2FA4D9;
  cursor: pointer;
  padding: 4px;
}

/* Custom Dropdown Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Custom Scrollbar for Dropdowns */
.dropdown-scroll::-webkit-scrollbar {
  width: 6px;
}
.dropdown-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.dropdown-scroll::-webkit-scrollbar-thumb {
  background-color: #cbd5e1;
  border-radius: 10px;
}
.dropdown-scroll::-webkit-scrollbar-thumb:hover {
  background-color: #94a3b8;
}
</style>
