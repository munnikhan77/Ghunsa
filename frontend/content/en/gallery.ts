import type { GalleryContent } from "~/interfaces/galleryInterface";

export const galleryContentEn: GalleryContent = {
  headingLead: "Our",
  headingAccent: "Gallery",
  intro:
    "Moments from our health camps, school programs, and community work across remote Nepal.",
  loadingAlbums: "Loading gallery...",
  emptyAlbums: "No gallery albums found yet. Please check back later.",
  loadingAlbum: "Loading album...",
  notFoundTitle: "Album not found",
  notFoundBody: "This album is not available.",
  backToAllAlbums: "View all albums",
  breadcrumbHome: "Home",
  breadcrumbGallery: "Gallery",
  emptyPhotos: "No photos in this album yet.",
  photoAlt: (title, index) => `${title} photo ${index}`,
  openPhotoAria: (index, total) => `Open photo ${index} of ${total}`,
  closeAria: "Close",
  prevAria: "Previous photo",
  nextAria: "Next photo",
  metaTitle: "Gallery | The Ghunsa Foundation",
  metaDescription:
    "Photos from The Ghunsa Foundation's health camps, school programs, and community work in remote Nepal.",
};
