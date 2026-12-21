import { getItineraryBySlug, type Itinerary } from "./itinerary";
import { getServiceBySlug, type Service } from "./service";
import { getDestinationBySlug, type SingleDestination } from "./single-destination";
import { getBlogBySlug, type Blog } from "./single-blog";

export type SlugContent =
  | { type: "service"; data: Service }
  | { type: "experience"; data: Itinerary }
  | { type: "destination"; data: SingleDestination }
  | { type: "blog"; data: Blog };

// Services, experiences, destinations and blogs share the same /{slug} URL.
// If more than one matches, the first in that order wins.
export async function resolveSlug(slug: string): Promise<SlugContent | null> {
  const service = await getServiceBySlug(slug);
  if (service) return { type: "service", data: service };

  const experience = await getItineraryBySlug(slug);
  if (experience) return { type: "experience", data: experience };

  const destination = await getDestinationBySlug(slug);
  if (destination) return { type: "destination", data: destination };

  const blog = await getBlogBySlug(slug);
  if (blog) return { type: "blog", data: blog };

  return null;
}
