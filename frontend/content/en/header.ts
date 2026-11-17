import type { HeaderContent } from "~/interfaces/headerInterface";

export const headerContentEn: HeaderContent = {
  orgNameNepali: "घुन्सा फाउण्डेशन",
  orgName: "Ghunsa Foundation",
  logoAlt: "Ghunsa Foundation Logo",
  contactButton: "Contact us",
  navLinks: [
    { label: "Home", to: "/" },
    { label: "Events", to: "/events" },
    { label: "Blogs", to: "/blogs" },
    { label: "Projects", to: "/projects" },
    { label: "Voices", to: "/voices" },
    { label: "Gallery", to: "/gallery" },
  ],
  searchPlaceholder: "Search here",
  languageSwitch: {
    ariaSwitchToEnglish: "Switch to English",
    ariaSwitchToNepali: "Switch to Nepali",
    english: "English",
    nepali: "Nepali",
  },
  mobileMenuAria: "Toggle navigation menu",
};
