import { storeToRefs } from "pinia";
import { useLanguageStore } from "~/stores/language";

/**
 * Picks the right language out of API rows that carry both an English column
 * and its `_ne` sibling (see the backend's `title` / `title_ne` pattern).
 *
 * Nepali columns are nullable by design: an editor may publish English only.
 * Every helper here therefore falls back to English whenever the Nepali value
 * is missing or blank, so a half-translated record still renders.
 *
 * This lives in one place on purpose — defining the same helper ad hoc in each
 * component invites mismatched argument orders between files.
 */
/** Gregorian month names as Nepali readers write them. */
const NEPALI_MONTHS: Record<string, string> = {
  Jan: "जनवरी",
  Feb: "फेब्रुअरी",
  Mar: "मार्च",
  Apr: "अप्रिल",
  May: "मे",
  Jun: "जुन",
  Jul: "जुलाई",
  Aug: "अगस्ट",
  Sep: "सेप्टेम्बर",
  Oct: "अक्टोबर",
  Nov: "नोभेम्बर",
  Dec: "डिसेम्बर",
};

export const useLocalized = () => {
  const languageStore = useLanguageStore();
  const { isNepali } = storeToRefs(languageStore);

  const isBlank = (value: unknown): boolean =>
    value === null || value === undefined || String(value).trim() === "";

  /** Choose between an explicit English and Nepali value. */
  const pick = <T>(en: T, ne: T): T => (isNepali.value && !isBlank(ne) ? ne : en);

  /**
   * Read `field` off a row, preferring `${field}_ne` when Nepali is selected.
   * `localized(album, "title")` → album.title_ne || album.title
   */
  const localized = <T extends Record<string, any>>(
    row: T | null | undefined,
    field: string,
    fallback = ""
  ): string => {
    if (!row) return fallback;
    const en = row[field];
    const ne = row[`${field}_ne`];
    const chosen = isNepali.value && !isBlank(ne) ? ne : en;
    return isBlank(chosen) ? fallback : String(chosen);
  };

  /**
   * Rewrite ASCII digits as Devanagari ones while Nepali is selected, so
   * counts, dates and totals match the surrounding script. Grouping commas and
   * any other characters pass through untouched.
   */
  const digits = (value: string | number): string => {
    const text = String(value ?? "");
    if (!isNepali.value) return text;
    return text.replace(/[0-9]/g, (d) => "०१२३४५६७८९"[Number(d)]);
  };

  /**
   * Dates arrive from the API already formatted in English ("Nov 17, 2026"),
   * so the month name is swapped for its Nepali equivalent and the digits are
   * converted alongside it. English readers get the string untouched.
   */
  const localizedDate = (value: string | number | null | undefined): string => {
    const text = String(value ?? "");
    if (!isNepali.value || !text) return text;

    // Only whole month words are swapped - the optional tails keep "March"
    // from being read as "Mar" inside a word such as "Marathon".
    const withNepaliMonth = text.replace(
      /\b(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\b/g,
      (match) => NEPALI_MONTHS[match.slice(0, 3)] ?? match
    );

    return digits(withNepaliMonth);
  };

  return { isNepali, pick, localized, digits, localizedDate };
};
