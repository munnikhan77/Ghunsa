export interface HomeHeroContent {
  /** Fallback used when the `hero_title` setting has no value for this language. */
  title: string;
  knowMore: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface HomeBlogsContent {
  heading: string;
  intro: string;
  viewPost: string;
  viewAll: string;
  empty: string;
}

export interface HomeImpactContent {
  heading: string;
  intro: string;
  /** Stat labels, keyed by the stat's stable id (never by its English text). */
  statLabels: {
    englishMedium: string;
    enrolledStudents: string;
    nepaliMedium: string;
  };
}

export interface HomeMapContent {
  intro: string;
  districtColumn: string;
  studentsColumn: string;
  total: string;
  districtsCount: (count: string) => string;
  /** province01 … province07 → tooltip heading. */
  provinceNames: Record<string, string>;
  /** province01 … province07 → the two lines drawn on the SVG map. */
  provinceMapLabels: Record<string, [string, string]>;
  /**
   * English district name → display name. The English name stays the key so a
   * district missing from this map still renders (falling back to the key).
   */
  districtNames: Record<string, string>;
}

export interface HomeFounderContent {
  /** Fallbacks for founders published without their `_ne` columns filled in. */
  headerTitle: string;
  sectionTitle: string;
  previousFounder: string;
  nextFounder: string;
}

export interface HomeEventsContent {
  heading: string;
  viewAll: string;
  cardButton: string;
  empty: string;
}

export interface HomeVisitContent {
  heading: string;
  illustrationAlt: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  phoneTitle: string;
  organizationLabel: string;
  organizationPlaceholder: string;
  districtLabel: string;
  districtPlaceholder: string;
  municipalityLabel: string;
  municipalityPlaceholder: string;
  dateLabel: string;
  descriptionLabel: string;
  descriptionOptional: string;
  descriptionPlaceholder: string;
  submit: string;
  submitError: string;
  successTitle: string;
  successPrefix: string;
  successSuffix: string;
  submitAnother: string;
  facebookTitle: string;
  messengerAria: string;
  sendMessage: string;
  viewFacebookPage: string;
}

export interface HomeContent {
  hero: HomeHeroContent;
  blogs: HomeBlogsContent;
  impact: HomeImpactContent;
  map: HomeMapContent;
  founder: HomeFounderContent;
  events: HomeEventsContent;
  visit: HomeVisitContent;
}
