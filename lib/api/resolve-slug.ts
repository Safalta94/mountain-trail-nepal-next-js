import { getItineraryBySlug, type Itinerary } from "./itinerary";
import { getServiceBySlug, type Service } from "./service";

export type SlugContent =
  | { type: "service"; data: Service }
  | { type: "experience"; data: Itinerary };

// Services and experiences share the same /{slug} URL. Services win if both match.
export async function resolveSlug(slug: string): Promise<SlugContent | null> {
  const service = await getServiceBySlug(slug);
  if (service) return { type: "service", data: service };

  const experience = await getItineraryBySlug(slug);
  if (experience) return { type: "experience", data: experience };

  return null;
}
