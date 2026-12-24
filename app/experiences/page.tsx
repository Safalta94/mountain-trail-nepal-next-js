import type { Metadata } from "next";
import { ExperiencesHero } from "@/components/Experiences/experiences-hero";
import { ExperiencesListSection } from "@/components/Experiences/experiences-list-section";
import { getAllExperiences, getExperiencesPage } from "@/lib/api/experiences";

export const metadata: Metadata = {
  title: "All Experiences",
  description:
    "Browse all day hikes, wellness treks, yoga retreats, and cultural journeys across Nepal.",
};

export const instant = false;

export default async function ExperiencesPage({
  searchParams,
}: PageProps<"/experiences">) {
  const { q = "" } = await searchParams;
  const [page, experiences] = await Promise.all([
    getExperiencesPage(),
    getAllExperiences(String(q)),
  ]);

  return (
    <>
      <ExperiencesHero page={page} />
      <ExperiencesListSection data={experiences} />
    </>
  );
}
