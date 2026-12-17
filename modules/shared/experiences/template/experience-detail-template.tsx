import { ItineraryHeroSection } from "@/components/Itinerarypage/itinerary-hero";
import { TripFactsSection } from "@/components/Itinerarypage/trip-facts-section";
import { OverviewSection } from "@/components/Itinerarypage/overview-section";
import { DetailItinerarySection } from "@/components/Itinerarypage/detail-itinerary-section";
import { InclusionsSection } from "@/components/Itinerarypage/inclusions-section";
import { PackingSection } from "@/components/Itinerarypage/packing-section";
import { AdditionalInfoSection } from "@/components/Itinerarypage/additional-info-section";
import { FaqSection } from "@/components/Itinerarypage/faq-accordion";
import { BookingCard } from "@/components/Itinerarypage/booking-card";
import { JourneysSection } from "@/components/Homepage/journeys-section";
import type { HomepageHandpickedTrips } from "@/lib/api/homepage";
import type { Itinerary } from "@/lib/api/itinerary";

// Static Version: not in the API
const RELATED_TRIPS: HomepageHandpickedTrips = {
  mini_title: "",
  main_title: "You May Also Like",
  short_content: "",
  select_handpicked_trips: [
    {
      title: "Nagarkot Sunrise & Himalayan Ridge Hike",
      slug: "nagarkot-sunrise-hike",
      excerpt:
        "Watch the sun rise over the Himalayas and follow a gentle ridge trail through villages and pine forest.",
      featured_image: "/images/journeys/nagarkot.jpg",
      duration: "1 Day",
      trip_levels: [{ name: "Easy", slug: "easy", icon: "" }],
    },
    {
      title: "Shivapuri Forest & Monastery Nature Walk",
      slug: "shivapuri-nature-walk",
      excerpt:
        "Walk quiet forest trails in Shivapuri National Park and spend peaceful moments at a hilltop monastery.",
      featured_image: "/images/journeys/shivapuri.jpg",
      duration: "2 Days",
      trip_levels: [{ name: "Moderate", slug: "moderate", icon: "" }],
    },
    {
      title: "Pokhara Serenity Wellness Escape",
      slug: "pokhara-wellness-escape",
      excerpt:
        "Slow down by Phewa Lake with yoga, gentle walks, and restful days framed by Annapurna views.",
      featured_image: "/images/journeys/pokhara.jpg",
      duration: "4 Days",
      trip_levels: [{ name: "Mindful", slug: "mindful", icon: "" }],
    },
    {
      title: "Kathmandu Himalayan Yoga & Sound Retreat",
      slug: "kathmandu-yoga-sound-retreat",
      excerpt:
        "Reconnect with yoga, meditation, and sound healing in a calm retreat setting near Kathmandu.",
      featured_image: "/images/journeys/kathmandu.jpg",
      duration: "8 Days",
      trip_levels: [{ name: "Meditation", slug: "meditation", icon: "" }],
    },
  ],
};

interface ExperienceDetailTemplateProps {
  trip: Itinerary;
}

export default function ExperienceDetailTemplate({
  trip,
}: ExperienceDetailTemplateProps) {
  return (
    <>
      <ItineraryHeroSection data={trip} />

      <div className="container-med itinerary__layout">
        <div className="itinerary__main">
          <TripFactsSection data={trip.trip_facts} />
          <OverviewSection data={trip} />
          <DetailItinerarySection data={trip.itinerary} />
          <InclusionsSection data={trip} />
          <PackingSection data={trip.gear_and_equipment} />
          <AdditionalInfoSection data={trip.additional_information} />
          <FaqSection data={trip.faqs} />
        </div>

        <BookingCard data={trip.pricing} />
      </div>

      <JourneysSection
        data={RELATED_TRIPS}
        id="related-journeys"
        className="pt-10 md:pt-20"
        variant="compact"
      />
    </>
  );
}
