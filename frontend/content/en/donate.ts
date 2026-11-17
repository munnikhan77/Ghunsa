import type { DonateContent } from "~/interfaces/donateInterface";

export const donateContentEn: DonateContent = {
  hero: {
    headlineLine1: "Every",
    headlineLine2: "Contribution",
    headlineAccent: "Creates Change",
    intro:
      "Join our sanctuary of change. Your support directly empowers remote communities through education, healthcare, and sustainable infrastructure.",
    educationFund: "Education Fund",
    educationFundNote: "Supporting 14 schools in the region.",
    healthcareAccess: "Healthcare Access",
    healthcareAccessNote: "Healthcare teams reaching 12,000 villagers.",
  },
  form: {
    headingLead: "Make A",
    headingAccent: "Donation",
    currency: "Rs.",
    amountLabel: "Amount",
    donorNameLabel: "Donor Name",
    donorNamePlaceholder: "John Doe",
    messageLabel: "Leave a message",
    submit: "Donate Now",
  },
  schools: {
    heading: "Empower Our Schools",
    intro:
      "Your contribution directly funds specific, measurable improvements in local educational environments.",
    items: [
      {
        amount: "Rs. 2000",
        description:
          "Educational sanitation kit for one classroom of 30 students.",
      },
      {
        amount: "Rs. 5000",
        description:
          "Provide critical educational and hygiene materials to one school.",
      },
      {
        amount: "Rs. 7000",
        description:
          "Support a sanitary environment for up to 600 children annually.",
      },
      {
        amount: "Rs. 2000",
        description: "Personal hygiene and clean water filters for two families.",
      },
    ],
  },
  health: {
    eyebrow: "BASIC HEALTHCARE SUPPORT",
    heading: "Health is a Right, Not a Privilege",
    body:
      "Our focus extends beyond the classroom. We promote health awareness and provide basic healthcare support for underserved families. By working directly with communities, we're building a foundation of wellness that supports lifelong learning and growth.",
    kitsLabel: "HEALTH KITS DISTRIBUTED",
    campsLabel: "HEALTH CAMPS CONDUCTED",
    imageAlt: "Health Camp",
    pillTitle: "Hygiene Support",
    pillBody: "Simple interventions that prevent illness.",
  },
  digital: {
    eyebrow: "EDUCATION FOR ALL",
    heading: "Bring the Digital Divide",
    bodyLead: "We provide ",
    bodyHighlight: "free online SEE classes",
    bodyTail:
      ", academic guidance, and essential digital learning materials to students who previously lacked resources. By collaborating with local schools and governments, we ensure that modern education reaches the furthest corners of Nepal.",
    imageAlt: "Digital Divide",
    pillTitle: "Empowering Rural Youth",
    pillBody:
      "Providing free online classes and digital learning materials in Dhunsa.",
    bullets: [
      "Full academic guidance for secondary students",
      "Interactive digital learning platforms",
      "Preparation tools for national exams",
    ],
  },
  dialog: {
    payWith: (amount, method) => `Pay Rs. ${amount} with ${method}`,
    esewa: "Esewa",
    khalti: "Khalti",
  },
};
