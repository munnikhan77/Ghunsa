import type { HeaderContent } from "~/interfaces/headerInterface";

export const headerContentNe: HeaderContent = {
  orgNameNepali: "घुन्सा फाउण्डेशन",
  orgName: "घुन्सा फाउण्डेशन",
  logoAlt: "घुन्सा फाउण्डेशनको लोगो",
  contactButton: "सम्पर्क गर्नुहोस्",
  navLinks: [
    { label: "गृहपृष्ठ", to: "/" },
    { label: "कार्यक्रमहरू", to: "/events" },
    { label: "ब्लगहरू", to: "/blogs" },
    { label: "परियोजनाहरू", to: "/projects" },
    { label: "आवाजहरू", to: "/voices" },
    { label: "ग्यालरी", to: "/gallery" },
  ],
  searchPlaceholder: "यहाँ खोज्नुहोस्",
  languageSwitch: {
    ariaSwitchToEnglish: "अंग्रेजीमा बदल्नुहोस्",
    ariaSwitchToNepali: "नेपालीमा बदल्नुहोस्",
    english: "English",
    nepali: "नेपाली",
  },
  mobileMenuAria: "मेनु खोल्नुहोस्",
};
