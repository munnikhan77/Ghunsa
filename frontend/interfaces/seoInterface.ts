/**
 * Copy and shape for the per-language SEO/share tags.
 *
 * Social crawlers (Facebook, Viber, WhatsApp, X) fetch a shared link with no
 * cookies, so the language a visitor was reading in can only reach them through
 * the URL — see `composables/useShareLink.ts` for the `?lang=ne` carrier and
 * `composables/useLocalizedSeo.ts` for the tags themselves.
 */

/** Static pages that carry their own meta title and description. */
export type SeoPageKey =
  | "home"
  | "about"
  | "blogs"
  | "events"
  | "projects"
  | "contact"
  | "gallery"
  | "voices";

export interface SeoPageMeta {
  title: string;
  description: string;
}

export interface SeoContent {
  /** `og:site_name`, and the suffix appended to detail-page titles. */
  siteName: string;
  /** Open Graph locale for this language, e.g. `en_US`. */
  locale: string;
  /** The locale of the *other* language, for `og:locale:alternate`. */
  localeAlternate: string;
  /** Value for `<html lang>`. */
  htmlLang: string;
  /** Alt text for the share image. */
  imageAlt: string;
  /** Used when a page sends no title or description of its own. */
  fallback: SeoPageMeta;
  pages: Record<SeoPageKey, SeoPageMeta>;
  /** Labels for the share actions. */
  share: {
    label: string;
    nativeTitle: string;
    copyLabel: string;
    copied: string;
    copyFailed: string;
  };
}

/** What a page hands to `useLocalizedSeo`; every field is optional. */
export interface SeoInput {
  /** Already-localized page title. */
  title?: string;
  /** Already-localized description; HTML is stripped and it is trimmed. */
  description?: string;
  /** Share image — absolute URL, or a path resolved against the site origin. */
  image?: string | null;
  /** `og:type`; detail pages pass "article". */
  type?: "website" | "article";
  /** Append " | <siteName>" to `title` — what detail pages want. */
  appendSiteName?: boolean;
  /** Ask crawlers to skip the page (404s, admin-ish routes). */
  noindex?: boolean;
}
