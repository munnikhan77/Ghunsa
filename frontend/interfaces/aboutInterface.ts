export interface AboutContent {
  mission: {
    title: string;
    subtitle: string;
    description: string;
    blockquote: string;
    description2: string;
    imageAlt: string;
  };
  witness: {
    title: string;
    subtitle: string;
    noVideo: string;
    playlists: string;
    /** Follows the video count, e.g. "5 videos". */
    videosLabel: string;
    playingNow: string;
  };
}
