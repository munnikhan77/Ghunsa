import type { GalleryContent } from "~/interfaces/galleryInterface";

export const galleryContentNe: GalleryContent = {
  headingLead: "हाम्रो",
  headingAccent: "ग्यालरी",
  intro:
    "नेपालका दुर्गम क्षेत्रहरूमा सञ्चालित हाम्रा स्वास्थ्य शिविर, विद्यालय कार्यक्रम र सामुदायिक कार्यका क्षणहरू।",
  loadingAlbums: "ग्यालरी लोड हुँदैछ...",
  emptyAlbums: "अहिलेसम्म कुनै ग्यालरी एल्बम भेटिएन। कृपया पछि फेरि हेर्नुहोस्।",
  loadingAlbum: "एल्बम लोड हुँदैछ...",
  notFoundTitle: "एल्बम फेला परेन",
  notFoundBody: "यो एल्बम उपलब्ध छैन।",
  backToAllAlbums: "सबै एल्बमहरू हेर्नुहोस्",
  breadcrumbHome: "गृहपृष्ठ",
  breadcrumbGallery: "ग्यालरी",
  emptyPhotos: "यस एल्बममा अहिलेसम्म कुनै फोटो छैन।",
  photoAlt: (title, index) => `${title} फोटो ${index}`,
  openPhotoAria: (index, total) => `${total} मध्ये ${index} नम्बर फोटो हेर्नुहोस्`,
  closeAria: "बन्द गर्नुहोस्",
  prevAria: "अघिल्लो फोटो",
  nextAria: "अर्को फोटो",
  metaTitle: "ग्यालरी | घुन्सा फाउण्डेशन",
  metaDescription:
    "नेपालका दुर्गम क्षेत्रहरूमा घुन्सा फाउण्डेशनले सञ्चालन गरेका स्वास्थ्य शिविर, विद्यालय कार्यक्रम र सामुदायिक कार्यका तस्बिरहरू।",
};
