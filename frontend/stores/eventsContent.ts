import { defineLocalizedContentStore } from "~/stores/utils/localizedStore";
import { eventsContentEn } from "~/content/en/events";
import { eventsContentNe } from "~/content/ne/events";
import type { EventsContent } from "~/interfaces/eventsInterface";

export const useEventsContentStore = defineLocalizedContentStore<EventsContent>(
  "eventsContent",
  { en: eventsContentEn, ne: eventsContentNe }
);
