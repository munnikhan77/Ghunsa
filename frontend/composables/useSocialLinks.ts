import { computed } from "vue";
import { useSettingsStore } from "~/stores/settings";

import facebookIconColored from "~/assets/svgs/modulesIcon/facebook.svg";
import instagramIconColored from "~/assets/svgs/modulesIcon/insta.png";
import tiktokIconColored from "~/assets/svgs/modulesIcon/tiktok.png";
import whatsappIconColored from "~/assets/svgs/modulesIcon/whatsapp.svg";
import youtubeIconColored from "~/assets/svgs/modulesIcon/youtube.png";
import linkedinIconColored from "~/assets/svgs/modulesIcon/linkedin.svg";
import twitterIconColored from "~/assets/svgs/modulesIcon/twitter.svg";

import facebookIconWhite from "~/assets/svgs/facebook.png";
import instagramIconWhite from "~/assets/svgs/instagram.png";
import tiktokIconWhite from "~/assets/svgs/tiktok.png";
import whatsappIconWhite from "~/assets/svgs/whatsapp-white.svg";
import youtubeIconWhite from "~/assets/svgs/youtube.png";
import linkedinIconWhite from "~/assets/svgs/linkedin-white.svg";
import twitterIconWhite from "~/assets/svgs/twitter-white.svg";

type Variant = "colored" | "white";

const PLATFORM_META: Record<Variant, Record<string, { icon: string; label: string }>> = {
  colored: {
    facebook: { icon: facebookIconColored, label: "Facebook" },
    instagram: { icon: instagramIconColored, label: "Instagram" },
    tiktok: { icon: tiktokIconColored, label: "TikTok" },
    whatsapp: { icon: whatsappIconColored, label: "WhatsApp" },
    youtube: { icon: youtubeIconColored, label: "YouTube" },
    linkedin: { icon: linkedinIconColored, label: "LinkedIn" },
    twitter: { icon: twitterIconColored, label: "Twitter/X" },
  },
  white: {
    facebook: { icon: facebookIconWhite, label: "Facebook" },
    instagram: { icon: instagramIconWhite, label: "Instagram" },
    tiktok: { icon: tiktokIconWhite, label: "TikTok" },
    whatsapp: { icon: whatsappIconWhite, label: "WhatsApp" },
    youtube: { icon: youtubeIconWhite, label: "YouTube" },
    linkedin: { icon: linkedinIconWhite, label: "LinkedIn" },
    twitter: { icon: twitterIconWhite, label: "Twitter/X" },
  },
};

export function useSocialLinks(variant: Variant = "colored") {
  const settingsStore = useSettingsStore();

  if (!settingsStore.groups.social) {
    settingsStore.getSettingsByGroup("social").catch((err) => {
      console.error("Failed to load social settings:", err);
    });
  }

  const meta = PLATFORM_META[variant];

  const socialLinks = computed(() => {
    const setting = settingsStore.groups.social?.find((item) => item.type === "social_links");
    const extra = setting?.extra ?? {};

    return Object.entries(extra)
      .filter(([, url]) => !!url)
      .map(([key, url]) => ({
        key,
        to: url,
        alt: meta[key]?.label ?? key,
        icon: meta[key]?.icon,
      }))
      .filter((link) => !!link.icon);
  });

  return { socialLinks };
}
