import { ItineraryHeroSection } from "@/components/Itinerarypage";
import { TripFactsSection } from "@/components/Itinerarypage/trip-facts-section";
import { OverviewSection } from "@/components/Itinerarypage/overview-section";
import { BookingCard } from "@/components/Itinerarypage/booking-card";
import type { Itinerary, ItineraryHero } from "@/lib/api/itinerary";
import { DetailItinerarySection } from "@/components/Itinerarypage/detail-itinerary-section";
import { InclusionsSection } from "@/components/Itinerarypage/inclusions-section";
import { PackingSection } from "@/components/Itinerarypage/packing-section";
import { AdditionalInfoSection } from "@/components/Itinerarypage/additional-info-section";
import { FaqSection } from "@/components/Itinerarypage/faq-accordion";
import { JourneysSection } from "@/components/Homepage/journeys-section";



interface ExperienceDetailTemplateProps {
  experience: Itinerary;
}


export default function ExperienceDetailTemplate({
  experience,
}: ExperienceDetailTemplateProps) {
  const hero: ItineraryHero = experience.hero ?? {
    back: { label: "Back", href: "/experiences" },
    eyebrow: "",
    title: experience.title,
    description: "",
    images: [{ src: experience.image, alt: experience.title }],
  };

  return (
    <>
      <ItineraryHeroSection hero={hero} />

      <div className="container-med itinerary__layout">
        <div className="itinerary__main">
          <TripFactsSection facts={experience.tripFacts} />
          <OverviewSection overview={experience.overview} />
          <DetailItinerarySection detail={experience.detailItinerary} />
          <InclusionsSection inclusions={experience.inclusions} />
          <PackingSection packing={experience.packing} />
          <AdditionalInfoSection info={experience.additionalInfo} />
          <FaqSection faqs={experience.faqs} />
        </div>

        <BookingCard data={experience.booking} />
      </div>

       {experience.related && (
        <JourneysSection
          journeys={experience.related}
          id="related-journeys"
          className="pt-10 md:pt-20"
          variant="compact"
        />
      )}
    </>
  );
}