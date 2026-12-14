import { BannerSection } from "@/components/Homepage/hero-section";
import { FeaturesBarSection } from "@/components/Homepage/features-bar-section";
import { ExperiencesSection } from "@/components/Homepage/experiences-section";
import { JourneysSection } from "@/components/Homepage/journeys-section";
import { WhyTravelSection } from "@/components/Homepage/why-travel-section";
import { LocalFavoritesSection } from "@/components/Homepage/local-favorites-section";
import { TestimonialsSection } from "@/components/Homepage/testimonials-section";
import { BlogSection } from "@/components/Homepage/blog-section";
import { getHomepageData } from "@/lib/api/homepage";

export default async function Home() {
  const homepage = await getHomepageData();

  return (
    <>
      {/* Marker: lets the site header style itself for the homepage via CSS :has() */}
      <span data-home-page hidden />
      <BannerSection hero={homepage?.hero} />
      <FeaturesBarSection features={homepage?.features} />
      <ExperiencesSection experiences={homepage?.experiences} />
      <JourneysSection journeys={homepage?.journeys} />
      <WhyTravelSection whyTravel={homepage?.why_travel} />
      <LocalFavoritesSection localFavorites={homepage?.local_favorites} />
      <TestimonialsSection testimonials={homepage?.testimonials} />
      <BlogSection blogs={homepage?.blogs} />
    </>
  );
}