/**
 * Editors paste whatever YouTube hands them — watch links, share links, embeds
 * or shorts — so the id has to be dug out before a player can use it.
 */
export const youtubeId = (url?: string | null): string => {
  if (!url) return "";

  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/
  );

  return match?.[1] ?? "";
};

/** YouTube's own still, used when no thumbnail was uploaded. */
export const youtubeThumbnail = (id?: string): string =>
  id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : "";
