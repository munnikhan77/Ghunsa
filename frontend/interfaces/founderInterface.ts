/** A founder / board member row as the site endpoint returns it. */
export interface FounderApiItem {
  id: number;
  name: string;
  name_ne: string | null;
  designation: string | null;
  designation_ne: string | null;
  section_title: string | null;
  section_title_ne: string | null;
  quote: string | null;
  quote_ne: string | null;
  link: string | null;
  sort_order: number;
  image: string | null;
}
