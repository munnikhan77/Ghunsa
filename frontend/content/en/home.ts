import type { HomeContent } from "~/interfaces/homeInterface";

export const homeContentEn: HomeContent = {
  hero: {
    title: "Education For All, Everywhere.",
    knowMore: "Know more",
    beforeAlt: "Before",
    afterAlt: "After",
  },

  blogs: {
    heading: "Our Latest Blogs",
    intro:
      "Sharing stories, ideas, and experiences that inspire learning and growth.",
    viewPost: "View Post",
    viewAll: "View all Blogs",
    empty: "No blogs published yet.",
  },

  impact: {
    heading: "Our Growing Impact",
    intro:
      "Sharing stories, ideas, and experiences that inspire learning and growth.",
    statLabels: {
      englishMedium: "English Medium",
      enrolledStudents: "Enrolled Students",
      nepaliMedium: "Nepali Medium",
    },
  },

  map: {
    intro:
      "Explore how our impact is distributed across Nepal. Hover over each province to view detailed figures and insights.",
    districtColumn: "District",
    studentsColumn: "Students",
    total: "Total",
    districtsCount: (count) => `${count} districts`,
    provinceNames: {
      province01: "Koshi Province",
      province02: "Madhesh Province",
      province03: "Bagmati Province",
      province04: "Gandaki Province",
      province05: "Lumbini Province",
      province06: "Karnali Province",
      province07: "Sudurpaschim Province",
    },
    provinceMapLabels: {
      province01: ["Koshi", "Province"],
      province02: ["Madhesh", "Province"],
      province03: ["Bagmati", "Province"],
      province04: ["Gandaki", "Province"],
      province05: ["Lumbini", "Province"],
      province06: ["Karnali", "Province"],
      province07: ["Sudurpaschim", "Province"],
    },
    // English display falls back to the key, so no per-district entries needed.
    districtNames: {},
  },

  founder: {
    headerTitle: "Know About Our Founder",
    sectionTitle: "A vision from experience",
    previousFounder: "Previous founder",
    nextFounder: "Next founder",
  },


  events: {
    heading: "Our Events",
    viewAll: "View all Events",
    cardButton: "Know more",
    empty: "No events published yet.",
  },

  visit: {
    heading: "Schedule a physical visit",
    illustrationAlt: "Schedule a physical visit to Ghunsa Foundation",
    formTitle: "Application Information",
    nameLabel: "Name of a Person",
    namePlaceholder: "eg. John Doe",
    phoneLabel: "Contact Number",
    phonePlaceholder: "98XXXXXXXX",
    phoneTitle: "Please enter a valid 10-digit phone number",
    organizationLabel: "Position/Organization",
    organizationPlaceholder: "eg. Manager",
    districtLabel: "District",
    districtPlaceholder: "Select District",
    municipalityLabel: "Municipality",
    municipalityPlaceholder: "Select Municipality",
    dateLabel: "Visit Date",
    descriptionLabel: "Description",
    descriptionOptional: "(optional)",
    descriptionPlaceholder: "Message...",
    submit: "Request visit",
    submitError: "Failed to submit your visit request. Please try again.",
    successTitle: "Request Submitted!",
    successPrefix: "Thank you,",
    successSuffix:
      ". Your request to visit has been successfully registered. We will contact you soon.",
    submitAnother: "Submit Another Request",
    facebookTitle: "Ghunsa Foundation on Facebook",
    messengerAria: "Send a message to Ghunsa Foundation on Messenger",
    sendMessage: "Send Message",
    viewFacebookPage: "View Facebook Page",
  },
};
