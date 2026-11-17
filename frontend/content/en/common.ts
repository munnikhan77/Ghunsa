import type { CommonContent } from "~/interfaces/commonInterface";

export const commonContentEn: CommonContent = {
  footer: {
    logoAlt: "Ghunsa Foundation Logo",
    orgNameNepali: "घुन्सा फाउण्डेशन",
    orgName: "Ghunsa Foundation",
    headlineLead: "Your Support",
    headlineAccent: "Changes",
    headlineTail: "Everything.",
    description:
      "In the heart of the Ghunsa region, every contribution ripples through generations. Your kindness provides the tools for education, the stability of infrastructure, and the hope of a brighter tomorrow for mountain communities.",
    navLinks: [
      { label: "About Us", to: "/about" },
      { label: "Events", to: "/events" },
      { label: "Blogs", to: "/blogs" },
      { label: "Projects", to: "/projects" },
      { label: "Contact Us", to: "/contact" },
    ],
    // {year} is replaced with the current year at render time.
    copyright: "© {year} One Window Pvt. Ltd. All Rights Reserved.",
    designedBy: "Designed & Developed By",
    developerName: "One Window Pvt. Ltd.",
    developerUrl: "https://sociair.com/",
    developerLogoAlt: "One Window",
  },
  pagination: {
    previous: "Previous",
    next: "Next",
  },
  errorPage: {
    illustrationAlt: "404 illustration",
    title: "404 - Page Not Found",
    body: "Oops! The page you are looking for doesn't exist or has been moved.",
    backHome: "Go back to Homepage",
  },
};
