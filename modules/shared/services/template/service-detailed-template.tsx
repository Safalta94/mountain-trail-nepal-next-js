import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { ServiceActivitiesSection } from "@/components/Single-Service/service-activities-section";
import { ServiceGuidesSection } from "@/components/Single-Service/service-guides-section";
import { ServiceHeroSection } from "@/components/Single-Service/service-hero-section";
import { ServiceIntroSection } from "@/components/Single-Service/service-intro-section";
import { ServiceTripsSection } from "@/components/Single-Service/service-trips-section";
import { getHomepageData } from "@/lib/api/homepage";
import { mapExperts, type Service } from "@/lib/api/service";

interface ServiceDetailTemplateProps {
  service: Service;
}

export default async function ServiceDetailTemplate({
  service,
}: ServiceDetailTemplateProps) {
  const homepage = await getHomepageData();

  return (
    <>
      <ServiceHeroSection data={service} />
      <ServiceIntroSection data={service.about_service} />
      <ServiceTripsSection data={service.service_trips} />
      <ServiceActivitiesSection data={service.activities} />
      <ServiceGuidesSection data={mapExperts(service.experts)} />

      {/* Testimonials are not in the service API, so use the homepage ones */}
      <TestimonialsSection
        data={homepage.testimonials_section}
        className="md:pt-0!"
      />
    </>
  );
}
