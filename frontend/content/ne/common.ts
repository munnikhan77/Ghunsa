import type { CommonContent } from "~/interfaces/commonInterface";

export const commonContentNe: CommonContent = {
  footer: {
    logoAlt: "घुन्सा फाउण्डेशनको लोगो",
    orgNameNepali: "घुन्सा फाउण्डेशन",
    orgName: "घुन्सा फाउण्डेशन",
    headlineLead: "तपाईंको सहयोगले",
    headlineAccent: "सबथोक",
    headlineTail: "परिवर्तन गर्छ।",
    description:
      "घुन्सा क्षेत्रको मुटुमा, हरेक सहयोगको प्रभाव पुस्तौँसम्म पुग्छ। तपाईंको उदारताले शिक्षाका साधन, पूर्वाधारको स्थिरता र हिमाली समुदायका लागि उज्ज्वल भोलिको आशा दिन्छ।",
    navLinks: [
      { label: "हाम्रोबारे", to: "/about" },
      { label: "कार्यक्रमहरू", to: "/events" },
      { label: "ब्लगहरू", to: "/blogs" },
      { label: "परियोजनाहरू", to: "/projects" },
      { label: "सम्पर्क", to: "/contact" },
    ],
    // {year} is replaced with the current year, in Devanagari digits.
    copyright: "© {year} वन विन्डो प्रा. लि. सर्वाधिकार सुरक्षित।",
    designedBy: "डिजाइन तथा विकास",
    developerName: "वन विन्डो प्रा. लि.",
    developerUrl: "https://sociair.com/",
    developerLogoAlt: "वन विन्डो",
  },
  pagination: {
    previous: "अघिल्लो",
    next: "अर्को",
  },
  errorPage: {
    illustrationAlt: "४०४ चित्र",
    title: "४०४ - पृष्ठ फेला परेन",
    body: "माफ गर्नुहोस्! तपाईंले खोज्नुभएको पृष्ठ उपलब्ध छैन वा सारिएको छ।",
    backHome: "गृहपृष्ठमा फर्कनुहोस्",
  },
};
