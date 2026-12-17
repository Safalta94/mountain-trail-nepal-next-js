import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { BookingBar } from "@/components/Itinerarypage/booking-bar";
import { ServiceActivitiesSection } from "@/components/Single-Service/service-activities-section";
import { ServiceGuidesSection } from "@/components/Single-Service/service-guides-section";
import { ServiceHeroSection } from "@/components/Single-Service/service-hero-section";
import { ServiceIntroSection } from "@/components/Single-Service/service-intro-section";
import { ServiceTripsSection } from "@/components/Single-Service/service-trips-section";
import { getHomepageData } from "@/lib/api/homepage";
import type { Service } from "@/lib/api/service";

interface ServiceDetailTemplateProps {
  service: Service;
}

export default async function ServiceDetailTemplate({
  service,
}: ServiceDetailTemplateProps) {
  const homepage = await getHomepageData();

  return (
    <>
      <ServiceHeroSection hero={service.hero} />
      <ServiceIntroSection intro={service.intro} />
      <ServiceTripsSection trips={service.trips} />
      <ServiceActivitiesSection activities={service.activities} />
      <ServiceGuidesSection guides={service.guides} />
      <TestimonialsSection
        data={service.testimonials ?? homepage.testimonials_section}
        className="md:pt-0!"
      />

      {/* Mobile / tablet sticky bar */}
      <BookingBar
        price={290}
        unit="from / person"
        reserveHref="#details"
        reserveLabel="VIEW DETAILS "
      />
    </>
  );
}
