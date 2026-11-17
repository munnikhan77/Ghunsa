import { computed } from "vue";
import { useCommonContentStore } from "~/stores/commonContent";
import { useGeneralSettings } from "~/composables/useGeneralSettings";
import { useSocialLinks } from "~/composables/useSocialLinks";
import { useLocalized } from "~/composables/useLocalized";
import type {
  FooterNavLink,
  FooterTitleSegment,
} from "~/interfaces/footerInterface";

import fallbackBackground from "~/assets/img/Footer/Footer.png";
import fallbackLogo from "~/assets/img/Footer/Footer1.png";
import fallbackDeveloperLogo from "~/assets/img/Footer/onWindow.png";

/**
 * Splits a headline into render-ready pieces: `*word*` marks a highlighted
 * word and a newline (a real one, or the literal `\n` an editor may type)
 * marks a line break. Parsing here keeps the headline a single editable field
 * in the admin panel instead of three separate ones.
 */
const parseTitle = (raw: string): FooterTitleSegment[] => {
  // Trimmed so a stray trailing newline cannot add an empty line break.
  const normalized = raw.replace(/\\n/g, "\n").trim();
  const segments: FooterTitleSegment[] = [];

  for (const part of normalized.split(/(\*[^*]+\*)/g)) {
    if (!part) continue;

    const highlight = /^\*[^*]+\*$/.test(part);
    const lines = (highlight ? part.slice(1, -1) : part).split("\n");

    lines.forEach((line, index) => {
      const isLast = index === lines.length - 1;
      if (!line && isLast) return;

      segments.push({ text: line, highlight, break: !isLast });
    });
  }

  return segments;
};

/**
 * Every string, link and image the footer renders, resolved in one place and
 * always in the same order: admin settings first (group `general`), then the
 * localized fallback copy, then a bundled asset. The component itself holds
 * no content.
 */
export function useFooterSettings() {
  const commonContentStore = useCommonContentStore();
  const { localized, digits } = useLocalized();
  const { socialLinks } = useSocialLinks("white");
  const {
    siteName,
    siteNameNepali,
    siteLogo,
    footerTitle,
    footerDescription,
    footerBgImage,
    footerNavRows,
    footerCopyright,
    footerDeveloperLabel,
    footerDeveloperName,
    footerDeveloperUrl,
    footerDeveloperLogo,
  } = useGeneralSettings();

  const copy = computed(() => commonContentStore.content.footer);

  const orgNameNepali = computed(
    () => siteNameNepali.value || copy.value.orgNameNepali
  );
  const orgName = computed(() => siteName.value || copy.value.orgName);
  const logo = computed(() => siteLogo.value || fallbackLogo);
  const logoAlt = computed(() => copy.value.logoAlt);

  const backgroundStyle = computed(() => ({
    backgroundImage: `url('${footerBgImage.value || fallbackBackground}')`,
  }));

  const titleSegments = computed<FooterTitleSegment[]>(() => {
    // The fallback copy keeps the headline in three fields; recomposing it
    // into the marked-up form means one parser serves both sources.
    const fallback = `${copy.value.headlineLead} *${copy.value.headlineAccent}*\n${copy.value.headlineTail}`;
    return parseTitle(footerTitle.value || fallback);
  });

  const description = computed(
    () => footerDescription.value || copy.value.description
  );

  const navLinks = computed<FooterNavLink[]>(() => {
    const rows = footerNavRows.value
      .map((row) => ({
        label: localized(row, "label"),
        to: String(row.to ?? "").trim(),
      }))
      .filter((link) => link.label && link.to);

    return rows.length ? rows : copy.value.navLinks;
  });

  const copyright = computed(() => {
    const template = footerCopyright.value || copy.value.copyright;
    return template.replace(/\{year\}/g, digits(new Date().getFullYear()));
  });

  const developer = computed(() => ({
    label: footerDeveloperLabel.value || copy.value.designedBy,
    name: footerDeveloperName.value || copy.value.developerName,
    url: footerDeveloperUrl.value || copy.value.developerUrl,
    logo: footerDeveloperLogo.value || fallbackDeveloperLogo,
    logoAlt: copy.value.developerLogoAlt,
  }));

  return {
    orgNameNepali,
    orgName,
    logo,
    logoAlt,
    backgroundStyle,
    titleSegments,
    description,
    navLinks,
    socialLinks,
    copyright,
    developer,
  };
}
