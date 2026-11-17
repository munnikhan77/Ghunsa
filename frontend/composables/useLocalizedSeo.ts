import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { useHead, useRoute } from "#imports";
import { useSeoContentStore } from "~/stores/seoContent";
import { useShareLink } from "~/composables/useShareLink";
import type { SeoInput, SeoPageKey } from "~/interfaces/seoInterface";

/** Share image used when a page has no picture of its own. */
const DEFAULT_SHARE_IMAGE = "/thumbnail.png";

/** Longest description a crawler will show; cut at a word, not mid-letter. */
const DESCRIPTION_LIMIT = 200;

/**
 * Turn API copy into something a preview card can print: no tags, no entities,
 * no runaway length.
 */
const asPlainText = (value: string, limit = DESCRIPTION_LIMIT): string => {
  const text = value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= limit) return text;

  const clipped = text.slice(0, limit);
  const lastSpace = clipped.lastIndexOf(" ");

  return `${(lastSpace > limit * 0.6 ? clipped.slice(0, lastSpace) : clipped).trimEnd()}…`;
};

/**
 * Writes the language-correct title, description, Open Graph and Twitter tags
 * for the page being viewed.
 *
 * Why this exists: a shared link is fetched by Facebook/Viber/WhatsApp with no
 * cookie, so the preview card can only be Nepali if the language is in the URL
 * and the tags are rendered server-side from it. `stores/language.ts` resolves
 * `?lang=ne` during SSR, `useShareLink` keeps that query on every shared URL,
 * and this composable renders the matching tags — plus `hreflang` links so each
 * language version is indexed on its own.
 *
 * Pages pass a getter so the tags follow both the language switch and any API
 * data that arrives later:
 *
 *   useLocalizedSeo(() => ({ title: localized(blog, "title"), appendSiteName: true }))
 */
export function useLocalizedSeo(input: MaybeRefOrGetter<SeoInput> = {}) {
  const seoStore = useSeoContentStore();
  const route = useRoute();
  const { origin, absoluteUrl, languageUrls } = useShareLink();

  const resolved = computed(() => {
    const seo = seoStore.content;
    const page = toValue(input) ?? {};

    // Only the per-language name is used as the title suffix: an English
    // organisation name appended to a Nepali title would read wrong.
    const siteName = seo.siteName;

    const pageTitle = page.title?.trim();
    const title = pageTitle
      ? page.appendSiteName && siteName && !pageTitle.includes(siteName)
        ? `${pageTitle} | ${siteName}`
        : pageTitle
      : seo.fallback.title;

    const description = page.description?.trim()
      ? asPlainText(page.description)
      : seo.fallback.description;

    const rawImage = page.image?.trim() || DEFAULT_SHARE_IMAGE;
    const image = /^https?:\/\//i.test(rawImage)
      ? rawImage
      : `${origin.value}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

    return {
      seo,
      title,
      description,
      image,
      type: page.type ?? "website",
      noindex: page.noindex ?? false,
      // Self-referencing canonical: the Nepali page's canonical is the Nepali
      // URL, so both versions can be indexed instead of competing.
      canonical: absoluteUrl(route.fullPath),
      alternates: languageUrls.value,
    };
  });

  useHead(() => {
    const data = resolved.value;

    return {
      htmlAttrs: { lang: data.seo.htmlLang },
      title: data.title,
      // `key` is what keeps these from piling up: app.vue sets the site-wide
      // defaults and the page sets its own, and unhead only dedupes <link> tags
      // that carry a key (canonical aside, which it dedupes by itself).
      link: [
        { key: "canonical", rel: "canonical", href: data.canonical },
        {
          key: "alternate-en",
          rel: "alternate",
          hreflang: "en",
          href: data.alternates.en,
        },
        {
          key: "alternate-ne",
          rel: "alternate",
          hreflang: "ne",
          href: data.alternates.ne,
        },
        {
          key: "alternate-default",
          rel: "alternate",
          hreflang: "x-default",
          href: data.alternates.en,
        },
      ],
      meta: [
        { name: "description", content: data.description },
        ...(data.noindex
          ? [{ name: "robots", content: "noindex, nofollow" }]
          : []),

        { property: "og:site_name", content: data.seo.siteName },
        { property: "og:type", content: data.type },
        { property: "og:title", content: data.title },
        { property: "og:description", content: data.description },
        { property: "og:image", content: data.image },
        { property: "og:image:alt", content: data.seo.imageAlt },
        { property: "og:url", content: data.canonical },
        { property: "og:locale", content: data.seo.locale },
        { property: "og:locale:alternate", content: data.seo.localeAlternate },

        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: data.title },
        { name: "twitter:description", content: data.description },
        { name: "twitter:image", content: data.image },
        { name: "twitter:image:alt", content: data.seo.imageAlt },
      ],
    };
  });

  return resolved;
}

/**
 * The one-liner for a static page: takes its copy from `content/<lang>/seo.ts`
 * and lets a page override any field.
 *
 *   usePageSeo("blogs")
 */
export function usePageSeo(key: SeoPageKey, overrides: MaybeRefOrGetter<SeoInput> = {}) {
  const seoStore = useSeoContentStore();

  return useLocalizedSeo(() => {
    const page = seoStore.content.pages[key];
    const extra = toValue(overrides) ?? {};

    return {
      title: page.title,
      description: page.description,
      ...extra,
    };
  });
}
