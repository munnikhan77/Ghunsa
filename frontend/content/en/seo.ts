import type { SeoContent } from "~/interfaces/seoInterface";

export const seoContentEn: SeoContent = {
  siteName: "The Ghunsa Foundation",
  locale: "en_US",
  localeAlternate: "ne_NP",
  htmlLang: "en",
  imageAlt: "The Ghunsa Foundation",

  fallback: {
    title:
      "The Ghunsa Foundation - Healthcare & Education for Remote Communities",
    description:
      "The Ghunsa Foundation is a Nepal-based non-profit dedicated to improving healthcare and education in remote communities, especially in the Taplejung district of Nepal.",
  },

  pages: {
    home: {
      title:
        "The Ghunsa Foundation - Healthcare & Education for Remote Communities",
      description:
        "Supporting healthcare, education and community development in remote areas of Nepal through health posts, awareness camps and educational initiatives.",
    },
    about: {
      title: "About Us | The Ghunsa Foundation",
      description:
        "Our mission, our people and the work we do to bring healthcare and education to remote mountain communities in Nepal.",
    },
    blogs: {
      title: "Blogs | The Ghunsa Foundation",
      description:
        "Stories, ideas and field notes from the Ghunsa Foundation's work across the remote districts of Nepal.",
    },
    events: {
      title: "Events | The Ghunsa Foundation",
      description:
        "Health camps, workshops and community programmes run by the Ghunsa Foundation for young minds in remote Nepal.",
    },
    projects: {
      title: "Projects | The Ghunsa Foundation",
      description:
        "Health posts, school support and infrastructure projects the Ghunsa Foundation is building with mountain communities.",
    },
    contact: {
      title: "Contact Us | The Ghunsa Foundation",
      description:
        "Get in touch with the Ghunsa Foundation — address, phone, email and a message form for partnerships and support.",
    },
    voices: {
      title: "Our Voices | The Ghunsa Foundation",
      description:
        "Hear from the students, teachers and families behind the Ghunsa Foundation's work in the remote districts of Nepal.",
    },
    gallery: {
      title: "Gallery | The Ghunsa Foundation",
      description:
        "Photos from the health camps, school programmes and community work the Ghunsa Foundation runs in remote Nepal.",
    },
  },

  share: {
    label: "Share",
    nativeTitle: "The Ghunsa Foundation",
    copyLabel: "Copy link",
    copied: "Link copied",
    copyFailed: "Could not copy the link",
  },
};
