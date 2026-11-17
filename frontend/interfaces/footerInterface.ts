export interface FooterNavLink {
  label: string;
  to: string;
}

/**
 * One piece of a parsed footer headline. The headline is stored as a single
 * editable string (`footer_title` in the general settings group) where
 * `*word*` marks a highlighted word and a newline marks a line break.
 */
export interface FooterTitleSegment {
  text: string;
  highlight: boolean;
  /** A line break belonging after this segment. */
  break: boolean;
}

/** A row of the `footer_nav_links` repeater setting. */
export interface FooterNavRow {
  label?: string;
  label_ne?: string;
  to?: string;
}
