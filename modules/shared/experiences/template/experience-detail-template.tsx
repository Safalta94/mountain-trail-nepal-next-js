import { ItineraryHeroSection } from "@/components/Itinerarypage/itinerary-hero";
import { TripFactsSection } from "@/components/Itinerarypage/trip-facts-section";
import { OverviewSection } from "@/components/Itinerarypage/overview-section";
import { DetailItinerarySection } from "@/components/Itinerarypage/detail-itinerary-section";
import { InclusionsSection } from "@/components/Itinerarypage/inclusions-section";
import { PackingSection } from "@/components/Itinerarypage/packing-section";
import { AdditionalInfoSection } from "@/components/Itinerarypage/additional-info-section";
import { FaqSection } from "@/components/Itinerarypage/faq-accordion";
import { BookingCard } from "@/components/Itinerarypage/booking-card";
import type { Itinerary } from "@/lib/api/itinerary";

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

        <BookingCard
          data={trip.pricing}
          extra={trip.itinerary_extra_details}
        />
      </div>
    </>
  );
}
