/** Static copy around the voices (video) sections and the /voices page. */
export interface VoicesContent {
  /** /voices hero. */
  heading: string;
  intro: string;

  /** Filter chip that clears the category. */
  allFilter: string;
  /** Link at the right of every homepage row. */
  seeAll: string;

  loading: string;
  empty: string;

  /** Video modal. */
  closeAria: string;
  playAria: (title: string) => string;
}
