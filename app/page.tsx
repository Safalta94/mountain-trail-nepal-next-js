import { BannerSection } from "@/components/Homepage/hero-section";
import { FeaturesBarSection } from "@/components/Homepage/features-bar-section";
import { ExperiencesSection } from "@/components/Homepage/experiences-section";
import { JourneysSection } from "@/components/Homepage/journeys-section";
import { WhyTravelSection } from "@/components/Homepage/why-travel-section";
import { LocalFavoritesSection } from "@/components/Homepage/local-favorites-section";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { BlogSection } from "@/components/Homepage/blog-section";
import { getHomepageData } from "@/lib/api/homepage";

// Homepage data is fetched per request (no-store), so let this route block
// on the server instead of requiring an instant static shell.
export const instant = false;

export default async function Home() {
  const homepage = await getHomepageData();

  return (
    <>
      {/* Marker: lets the site header style itself for the homepage via CSS :has() */}
      <span data-home-page hidden />
      <BannerSection data={homepage.banner_section} />
      <FeaturesBarSection data={homepage.about_us_section} />
      <ExperiencesSection data={homepage.services_section} />
      <JourneysSection data={homepage.handpicked_trip_section} />
      <WhyTravelSection data={homepage.why_choose_us_section} />
      <LocalFavoritesSection data={homepage.local_favorites_section} />
      <TestimonialsSection data={homepage.testimonials_section} />
      <BlogSection data={homepage.blog_section} />
    </>
  );
}
