import type { HomeContent } from "~/interfaces/homeInterface";

export const homeContentNe: HomeContent = {
  hero: {
    title: "सबैका लागि, सबै ठाउँमा शिक्षा।",
    knowMore: "थप जान्नुहोस्",
    beforeAlt: "पहिले",
    afterAlt: "पछि",
  },

  blogs: {
    heading: "हाम्रा पछिल्ला ब्लगहरू",
    intro:
      "सिकाइ र प्रगतिलाई प्रेरित गर्ने कथा, विचार र अनुभवहरू साझा गर्दै।",
    viewPost: "पोस्ट हेर्नुहोस्",
    viewAll: "सबै ब्लगहरू हेर्नुहोस्",
    empty: "अहिलेसम्म कुनै ब्लग प्रकाशित भएको छैन।",
  },

  impact: {
    heading: "हाम्रो बढ्दो प्रभाव",
    intro:
      "सिकाइ र प्रगतिलाई प्रेरित गर्ने कथा, विचार र अनुभवहरू साझा गर्दै।",
    statLabels: {
      englishMedium: "अंग्रेजी माध्यम",
      enrolledStudents: "भर्ना भएका विद्यार्थी",
      nepaliMedium: "नेपाली माध्यम",
    },
  },

  map: {
    intro:
      "नेपालभर हाम्रो प्रभाव कसरी फैलिएको छ हेर्नुहोस्। विस्तृत तथ्यांक देख्न प्रत्येक प्रदेशमा कर्सर राख्नुहोस्।",
    districtColumn: "जिल्ला",
    studentsColumn: "विद्यार्थी",
    total: "जम्मा",
    districtsCount: (count) => `${count} जिल्ला`,
    provinceNames: {
      province01: "कोशी प्रदेश",
      province02: "मधेश प्रदेश",
      province03: "बागमती प्रदेश",
      province04: "गण्डकी प्रदेश",
      province05: "लुम्बिनी प्रदेश",
      province06: "कर्णाली प्रदेश",
      province07: "सुदूरपश्चिम प्रदेश",
    },
    provinceMapLabels: {
      province01: ["कोशी", "प्रदेश"],
      province02: ["मधेश", "प्रदेश"],
      province03: ["बागमती", "प्रदेश"],
      province04: ["गण्डकी", "प्रदेश"],
      province05: ["लुम्बिनी", "प्रदेश"],
      province06: ["कर्णाली", "प्रदेश"],
      province07: ["सुदूरपश्चिम", "प्रदेश"],
    },
    districtNames: {
      // Koshi
      Jhapa: "झापा",
      Morang: "मोरङ",
      Sunsari: "सुनसरी",
      Udayapur: "उदयपुर",
      Sankhuwasabha: "संखुवासभा",
      Panchthar: "पाँचथर",
      Ilam: "इलाम",
      Taplejung: "ताप्लेजुङ",
      Bhojpur: "भोजपुर",
      Okhaldhunga: "ओखलढुङ्गा",
      Dhankuta: "धनकुटा",
      Tehrathum: "तेह्रथुम",
      Khotang: "खोटाङ",
      Solukhumbu: "सोलुखुम्बु",

      // Madhesh
      Bara: "बारा",
      Parsa: "पर्सा",
      Dhanusha: "धनुषा",
      Sarlahi: "सर्लाही",
      Siraha: "सिराहा",
      Rautahat: "रौतहट",
      Mahottari: "महोत्तरी",
      Saptari: "सप्तरी",

      // Bagmati
      Kathmandu: "काठमाडौं",
      Lalitpur: "ललितपुर",
      Sindhuli: "सिन्धुली",
      Chitwan: "चितवन",
      Makawanpur: "मकवानपुर",
      Bhaktapur: "भक्तपुर",
      Nuwakot: "नुवाकोट",
      Kavrepalanchok: "काभ्रेपलाञ्चोक",
      Ramechhap: "रामेछाप",
      Dhading: "धादिङ",
      Sindhupalchok: "सिन्धुपाल्चोक",
      Dolakha: "दोलखा",
      Rasuwa: "रसुवा",

      // Gandaki
      Kaski: "कास्की",
      Tanahun: "तनहुँ",
      Syangja: "स्याङ्जा",
      "Nawalparasi (East of Bardaghat Susta)":
        "नवलपरासी (बर्दघाट सुस्ता पूर्व)",
      Gorkha: "गोरखा",
      Parbat: "पर्वत",
      Baglung: "बागलुङ",
      Lamjung: "लमजुङ",
      Myagdi: "म्याग्दी",
      Manang: "मनाङ",
      Mustang: "मुस्ताङ",

      // Lumbini
      Rupandehi: "रुपन्देही",
      Dang: "दाङ",
      Banke: "बाँके",
      Kapilvastu: "कपिलवस्तु",
      Rolpa: "रोल्पा",
      "Nawalparasi (West of Bardaghat Susta)":
        "नवलपरासी (बर्दघाट सुस्ता पश्चिम)",
      Gulmi: "गुल्मी",
      Bardiya: "बर्दिया",
      Palpa: "पाल्पा",
      Arghakhanchi: "अर्घाखाँची",
      "Rukum (East Part)": "रुकुम (पूर्वी भाग)",

      // Karnali
      Surkhet: "सुर्खेत",
      Jumla: "जुम्ला",
      Dailekh: "दैलेख",
      "Rukum (West Part)": "रुकुम (पश्चिमी भाग)",
      Salyan: "सल्यान",
      Humla: "हुम्ला",
      Kalikot: "कालिकोट",
      Jajarkot: "जाजरकोट",
      Mugu: "मुगु",
      Dolpa: "डोल्पा",

      // Sudurpaschim
      Kailali: "कैलाली",
      Kanchanpur: "कञ्चनपुर",
      Darchula: "दार्चुला",
      Baitadi: "बैतडी",
      Bajhang: "बझाङ",
      Achham: "अछाम",
      Doti: "डोटी",
      Bajura: "बाजुरा",
      Dadeldhura: "डडेल्धुरा",
    },
  },

  founder: {
    headerTitle: "हाम्रा संस्थापकबारे जान्नुहोस्",
    sectionTitle: "अनुभवबाट जन्मेको सपना",
    previousFounder: "अघिल्लो संस्थापक",
    nextFounder: "अर्को संस्थापक",
  },


  events: {
    heading: "हाम्रा कार्यक्रमहरू",
    viewAll: "सबै कार्यक्रम हेर्नुहोस्",
    cardButton: "थप जान्नुहोस्",
    empty: "अहिलेसम्म कुनै कार्यक्रम प्रकाशित भएको छैन।",
  },

  visit: {
    heading: "भौतिक भ्रमणको समय मिलाउनुहोस्",
    illustrationAlt: "घुन्सा फाउण्डेशनमा भौतिक भ्रमणको समय मिलाउनुहोस्",
    formTitle: "आवेदन विवरण",
    nameLabel: "व्यक्तिको नाम",
    namePlaceholder: "उदाहरण: राम शर्मा",
    phoneLabel: "सम्पर्क नम्बर",
    phonePlaceholder: "९८XXXXXXXX",
    phoneTitle: "कृपया १० अंकको सही फोन नम्बर राख्नुहोस्",
    organizationLabel: "पद / संस्था",
    organizationPlaceholder: "उदाहरण: प्रबन्धक",
    districtLabel: "जिल्ला",
    districtPlaceholder: "जिल्ला छान्नुहोस्",
    municipalityLabel: "नगरपालिका",
    municipalityPlaceholder: "नगरपालिका छान्नुहोस्",
    dateLabel: "भ्रमणको मिति",
    descriptionLabel: "विवरण",
    descriptionOptional: "(ऐच्छिक)",
    descriptionPlaceholder: "सन्देश...",
    submit: "भ्रमणको अनुरोध गर्नुहोस्",
    submitError:
      "तपाईंको भ्रमण अनुरोध पठाउन सकिएन। कृपया फेरि प्रयास गर्नुहोस्।",
    successTitle: "अनुरोध पठाइयो!",
    successPrefix: "धन्यवाद,",
    successSuffix:
      "। तपाईंको भ्रमण अनुरोध सफलतापूर्वक दर्ता भएको छ। हामी चाँडै तपाईंलाई सम्पर्क गर्नेछौं।",
    submitAnother: "अन्य अनुरोध पठाउनुहोस्",
    facebookTitle: "फेसबुकमा घुन्सा फाउण्डेशन",
    messengerAria: "मेसेन्जरमार्फत घुन्सा फाउण्डेशनलाई सन्देश पठाउनुहोस्",
    sendMessage: "सन्देश पठाउनुहोस्",
    viewFacebookPage: "फेसबुक पेज हेर्नुहोस्",
  },
};
