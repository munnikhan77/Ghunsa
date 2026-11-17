export interface EventsStatCard {
  label: string;
  description: string;
}

export interface EventsContent {
  heading: string;
  intro: string;
  loading: string;
  empty: string;
  cardButton: string;

  detailLoading: string;
  notFoundTitle: string;
  notFoundBody: string;
  backToAllEvents: string;

  aboutHeading: string;
  localImpactHeading: string;
  localImpactText: string;
  galleryHeading: string;
  photoAlt: string;
  closeLightbox: string;

  /** The quote and cards below the description are the same for every event. */
  quote: string;
  statCards: EventsStatCard[];
}
