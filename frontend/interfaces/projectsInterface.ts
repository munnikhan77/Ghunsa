export interface ProjectsQuickStat {
  label: string;
  value: string;
}

export interface ProjectsObjective {
  title: string;
  description: string;
}

export interface ProjectsContent {
  heading: string;
  intro: string;
  loading: string;
  empty: string;
  cardButton: string;

  detailLoading: string;
  notFoundTitle: string;
  backToAllProjects: string;
  bannerAlt: string;

  organisation: string;
  kindLabel: string;

  quickStatsEyebrow: string;
  quickStatsHeading: string;
  quickStats: ProjectsQuickStat[];
  quickStatsQuote: string;

  objectivesHeading: string;
  objectivesIntro: string;
  objectives: ProjectsObjective[];

  commitmentHeading: string;
  commitmentText: string;
  commitmentTags: string[];

  galleryHeading: string;
  photoAlt: string;
  closeLightbox: string;
}
