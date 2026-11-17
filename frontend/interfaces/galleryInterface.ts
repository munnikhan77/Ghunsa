export interface GalleryContent {
  headingLead: string;
  headingAccent: string;
  intro: string;
  loadingAlbums: string;
  emptyAlbums: string;
  loadingAlbum: string;
  notFoundTitle: string;
  notFoundBody: string;
  backToAllAlbums: string;
  breadcrumbHome: string;
  breadcrumbGallery: string;
  emptyPhotos: string;
  photoAlt: (title: string, index: number) => string;
  openPhotoAria: (index: number, total: number) => string;
  closeAria: string;
  prevAria: string;
  nextAria: string;
  metaTitle: string;
  metaDescription: string;
}
