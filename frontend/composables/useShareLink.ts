import { computed } from "vue";
import { useRequestURL, useRoute, useRuntimeConfig } from "#imports";
import { useLanguageStore } from "~/stores/language";
import { useSeoContentStore } from "~/stores/seoContent";
import { Toast } from "~/composables/useCustomToast";
import type { Language } from "~/interfaces/languageInterface";

/** Query key the server reads to decide which language to render. */
export const LANGUAGE_QUERY_KEY = "lang";

/**
 * Stamp the language onto a URL. English is what the server falls back to, so
 * only `ne` has to be spelled out — English links stay clean.
 */
export const withLanguage = (url: URL, language: Language): URL => {
  const next = new URL(url.toString());

  if (language === "ne") {
    next.searchParams.set(LANGUAGE_QUERY_KEY, "ne");
  } else {
    next.searchParams.delete(LANGUAGE_QUERY_KEY);
  }

  return next;
};

/**
 * Builds the links used both for sharing and for the SEO tags.
 *
 * A messenger or crawler fetches a shared link WITHOUT the visitor's cookie,
 * so the only way it can know to render Nepali is the `?lang=ne` query. Every
 * URL produced here therefore carries the language it should be previewed in.
 */
export function useShareLink() {
  const languageStore = useLanguageStore();
  const seoStore = useSeoContentStore();
  const route = useRoute();
  const requestUrl = useRequestURL();
  const config = useRuntimeConfig();

  // The configured site URL wins, so links shared from a preview/staging host
  // still point at the public domain; otherwise fall back to the live request.
  const origin = computed(() => {
    const configured = String(config.public.SITE_URL ?? "").trim();
    return (configured || requestUrl.origin).replace(/\/+$/, "");
  });

  /** Absolute URL for `path`, carrying `language` (defaults to the current one). */
  const absoluteUrl = (
    path: string,
    language: Language = languageStore.selectedLanguage
  ): string => withLanguage(new URL(path, `${origin.value}/`), language).toString();

  /** Absolute URL of the page being viewed, in the language being read. */
  const shareUrl = computed(() => absoluteUrl(route.fullPath));

  /** The same page in each language — what `hreflang` and `og:url` need. */
  const languageUrls = computed(() => ({
    en: absoluteUrl(route.fullPath, "en"),
    ne: absoluteUrl(route.fullPath, "ne"),
  }));

  /**
   * Ready-made links for the usual networks. Each one receives the
   * language-stamped URL, so the preview card matches what the sharer saw.
   */
  const shareTargets = (title?: string) => {
    const url = shareUrl.value;
    const text = title || seoStore.content.share.nativeTitle;

    return [
      {
        key: "facebook",
        label: "Facebook",
        url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      },
      {
        key: "x",
        label: "X",
        url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      },
      {
        key: "whatsapp",
        label: "WhatsApp",
        url: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      },
      {
        key: "viber",
        label: "Viber",
        url: `viber://forward?text=${encodeURIComponent(`${text} ${url}`)}`,
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      },
      {
        key: "email",
        label: "Email",
        url: `mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(url)}`,
      },
    ];
  };

  const copyShareUrl = async (): Promise<boolean> => {
    const copy = seoStore.content.share;

    try {
      await navigator.clipboard.writeText(shareUrl.value);
      Toast.success(copy.copied);
      return true;
    } catch {
      Toast.error(copy.copyFailed);
      return false;
    }
  };

  /**
   * Phone share sheet when the browser has one, clipboard otherwise. `title`
   * and `text` should already be in the reading language.
   */
  const nativeShare = async (title?: string, text?: string): Promise<boolean> => {
    const copy = seoStore.content.share;

    if (import.meta.client && typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: title || copy.nativeTitle,
          text: text || title || copy.nativeTitle,
          url: shareUrl.value,
        });
        return true;
      } catch (error) {
        // The visitor dismissing the sheet throws AbortError — not a failure,
        // and falling back to a clipboard copy there would be surprising.
        if ((error as DOMException)?.name === "AbortError") return false;
      }
    }

    return copyShareUrl();
  };

  return {
    origin,
    absoluteUrl,
    shareUrl,
    languageUrls,
    shareTargets,
    copyShareUrl,
    nativeShare,
  };
}
