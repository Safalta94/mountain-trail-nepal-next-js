import { AboutHeroSection } from "@/components/Aboutpage/our-story";
import { TeamGridSection } from "@/components/Single-Service/team-grid-section";
import type { AboutHero } from "@/lib/api/about";
import type { ServiceGuides } from "@/lib/api/service";

const TEAM_BIO =
  "Raised in the Annapurna shadows, Pasang studied at the classic ashrams of Rishikesh and Haridwar before returning to his ancestral valleys. He specializes in acoustic chakra resonance and adaptive yoga for trekkers.";

const FALLBACK_HERO: AboutHero = {
  title: ["Meet the people who", "make every journey", "meaningful"],
  description:
    "Behind every memorable experience is a team of passionate people who bring local knowledge, personal care, and a love for nature and wellness.",
  cta: { label: "Explore Our Team", href: "#team" },
  image: "/images/blog/blog-hero.jpg",
  image_alt: "Hiker walking along a pine forest trail",
};

const FALLBACK_TEAM: ServiceGuides = {
  title: "Meet Our Team",
  description:
    "The local guides, yogis and hosts behind every Mountain Trail journey.",
  items: [
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-1.jpg" },
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-2.jpg" },
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-1.jpg" },
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-2.jpg" },
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-1.jpg" },
    { name: "Acharya Pasang Gurung", role: "Lead Yogacharya", bio: TEAM_BIO, image: "/images/services/guide-2.jpg" },
  ],
};

interface MeetOurTeamSectionProps {
  hero?: AboutHero;
  team?: ServiceGuides;
}

export function MeetOurTeamSection({
  hero = FALLBACK_HERO,
  team = FALLBACK_TEAM,
}: MeetOurTeamSectionProps) {
  return (
    <>
      <AboutHeroSection hero={hero} />

      {team.items.length > 0 && (
        <div>
          <TeamGridSection team={team} id="team" />
        </div>
      )}
    </>
  );
}