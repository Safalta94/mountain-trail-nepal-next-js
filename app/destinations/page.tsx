import type { Metadata } from "next";
import { DestinationsHero } from "@/components/Destinations/destinations-hero";
import { DestinationsListSection } from "@/components/Destinations/destinations-list-section";
import { getAllDestinations } from "@/lib/api/destinations";

export const metadata: Metadata = {
  title: "All Destinations",
  description:
    "Browse our day hikes, wellness treks, yoga retreats, and cultural journeys by destination across Nepal.",
};

export default async function DestinationsPage() {
  const destinations = await getAllDestinations();

  return (
    <>
      <DestinationsHero />
      <DestinationsListSection data={destinations} />
    </>
  );
}
