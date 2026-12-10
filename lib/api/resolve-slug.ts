import { cache } from "react";
import { getItineraryBySlug, type Itinerary } from "./itinerary";
import { getServiceBySlug, type Service } from "./service";

export type SlugContent =
  | { type: "service"; data: Service }
  | { type: "experience"; data: Itinerary };

// Every content type lives under the same flat /{slug} URL. To add a new type:
// add its getXBySlug to the Promise.all, add a variant to SlugContent, and add
// an if below in priority order.
// cache() dedupes the generateMetadata + page calls.
export const resolveSlug = cache(
  async (slug: string): Promise<SlugContent | null> => {
    const [serviceData, experienceData] = await Promise.all([
      getServiceBySlug(slug).catch(() => null),
      getItineraryBySlug(slug).catch(() => null),
    ]);

    if (serviceData) return { type: "service", data: serviceData };
    if (experienceData) return { type: "experience", data: experienceData };

    return null;
  },
);